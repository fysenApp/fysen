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
