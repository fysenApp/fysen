#!/usr/bin/env python3
"""Create uncropped WebP previews from a verified staged original, without activation."""
import argparse
import hashlib
import io
import json
from pathlib import Path
from PIL import Image, ImageOps


def build(original, expected_sha256, output):
    original, output = Path(original), Path(output)
    data = original.read_bytes()
    if hashlib.sha256(data).hexdigest() != expected_sha256:
        raise ValueError('Original SHA-256 mismatch')
    if output.exists():
        raise FileExistsError('Preview output already exists')
    previews = []
    with Image.open(io.BytesIO(data)) as source:
        # Camera JPEGs with an MPF segment may be detected as MPO by Pillow.
        # Only render the primary image; preserve every byte of the original.
        source_format = source.format
        if not data.startswith(b'\xff\xd8\xff') or source_format not in ('JPEG', 'MPO'):
            raise ValueError(f'Expected JPEG-family original; detected {source_format}')
        source.seek(0)
        image = ImageOps.exif_transpose(source).convert('RGB')
        for limit in (640, 1280):
            preview = image.copy()
            preview.thumbnail((limit, limit), Image.Resampling.LANCZOS)
            buf = io.BytesIO()
            options = {'quality': 85, 'method': 6}
            if source.info.get('icc_profile'):
                options['icc_profile'] = source.info['icc_profile']
            preview.save(buf, 'WEBP', **options)
            blob = buf.getvalue()
            previews.append((blob, {'file': f'preview-{limit}.webp', 'width': preview.width, 'height': preview.height, 'bytes': len(blob), 'sha256': hashlib.sha256(blob).hexdigest()}))
    result = {'originalSha256': expected_sha256, 'originalBytes': len(data), 'originalFormat': source_format, 'primaryFrame': 0, 'treatment': 'resized without cropping; EXIF orientation applied; WebP compression', 'previews': [meta for _, meta in previews]}
    output.mkdir(parents=True, exist_ok=False)
    try:
        for blob, meta in previews:
            (output / meta['file']).write_bytes(blob)
        (output / 'preview-manifest.json').write_text(json.dumps(result, indent=2) + '\n', encoding='utf-8')
    except BaseException:
        for name in ['preview-640.webp', 'preview-1280.webp', 'preview-manifest.json']:
            (output / name).unlink(missing_ok=True)
        output.rmdir()
        raise
    return result


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('original', type=Path)
    parser.add_argument('sha256')
    parser.add_argument('output', type=Path)
    args = parser.parse_args()
    print(json.dumps(build(args.original, args.sha256, args.output), indent=2))
