import { PersistedSeoValidation, PersistedValidationReport } from '../../types';
import { fetchSeoValidations, saveSeoValidations } from '../../services/websiteCms';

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

export async function syncSeoValidationsToCms(): Promise<void> {
  if (typeof window === 'undefined') return;
  try {
    const validations = getStore<PersistedSeoValidation>(STORAGE_KEY);
    const reports = getStore<PersistedValidationReport>(REPORTS_STORAGE_KEY);
    await saveSeoValidations({ validations, reports });
  } catch (e) {
    console.error('Failed to sync SEO validations to CMS:', e);
  }
}

export async function loadSeoValidationsFromCms(): Promise<void> {
  if (typeof window === 'undefined') return;
  try {
    const cmsData = await fetchSeoValidations();
    if (!cmsData) return;

    const validationsStore = getStore<PersistedSeoValidation>(STORAGE_KEY);
    const reportsStore = getStore<PersistedValidationReport>(REPORTS_STORAGE_KEY);
    let changed = false;

    if (cmsData.validations) {
      for (const [key, val] of Object.entries(cmsData.validations)) {
        if (!validationsStore[key]) {
          validationsStore[key] = val as PersistedSeoValidation;
          changed = true;
        }
      }
    }
    if (cmsData.reports) {
      for (const [key, val] of Object.entries(cmsData.reports)) {
        if (!reportsStore[key]) {
          reportsStore[key] = val as PersistedValidationReport;
          changed = true;
        }
      }
    }

    if (changed) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(validationsStore));
      localStorage.setItem(REPORTS_STORAGE_KEY, JSON.stringify(reportsStore));
    }
  } catch (e) {
    console.error('Failed to load SEO validations from CMS:', e);
  }
}
