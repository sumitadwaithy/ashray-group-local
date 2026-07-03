const BACKEND_URL_KEY = 'ashray_backend_url';
const SETTINGS_KEY = 'ashray_settings';

export function getBackendUrl(): string {
  try {
    const direct = localStorage.getItem(BACKEND_URL_KEY);
    if (direct) return direct;

    const rawSettings = localStorage.getItem(SETTINGS_KEY);
    if (rawSettings) {
      const settings = JSON.parse(rawSettings);
      if (settings?.backendUrl) return settings.backendUrl;
    }
  } catch {}

  return '';
}

export function setBackendUrl(url: string): void {
  const trimmed = url.trim().replace(/\/$/, '');

  try {
    if (trimmed) {
      localStorage.setItem(BACKEND_URL_KEY, trimmed);
    } else {
      localStorage.removeItem(BACKEND_URL_KEY);
    }

    const rawSettings = localStorage.getItem(SETTINGS_KEY);
    const settings = rawSettings ? JSON.parse(rawSettings) : {};
    localStorage.setItem(SETTINGS_KEY, JSON.stringify({ ...settings, backendUrl: trimmed }));
  } catch {}
}
