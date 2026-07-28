
import React, { useState, useEffect, useMemo, useCallback } from 'react';

import { useData } from '../contexts/DataContext';
import { ContentItem, SEOPageSnapshot, SiteInventory, WebsiteHealthReport, BlogPost, Property, SeoMetadata, PersistedSeoValidation, PersistedValidationReport, ValidationIssue, RuleResult } from '../types';
import { getInventoryCategories, appInventory } from './engine/siteDiscovery';
import { UrlValidator } from './validator/UrlValidator';
import { WebsiteHealthEngine } from './health/WebsiteHealthEngine';
import { ReportEngine } from './reports/ReportEngine';
import { ReportExport } from './reports/ReportExport';
import { savePersistedSeoValidation, getPersistedSeoValidation, savePersistedValidationReport, getPersistedValidationReport, syncSeoValidationsToCms, loadSeoValidationsFromCms } from './services/seoValidationStore';
import { validateUrlWithPlaywright } from './engine/validatorApi';
import { buildPublicUrl } from './engine/publicUrl';
import { compareSeoWithFallback, extractRenderedSeoFromHtml, calculateSeoStatusAndScore, buildIssueExplanations, validatorResponseToRenderedSeo } from "./engine/seoValidator";

import TrafficSection from './seo/TrafficSection';
import AutomationFeed from './seo/AutomationFeed';
import LighthousePanel from './lighthouse/LighthousePanel';
import SearchConsoleSection from './seo/SearchConsoleSection';
import KPISection from "./seo/KPISection";
import ContentMatrixSection from "./seo/ContentMatrixSection";
import AnalyticsSection from "./seo/AnalyticsSection";
import WebsiteHealthDashboard from "./health/WebsiteHealthDashboard";
import { fetchSeoReport, SeoReport } from "../api/seoApi";
import { pushLog } from './engine/seoLogger';
import { crawlPage } from './engine/seoCrawler';
import { runSeoAudit } from "../utils/seoAudit";

