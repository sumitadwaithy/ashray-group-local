import { PersistedSeoValidation, PersistedValidationReport } from '../../types';

const STORAGE_KEY = 'ashray_seo_validations';
const REPORTS_STORAGE_KEY = 'ashray_seo_validation_reports';

function getStore<T>(key: string): Record<string, T> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function normalizeKey(key: string): string {
  if (!key) return '';
  let k = key.trim();
  try {
    const u = new URL(k, 'https://ashraygroup.in');
    k = u.pathname;
  } catch {
    if (k.startsWith('http')) {
      k = k.replace(/^https?:\/\/[^\/]+/, '');
    }
  }
  if (k.endsWith('/') && k.length > 1) k = k.slice(0, -1);
  return k.toLowerCase() || '/';
}

export function savePersistedSeoValidation(key: string, validation: PersistedSeoValidation): void {
  if (typeof window === 'undefined' || !key) return;
  try {
    const store = getStore<PersistedSeoValidation>(STORAGE_KEY);
    const rawKey = key.trim();
    const normKey = normalizeKey(key);

    store[rawKey] = validation;
    store[normKey] = validation;

    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch (e) {
    console.error('Failed to save persisted SEO validation:', e);
  }
}

export function getPersistedSeoValidation(key: string): PersistedSeoValidation | null {
  if (typeof window === 'undefined' || !key) return null;
  try {
    const store = getStore<PersistedSeoValidation>(STORAGE_KEY);
    const rawKey = key.trim();
    const normKey = normalizeKey(key);

    return store[rawKey] || store[normKey] || null;
  } catch {
    return null;
  }
}

export function savePersistedValidationReport(key: string, report: PersistedValidationReport): void {
  if (typeof window === 'undefined' || !key) return;
  try {
    const store = getStore<PersistedValidationReport>(REPORTS_STORAGE_KEY);
    const rawKey = key.trim();
    const normKey = normalizeKey(key);

    store[rawKey] = report;
    if (report.pageId) store[report.pageId] = report;
    store[normKey] = report;

    localStorage.setItem(REPORTS_STORAGE_KEY, JSON.stringify(store));
  } catch (e) {
    console.error('Failed to save persisted validation report:', e);
  }
}

export function getPersistedValidationReport(key: string): PersistedValidationReport | null {
  if (typeof window === 'undefined' || !key) return null;
  try {
    const store = getStore<PersistedValidationReport>(REPORTS_STORAGE_KEY);
    const rawKey = key.trim();
    const normKey = normalizeKey(key);

    return store[rawKey] || store[normKey] || null;
  } catch {
    return null;
  }
}
