const BASE =
  typeof window !== 'undefined'
    ? window.location.origin
    : 'https://ashraygroup.in';

export function normalizePath(url: string): string {
  try {
    const u = new URL(url, BASE);
    let path = u.pathname;
    if (path.endsWith('/') && path.length > 1) path = path.slice(0, -1);
    return path || '/';
  } catch {
    let path = url.startsWith('/') ? url : `/${url}`;
    if (path.endsWith('/') && path.length > 1) path = path.slice(0, -1);
    return path || '/';
  }
}

export function resolveFullUrl(path: string): string {
  return path.startsWith('http') ? path : `${BASE}${path}`;
}
