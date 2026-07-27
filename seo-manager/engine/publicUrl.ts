export const PUBLIC_BASE_URL = 'https://ashraygroup.in';

export function buildPublicUrl(path: string): string {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${PUBLIC_BASE_URL}${cleanPath}`;
}
