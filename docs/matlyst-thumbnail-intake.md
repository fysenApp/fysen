# Reviewed Matlyst thumbnail package intake

The package must be reviewed before intake. Commit its exact ZIP SHA-256 and ordered dish IDs to `matlyst-intake/approval.json` on a dedicated `matlyst/intake-*` branch. Upload only the named ZIP into `matlyst-intake/` in one subsequent commit. The push workflow checks the approved bytes, validates all images, appends exact catalog IDs, archives originals and derivatives, and runs the preservation guard. It writes a separate `matlyst/import-*` candidate branch, never main, leaving the input ZIP intact on its source branch. It refuses to overwrite a candidate branch. Open the real image PR from the candidate branch and wait for normal CI and public production proof; the intake workflow alone is not approval to merge or deploy.

A 1254-pixel master is archived outside public and only a 512-pixel thumbnail is published; no large view or upscaling. The public thumbnail and derivative archive are byte-identical. The importer does not replace existing manifest entries or images. Local validation uses Python 3.11 and Pillow 11.3.0:

```sh
python scripts/import-matlyst-thumbnail-package.py /path/to/package.zip matlyst-intake/approval.json
```

Use `--apply` only on the intended candidate branch after reviewing the package. The SHA-approved intake branch must have no other changes in the ZIP upload commit. No Vercel deployment is triggered by this workflow.
