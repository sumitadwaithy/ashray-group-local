export function detectDuplicateSlug(
  slug: string,
  existingSlugs: string[]
): boolean {
  return existingSlugs.includes(slug);
}

export function detectDuplicateMetaTitle(
  metaTitle: string,
  existingTitles: string[]
): boolean {
  return existingTitles
    .map(t => t.toLowerCase().trim())
    .includes(metaTitle.toLowerCase().trim());
}