export const PUBLIC_BASE_URL = 'https://ashraygroup.in';

export function buildPublicUrl(path: string): string {
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${PUBLIC_BASE_URL}${cleanPath}`;
}