const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const SEOManager: React.FC = () => {
  const [inventoryTab, setInventoryTab] = useState<string>('all');
  const { seoSnapshots, siteInventory, runSeoCrawl, blogs, properties, updateBlog, updateProperty } = useData();
  const [items, setItems] = useState<ContentItem[]>([]);
  const [isAutoFetching, setIsAutoFetching] = useState(false);
  const [isTestRunning, setIsTestRunning] = useState(false);
  const [testNotification, setTestNotification] = useState<string | null>(null);
  const [googleReport, setGoogleReport] = useState<SeoReport | null>(null);
  const [apiConnected, setApiConnected] = useState<boolean | null>(null);
  const [healthReport, setHealthReport] = useState<WebsiteHealthReport | null>(null);
  const [healthLoading, setHealthLoading] = useState(false);
  const [healthError, setHealthError] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<string>('overview');


  useEffect(() => {
    loadSeoValidationsFromCms().catch(() => {});
    fetchSeoReport()
      .then(r => { setGoogleReport(r); setApiConnected(true); })
      .catch(() => { setGoogleReport(null); setApiConnected(false); });
  }, []);

  const topKeywords = useMemo(() => {
    if (googleReport?.searchConsole.queries.length) {
      return googleReport.searchConsole.queries.map((query) => ({
        kw: query.query,
        clicks: Math.round(query.clicks).toLocaleString(),
        rank: `#${query.position.toFixed(1)}`,
      }));
    }
    return [];
  }, [googleReport]);

  const handleAnalyzeHealth = useCallback(async () => {
    if (items.length === 0) return;
    setHealthLoading(true);
    setHealthError(null);
    const start = performance.now();
    try {
      const healthEngine = new WebsiteHealthEngine();
      const report = healthEngine.analyzeContentItems(items);
      setHealthReport(report);

      const reportEngine = new ReportEngine(appInventory);
      reportEngine.setHealthReport(report);
      pushLog(`Health analysis complete: ${report.findings.length} findings across ${items.length} pages`, report.findings.length > 0 ? 'warning' : 'success');
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Unknown error';
      setHealthError(msg);
      pushLog('Health analysis failed: ' + msg, 'error');
    }
    const elapsed = performance.now() - start;
    if (elapsed < 400) {
      await new Promise(r => setTimeout(r, 400 - elapsed));
    }
    setHealthLoading(false);
  }, [items]);

  useEffect(() => {
    if (items.length > 0 && !healthReport && !healthLoading) {
      handleAnalyzeHealth();
    }
  }, [items, healthReport, healthLoading, handleAnalyzeHealth]);

  const handleDownloadReport = useCallback((format: 'json' | 'csv' | 'html') => {
    if (!healthReport) return;
    const reportEngine = new ReportEngine(appInventory);
    reportEngine.setHealthReport(healthReport);
    reportEngine.generateReport('health_report').then(report => {
      if (format === 'json') ReportExport.downloadJSON(report);
      else if (format === 'csv') ReportExport.downloadCSV(report);
      else ReportExport.downloadHTML(report);
    });
  }, [healthReport]);

  const handleExportAudit = () => {
    const headers = ["URL", "Title", "Type", "SEO Score", "Keywords", "Sessions", "Impressions", "Clicks"];
    const rows = seoSnapshots.map(s => [
      s.url,
      s.title ?? "",
      s.pageType ?? "",
      String(s.seoScore ?? s.health ?? ""),
      (s.keywords ?? []).map(k => k.keyword).join("; "),
      String(s.sessions ?? ""),
      String(s.impressions ?? ""),
      String(s.clicks ?? ""),
    ]);
    const csv = [headers, ...rows].map(r => r.map(c => `"${c.replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `seo-audit-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleAutoFetchAll = useCallback(async () => {
    setIsAutoFetching(true);
    setTestNotification(null);
    pushLog('SEO crawl started...', 'info');
    try {
      await Promise.all([runSeoCrawl(), wait(450)]);
      pushLog('SEO crawl complete', 'success');
      setTestNotification('SEO crawl completed successfully.');
    } catch (e) {
      console.error("Auto-fetch failed", e);
      pushLog('SEO crawl failed', 'error');
      setTestNotification('SEO crawl failed. Check logs for details.');
    } finally {
      setIsAutoFetching(false);
      setTimeout(() => setTestNotification(null), 5000);
    }
  }, [runSeoCrawl]);

  const handleRefreshInventoryItem = useCallback(async (item: ContentItem) => {
    pushLog(`Running Playwright SEO validation for ${item.title}...`, 'info');
    try {
      const publicUrl = buildPublicUrl(item.url);
      const res = await validateUrlWithPlaywright(publicUrl);
      if (!res.success) {
        throw new Error(res.error || 'Failed to fetch rendered page');
      }

      const rendered = validatorResponseToRenderedSeo(res);
      const contentId = item.contentId;
      const contentType = item.contentType;
      const sourceRecord = contentType === 'property'
        ? properties.find(p => p.id === contentId)
        : (blogs.find(b => b.id === contentId) || null);

      let comparisonResult;
      if (contentType === 'property') {
        comparisonResult = compareSeoWithFallback('property', sourceRecord as Property, rendered, publicUrl);
      } else if (contentType === 'blog' || contentType === 'legal') {
        comparisonResult = compareSeoWithFallback(
          (sourceRecord as BlogPost)?.pageType ? 'legal' : 'blog',
          sourceRecord as BlogPost,
          rendered,
          publicUrl
        );
      } else {
        comparisonResult = compareSeoWithFallback(null, null, rendered, publicUrl);
      }

      const statusAndScore = calculateSeoStatusAndScore(comparisonResult.passed, comparisonResult.total, comparisonResult.failed);
      const failedRules = comparisonResult.comparisons.filter(c => c.status !== 'pass').map(c => c.field);
      const explanations = buildIssueExplanations(comparisonResult);

      const issues: ValidationIssue[] = explanations.map(e => ({
        field: e.field,
        severity: e.severity,
        whyFailed: e.whyFailed,
        expectedHtml: e.expectedHtml,
        detectedHtml: e.detectedHtml,
        howToFix: e.howToFix,
      }));

      const ruleResults: RuleResult[] = comparisonResult.comparisons.map(c => ({
        ruleId: c.field,
        field: c.field,
        status: c.status,
        configured: c.configured,
        rendered: c.rendered,
        difference: c.difference,
      }));

      const persistedValidation: PersistedSeoValidation = {
        passedChecks: comparisonResult.passed,
        failedChecks: comparisonResult.failed,
        totalChecks: comparisonResult.total,
        score: statusAndScore.score,
        status: statusAndScore.status,
        failedRules,
        validatedAt: comparisonResult.validatedAt,
        comparisons: comparisonResult.comparisons,
      };

      const validationReport: PersistedValidationReport = {
        pageId: item.id,
        validatedAt: comparisonResult.validatedAt,
        score: statusAndScore.score,
        status: statusAndScore.status,
        passed: comparisonResult.passed,
        failed: comparisonResult.failed,
        total: comparisonResult.total,
        issues,
        ruleResults,
        renderedMetadata: rendered,
      };

      savePersistedSeoValidation(item.url, persistedValidation);
      savePersistedSeoValidation(item.id, persistedValidation);
      savePersistedValidationReport(item.id, validationReport);
      savePersistedValidationReport(item.url, validationReport);
      syncSeoValidationsToCms().catch(() => {});

      if (contentType === 'blog' || contentType === 'legal') {
        if (contentId) {
          updateBlog(contentId, { seoValidation: persistedValidation, validationReport, seoScore: statusAndScore.score } as any);
        }
      } else if (contentType === 'property') {
        if (contentId) {
          updateProperty(contentId, { seoValidation: persistedValidation, validationReport, seoScore: statusAndScore.score } as any);
        }
      }

      setItems(prev => prev.map(existing => existing.id === item.id
        ? {
            ...existing,
            seoHealth: statusAndScore.score,
            status: statusAndScore.status as any,
            lastFetched: new Date().toISOString().split('T')[0],
            validation: {
              ...comparisonResult,
              score: statusAndScore.score,
              status: statusAndScore.status,
              failedRules,
            },
            seoValidation: persistedValidation,
            validationReport,
          }
        : existing
      ));

      pushLog(`Validation complete for ${item.title} — score: ${statusAndScore.score}%, status: ${statusAndScore.status}`, statusAndScore.score >= 80 ? 'success' : 'warning');
    } catch (e: any) {
      console.error('Playwright refresh failed', e);
      pushLog(`Playwright refresh failed for ${item.title}: ${e.message || 'Error'}`, 'error');
    }
  }, [blogs, properties, updateBlog, updateProperty]);

  const handleSaveSeoSettings = useCallback((contentId: string, contentType: string, seoData: Record<string, any>) => {
    if (contentType === 'blog' || contentType === 'legal') {
      const existing = blogs.find(b => b.id === contentId);
      const existingSeo = (existing?.seo || {}) as SeoMetadata;

      updateBlog(contentId, {
        seo: {
          ...existingSeo,
          metaTitle: seoData.metaTitle !== undefined ? seoData.metaTitle : (existingSeo.metaTitle || ''),
          metaDescription: seoData.metaDescription !== undefined ? seoData.metaDescription : (existingSeo.metaDescription || ''),
          canonicalUrl: seoData.canonicalUrl !== undefined ? seoData.canonicalUrl : (existingSeo.canonicalUrl || (existingSeo as any).canonical || ''),
          robots: seoData.robots !== undefined ? seoData.robots : (existingSeo.robots || 'index, follow'),
          focusKeywords: seoData.focusKeywords !== undefined ? seoData.focusKeywords : (existingSeo.focusKeywords || (existingSeo as any).keywords || []),
          ogTitle: seoData.ogTitle !== undefined ? seoData.ogTitle : (existingSeo.ogTitle || ''),
          ogDescription: seoData.ogDescription !== undefined ? seoData.ogDescription : (existingSeo.ogDescription || ''),
          ogImage: seoData.ogImage !== undefined ? seoData.ogImage : (existingSeo.ogImage || ''),
          twitterCard: seoData.twitterCard !== undefined ? seoData.twitterCard : (existingSeo.twitterCard || 'summary_large_image'),
          twitterTitle: seoData.twitterTitle !== undefined ? seoData.twitterTitle : (existingSeo.twitterTitle || ''),
          twitterDescription: seoData.twitterDescription !== undefined ? seoData.twitterDescription : (existingSeo.twitterDescription || ''),
          twitterImage: seoData.twitterImage !== undefined ? seoData.twitterImage : (existingSeo.twitterImage || ''),
          structuredData: seoData.structuredData !== undefined ? seoData.structuredData : (existingSeo.structuredData || (existingSeo as any).schema || ''),
        } as SeoMetadata
      });
      pushLog(`SEO settings saved for ${contentType} "${contentId}"`, 'success');
    } else if (contentType === 'property') {
      const existing = properties.find(p => p.id === contentId);
      const existingSeo = (existing?.seo || {}) as SeoMetadata;

      updateProperty(contentId, {
        seo: {
          ...existingSeo,
          slug: existing?.seo?.slug || contentId,
          metaTitle: seoData.metaTitle !== undefined ? seoData.metaTitle : (existingSeo.metaTitle || ''),
          metaDescription: seoData.metaDescription !== undefined ? seoData.metaDescription : (existingSeo.metaDescription || ''),
          canonicalUrl: seoData.canonicalUrl !== undefined ? seoData.canonicalUrl : (existingSeo.canonicalUrl || (existingSeo as any).canonical || ''),
          robots: seoData.robots !== undefined ? seoData.robots : (existingSeo.robots || 'index, follow'),
          focusKeywords: seoData.focusKeywords !== undefined ? seoData.focusKeywords : (existingSeo.focusKeywords || (existingSeo as any).keywords || []),
          ogTitle: seoData.ogTitle !== undefined ? seoData.ogTitle : (existingSeo.ogTitle || ''),
          ogDescription: seoData.ogDescription !== undefined ? seoData.ogDescription : (existingSeo.ogDescription || ''),
          ogImage: seoData.ogImage !== undefined ? seoData.ogImage : (existingSeo.ogImage || ''),
          twitterCard: seoData.twitterCard !== undefined ? seoData.twitterCard : (existingSeo.twitterCard || 'summary_large_image'),
          twitterTitle: seoData.twitterTitle !== undefined ? seoData.twitterTitle : (existingSeo.twitterTitle || ''),
          twitterDescription: seoData.twitterDescription !== undefined ? seoData.twitterDescription : (existingSeo.twitterDescription || ''),
          twitterImage: seoData.twitterImage !== undefined ? seoData.twitterImage : (existingSeo.twitterImage || ''),
          structuredData: seoData.structuredData !== undefined ? seoData.structuredData : (existingSeo.structuredData || (existingSeo as any).schema || ''),
        } as SeoMetadata
      });
      pushLog(`SEO settings saved for property "${contentId}"`, 'success');
    }
  }, [blogs, properties, updateBlog, updateProperty]);

  const handleValidateComplete = useCallback((itemId: string, payload: { status: string; score: number; validation: any; seoValidation?: PersistedSeoValidation; validationReport?: PersistedValidationReport }) => {
    const targetItem = items.find(i => i.id === itemId);
    const report = payload.validationReport;
    const persisted: PersistedSeoValidation = payload.seoValidation || {
      passedChecks: payload.validation?.passed || 0,
      failedChecks: payload.validation?.failed || 0,
      totalChecks: payload.validation?.total || 13,
      score: payload.score,
      status: payload.status as any,
      failedRules: payload.validation?.failedRules || [],
      validatedAt: new Date().toISOString(),
      comparisons: payload.validation?.comparisons,
    };

    if (targetItem) {
      savePersistedSeoValidation(targetItem.url, persisted);
      savePersistedSeoValidation(itemId, persisted);

      if (report) {
        savePersistedValidationReport(targetItem.id, report);
        savePersistedValidationReport(targetItem.url, report);
        savePersistedValidationReport(itemId, report);
      }
      syncSeoValidationsToCms().catch(() => {});

      if (targetItem.contentType === 'blog' || targetItem.contentType === 'legal') {
        if (targetItem.contentId) {
          updateBlog(targetItem.contentId, { seoValidation: persisted, validationReport: report, seoScore: payload.score } as any);
        }
      } else if (targetItem.contentType === 'property') {
        if (targetItem.contentId) {
          updateProperty(targetItem.contentId, { seoValidation: persisted, validationReport: report, seoScore: payload.score } as any);
        }
      }
    }

    setItems(prev => prev.map(existing =>
      existing.id === itemId
        ? {
            ...existing,
            seoHealth: payload.score,
            status: payload.status as any,
            lastFetched: new Date().toISOString().split('T')[0],
            validation: payload.validation,
            seoValidation: persisted,
            validationReport: report,
          }
        : existing
    ));
    pushLog(`Validation complete for ${itemId} — score: ${payload.score}%, status: ${payload.status}`, payload.score >= 80 ? 'success' : 'warning');
  }, [items, updateBlog, updateProperty]);

  const handleUpdateKeywords = useCallback((itemId: string, newKeywords: string[]) => {
    setItems(prev => prev.map(existing => {
      if (existing.id !== itemId) return existing;

      const audit = runSeoAudit({
        title: existing.title,
        description: existing.seoMetaDescription || "",
        content: "",
        keywords: newKeywords,
      });

      const score = audit.score;
      let status: string = existing.status;
      if (score >= 80) status = 'Healthy';
      else if (audit.issues.length > 0 || audit.warnings.length > 0) status = 'Needs Review';

      return {
        ...existing,
        seoHealth: score,
        keywords: newKeywords,
        status: status as any,
      };
    }));

    pushLog(`Keywords updated for ${itemId} — new score calculated`, 'success');
  }, []);

  const handleRemoveInventoryItem = useCallback((item: ContentItem) => {
    setItems(prev => prev.filter(existing => existing.id !== item.id));
    if (item.url) {
      savePersistedSeoValidation(item.url, {} as any);
      savePersistedValidationReport(item.url, {} as any);
    }
    savePersistedSeoValidation(item.id, {} as any);
    savePersistedValidationReport(item.id, {} as any);
    syncSeoValidationsToCms().catch(() => {});
    pushLog(`Removed "${item.title}" from inventory`, 'info');
  }, []);

  const handleRunTest = useCallback(async () => {
    setIsTestRunning(true);
    setTestNotification(null);
    pushLog('Performance test started...', 'info');
    try {
      await runSeoCrawl();
      pushLog('Performance test complete', 'success');
      setTestNotification('Performance test completed successfully.');
    } catch (e) {
      console.error("Performance test failed", e);
      pushLog('Performance test failed', 'error');
      setTestNotification('Performance test failed. Check logs for details.');
    } finally {
      setIsTestRunning(false);
      setTimeout(() => setTestNotification(null), 5000);
    }
  }, [runSeoCrawl]);

  const snapshotDetailsMap = useMemo(() => {
    const map = new Map<string, SEOPageSnapshot>();
    for (const snap of seoSnapshots) {
      if (snap.id) map.set(snap.id, snap);
      if (snap.url) map.set(snap.url, snap);
    }
    return map;
  }, [seoSnapshots]);

  const inventoryCategories = useMemo(() => {
    if (!siteInventory) return [];
    return getInventoryCategories(siteInventory);
  }, [siteInventory]);

  useEffect(() => {
    if (!siteInventory) {
      setItems([]);
      return;
    }

    const validBlogUrls = new Set(blogs.filter(b => !b.trashedAt && !b.deleted).flatMap(b => {
      const urls: string[] = [];
      if (b.slug) urls.push(`/blog/${b.slug}`);
      if (b.publicUrl) {
        try { urls.push(new URL(b.publicUrl).pathname.replace(/\/$/, '')); } catch { urls.push(b.publicUrl.replace(/\/$/, '')); }
      }
      if (b.pageType) urls.push(`/${b.pageType}`);
      return urls;
    }));
    const validPropertyUrls = new Set(properties.flatMap(p => {
      const urls: string[] = [];
      if (p.seo?.slug) urls.push(`/property/${p.seo.slug}`);
      if (p.publicUrl) {
        try { urls.push(new URL(p.publicUrl).pathname.replace(/\/$/, '')); } catch { urls.push(p.publicUrl.replace(/\/$/, '')); }
      }
      return urls;
    }));

    const contentItems: ContentItem[] = siteInventory.pages
      .map(sp => {
      const snap = snapshotDetailsMap.get(sp.id) || snapshotDetailsMap.get(sp.url);
      const isCmsPage = sp.id.startsWith('cms:');
      const contentId = isCmsPage ? sp.id.split(':').slice(2).join(':') : undefined;
      const contentType = sp.source === 'cms_property' ? 'property' as const
        : sp.source === 'cms_legal' ? 'legal' as const
        : sp.source === 'cms_blog' ? 'blog' as const
        : undefined;

      const sourceRecord = contentType === 'property'
        ? properties.find(p => p.id === contentId)
        : (blogs.find(b => b.id === contentId) || null);

      const report = (sourceRecord as any)?.validationReport || getPersistedValidationReport(sp.id) || getPersistedValidationReport(sp.url);
      const persisted = sourceRecord?.seoValidation || getPersistedSeoValidation(sp.url) || getPersistedSeoValidation(sp.id);

      let realScore: number | undefined = undefined;
      let realStatus: string = 'Not Validated';
      let validation: any = undefined;

      if (report) {
        realScore = report.score;
        realStatus = report.status;
        validation = {
          url: sp.url,
          comparisons: (report.ruleResults || []).map((r: any) => ({
            field: r.field || r.ruleId,
            configured: r.configured,
            rendered: r.rendered,
            status: r.status,
            difference: r.difference,
          })),
          passed: report.passed,
          failed: report.failed,
          total: report.total || 13,
          validatedAt: report.validatedAt,
          score: report.score,
          status: report.status,
          failedRules: (report.issues || []).map((i: any) => i.field),
        };
      } else if (persisted) {
        realScore = persisted.score;
        realStatus = persisted.status;
        validation = {
          url: sp.url,
          comparisons: persisted.comparisons || [],
          passed: persisted.passedChecks,
          failed: persisted.failedChecks,
          total: persisted.totalChecks,
          validatedAt: persisted.validatedAt,
          score: persisted.score,
          status: persisted.status,
          failedRules: persisted.failedRules,
        };
      }

      return {
        id: sp.id,
        contentId,
        contentType,
        title: sp.title,
        url: sp.url,
        seoHealth: realScore,
        lastFetched: (report?.validatedAt || persisted?.validatedAt)
          ? new Date(report?.validatedAt || persisted?.validatedAt || '').toISOString().split('T')[0]
          : 'Not Validated',
        status: realStatus as any,
        categoryId: sp.categoryId,
        categoryLabel: sp.categoryLabel,
        subcategoryId: sp.subcategoryId,
        subcategoryLabel: sp.subcategoryLabel,
        source: sp.source,
        httpStatus: snap?.crawlMetrics?.httpStatus ?? sp.crawlMetrics?.httpStatus ?? 200,
        responseTimeMs: snap?.crawlMetrics?.responseTimeMs ?? sp.crawlMetrics?.responseTimeMs,
        canonicalUrl: snap?.crawlMetrics?.canonicalUrl ?? sp.crawlMetrics?.canonicalUrl,
        seoMetaTitle: snap?.title || sp.title,
        seoMetaDescription: snap?.description || snap?.meta?.description,
        keywords: (snap?.keywords || []).map(k => k.keyword),
        validation,
        seoValidation: persisted || undefined,
        validationReport: report || undefined,
      };
    });

    setItems(contentItems);
  }, [siteInventory, snapshotDetailsMap, properties, blogs]);

  const filteredItems = items.filter(item => inventoryTab === 'all' || item.categoryId === inventoryTab);

  const hasSnapshots = seoSnapshots.length > 0;
  const avgScores = useMemo(() => {
    if (!hasSnapshots) return null;
    const total = seoSnapshots.reduce((s, snap) => s + ((snap as any).score?.total ?? snap.seoScore ?? 0), 0);
    const technical = seoSnapshots.reduce((s, snap) => s + ((snap as any).score?.technical ?? 0), 0);
    const ux = seoSnapshots.reduce((s, snap) => s + ((snap as any).score?.ux ?? 0), 0);
    const structure = seoSnapshots.reduce((s, snap) => s + ((snap as any).score?.structure ?? 0), 0);
    const len = seoSnapshots.length;
    return {
      total: Math.round(total / len),
      technical: Math.round(technical / len),
      ux: Math.round(ux / len),

      structure: Math.round(structure / len),
    };
  }, [seoSnapshots, hasSnapshots]);

  return (
    <div className="min-h-screen bg-[#FDFDFF] font-inter text-slate-900 p-6">
      {testNotification && (
        <div className="fixed top-6 right-6 z-50 animate-in slide-in-from-right">
          <div className={`px-6 py-4 rounded-xl shadow-2xl text-sm font-bold border ${
            testNotification.includes('failed')
              ? 'bg-red-50 text-red-700 border-red-100'
              : 'bg-emerald-50 text-emerald-700 border-emerald-100'
          }`}>
            {testNotification}
          </div>
        </div>
      )}

      <header className="flex flex-col xl:flex-row xl:items-center justify-between mb-16 gap-8 animate-in">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 mb-4">
             <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.25em] shadow-lg ${
               isTestRunning || isAutoFetching
                 ? 'bg-amber-500 text-white shadow-amber-200'
                 : 'bg-emerald-500 text-white shadow-emerald-200'
             }`}>
               {isTestRunning || isAutoFetching ? 'Running…' : 'System Live'}
             </span>
             <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.25em] border ${
               apiConnected === false
                 ? 'bg-red-50 text-red-600 border-red-100'
                 : 'bg-emerald-50 text-emerald-600 border-emerald-100'
             }`}>
               {apiConnected === false ? 'Disconnected' : 'API Connected'}
             </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-3">
            <button
              onClick={handleExportAudit}
              className="h-10 px-5 bg-white border border-slate-200 text-slate-700 rounded-xl text-[10px] font-semibold uppercase tracking-[0.15em] shadow-sm hover:shadow-md transition-all flex items-center gap-2"
            >
              <svg className="w-6 h-6 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
              </svg>
              Export Audit
            </button>

            <button
              onClick={handleAutoFetchAll}
              disabled={isAutoFetching}
              className={`h-10 px-6 rounded-xl text-[10px] font-semibold uppercase tracking-[0.15em] shadow-md transition-all flex items-center gap-2 ${
                isAutoFetching
                  ? 'bg-slate-400 text-white cursor-not-allowed'
                  : 'bg-slate-900 text-white hover:bg-black'
              }`}
            >
              {isAutoFetching && (
                <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
              )}
              {isAutoFetching ? 'Syncing...' : 'Force API Sync'}
            </button>
          </div>
        </div>
      </header>

      <div className="space-y-12 max-w-[1800px] mx-auto">

        <div className="flex gap-2 p-1 bg-slate-100 rounded-xl w-fit mb-6">
          {['overview', 'health', 'analytics'].map(section => (
            <button
              key={section}
              type="button"
              onClick={() => setActiveSection(section)}
              className={`px-6 py-2 rounded-lg text-[11px] font-bold uppercase tracking-wider transition-all ${
                activeSection === section ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {section === 'overview' ? 'Overview' : section === 'health' ? 'Health' : 'Analytics'}
            </button>
          ))}
        </div>

        {activeSection === 'overview' && (
          <>
            <KPISection />
            <AnalyticsSection />
            <SearchConsoleSection />
          </>
        )}

        {activeSection === 'health' && (
          <WebsiteHealthDashboard
            report={healthReport}
            loading={healthLoading}
            error={healthError}
            onRefresh={handleAnalyzeHealth}
            onExportReport={handleDownloadReport}
            onSelectPage={(url) => {
              setActiveSection('content');
            }}
          />
        )}

        {activeSection === 'analytics' && (
          <>
            <KPISection />
            <AnalyticsSection />
            <SearchConsoleSection />
          </>
        )}

        <section className="glass-panel rounded-2xl p-6 shadow-sm border border-indigo-50 bg-white/60">
          <h4 className="font-black text-slate-900 mb-6 uppercase text-[12px] tracking-[0.3em] flex items-center gap-4">
            <span className="w-3 h-3 rounded-full shadow-lg bg-indigo-500 shadow-indigo-200"></span>
            Lighthouse Performance
          </h4>
          <LighthousePanel />
        </section>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">

          <TrafficSection />

          <div className="glass-panel p-6 rounded-2xl border border-slate-100 shadow-sm bg-white/40">
            <h4 className="text-[12px] font-black text-slate-900 uppercase tracking-[0.3em] mb-10 flex items-center gap-3">
              <span className="w-3 h-3 bg-indigo-600 rounded-full"></span>
              Top Ranking Keywords
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {(topKeywords.length > 0 ? topKeywords : [{kw: "No GSC keyword data yet", clicks: "—", rank: "—"}]).map((k, i) => (
                <div key={i} className="flex justify-between items-center p-5 bg-white border border-slate-100 rounded-xl hover:border-indigo-400 hover:shadow-md transition-all group">
                  <div className="flex flex-col">
                    <span className="text-xs font-semibold text-slate-800 group-hover:text-indigo-600 transition-colors tracking-tight">{k.kw}</span>
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-1">GSC Sync</span>
                  </div>
                  <div className="flex gap-4 items-center">
                    <div className="text-right">
                      <span className="block text-[11px] font-black text-indigo-600 leading-none">{k.clicks}</span>
                      <span className="text-[9px] font-bold text-slate-300 uppercase">Clicks</span>
                    </div>
                    <span className="text-xs font-semibold text-slate-800">{k.rank}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        <ContentMatrixSection
          items={filteredItems}
          inventoryTab={inventoryTab}
          setInventoryTab={setInventoryTab}
          onAutoFetch={handleAutoFetchAll}
          isAutoFetching={isAutoFetching}
          inventoryCategories={inventoryCategories}
          onRefreshItem={handleRefreshInventoryItem}
          onRemoveItem={handleRemoveInventoryItem}
          onUpdateKeywords={handleUpdateKeywords}
          onSaveSeoSettings={handleSaveSeoSettings}
          onValidateComplete={handleValidateComplete}
          blogs={blogs}
          properties={properties}
        />



      <footer className="mt-12 pt-10 border-t border-slate-100 text-center pb-10">
        <div className="flex flex-col items-center gap-6 opacity-30 hover:opacity-100 transition-all cursor-default grayscale hover:grayscale-0">
           <div className="flex items-center gap-5">
              <div className="w-14 h-14 bg-slate-900 rounded-[1.5rem] flex items-center justify-center text-white shadow-2xl">
                 <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
              </div>
              <div className="text-left">
                <span className="text-[14px] font-black uppercase tracking-[0.6em] text-slate-900 block leading-none mb-1">RealEstate SEO Core</span>
                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">
                  {appInventory.getCount()} public pages
                  {appInventory.getExcludedCount() > 0 ? ` · ${appInventory.getExcludedCount()} internal excluded` : ''}
                </span>
              </div>
           </div>
           <p className="text-[10px] font-bold text-slate-400 max-w-lg uppercase tracking-[0.2em] leading-relaxed">
             Website Intelligence Platform<br/>
             Crawl Policy Engine Active — Internal Routes Excluded
           </p>
        </div>
      </footer>
    </div>
        </div>
  );
};

export default SEOManager;
