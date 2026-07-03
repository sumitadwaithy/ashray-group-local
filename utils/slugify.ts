export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[\u0300-\u036f]/g, "") // remove accents
    .replace(/[^a-z0-9\s-]/g, "")    // remove invalid chars
    .replace(/\s+/g, "-")            // spaces to hyphen
    .replace(/-+/g, "-")             // collapse hyphens
    .replace(/^-|-$/g, "");          // trim hyphens
}

export function generateUniqueSlug(
  title: string,
  existingSlugs: string[]
): string {
  const base = slugify(title);
  let slug = base;
  let counter = 1;

  while (existingSlugs.includes(slug)) {
    slug = `${base}-${counter}`;
    counter++;
  }

  return slug;
}