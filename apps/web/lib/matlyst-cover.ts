/** Pick a registered image, avoiding the last displayed image when possible. */
export function selectMatlystCover<T extends { id: string }>(
  images: readonly T[],
  previousId: string | null,
  random: () => number = Math.random,
): T | undefined {
  const alternatives = images.filter((image) => image.id !== previousId);
  const candidates = alternatives.length ? alternatives : images;
  return candidates[Math.floor(random() * candidates.length)];
}

/** Bound retries on slow or offline connections. Never revisit a failed file. */
export function nextMatlystCover<T extends { id: string }>(
  images: readonly T[],
  lastDisplayed: string | null,
  failed: ReadonlySet<string>,
  random: () => number = Math.random,
): T | undefined {
  if (failed.size >= 3) return undefined;
  const remaining = failed.size ? images.filter((image) => !failed.has(image.id)) : images;
  return selectMatlystCover(remaining, lastDisplayed, random);
}
