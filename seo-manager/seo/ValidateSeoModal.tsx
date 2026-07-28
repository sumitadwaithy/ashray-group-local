import React, { useState, useEffect, useRef } from "react";
import { ContentItem, SeoValidationResult, BlogPost, Property, RenderedSeoData, PersistedSeoValidation, PersistedValidationReport, ValidationIssue, RuleResult } from "../../types";
import { getSeoSourceForContentItem } from "../inventory/SiteInventoryIntegration";
import { compareSeoWithFallback, buildIssueExplanations, deriveStatusFromValidation, calculateScoreFromValidation, calculateSeoStatusAndScore } from "../engine/seoValidator";
import { PUBLIC_BASE_URL, buildPublicUrl } from "../engine/publicUrl";
import { validateUrlWithPlaywright, checkValidatorHealth, ValidatorResponse } from "../engine/validatorApi";
import { X, CheckCircle2, XCircle, AlertTriangle, RefreshCw, Bug, ExternalLink, ChevronDown, ChevronRight } from "lucide-react";

interface ValidationUpdatePayload {
  url: string;
  contentId?: string;
  contentType?: string;
  validation: SeoValidationResult;
  seoValidation?: PersistedSeoValidation;
  validationReport?: PersistedValidationReport;
  status: string;
  score: number;
}

interface Props {
  item: ContentItem;
  blogs: BlogPost[];
  properties: Property[];
  onClose: () => void;
  onValidationComplete?: (payload: ValidationUpdatePayload) => void;
}

interface DebugData {
  requestedUrl: string;
  finalUrl: string | null;
  httpStatus: number | null;
  responseTimeMs: number | null;
  executionTimeMs: number | null;
  contentType: string;
  renderedHtml: string | null;
  renderedHead: string | null;
  screenshot: string | null;
  rawSeo: any;
}

function parseKeywordsFromOgTags(ogTags: { property: string; content: string }[] | undefined): string[] {
  return (ogTags ?? []).filter(t => t.property === 'article:tag').map(t => t.content);
}

function contentItemPath(url: string): string {
  try {
    return new URL(url, PUBLIC_BASE_URL).pathname.replace(/\/$/, '') || '/';
  } catch {
    return (url.startsWith('/') ? url : `/${url}`).replace(/\/$/, '') || '/';
  }
}

function validatorResponseToRenderedSeo(data: ValidatorResponse): RenderedSeoData {
  const seo = data.seo;
  if (!seo) {
    return {
      title: '', metaDescription: '', canonicalUrl: '', ogTitle: '', ogDescription: '',
      ogImage: '', twitterCard: '', twitterTitle: '', twitterDescription: '', twitterImage: '',
      robotsMeta: '', h1Tag: '', schemaTypes: [], keywords: [], focusKeywordsInContent: [],
    };
  }

  const ogTags = seo.ogTags ?? [];
  const twitterTags = seo.twitterTags ?? [];

  const ogTitle = ogTags.find(t => t.property === 'og:title')?.content || '';
  const ogDescription = ogTags.find(t => t.property === 'og:description')?.content || '';
  const ogImage = ogTags.find(t => t.property === 'og:image')?.content || '';

  const twitterCard = twitterTags.find(t => t.name === 'twitter:card')?.content || '';
  const twitterTitle = twitterTags.find(t => t.name === 'twitter:title')?.content || '';
  const twitterDescription = twitterTags.find(t => t.name === 'twitter:description')?.content || '';
  const twitterImage = twitterTags.find(t => t.name === 'twitter:image')?.content || '';

  let schemaTypes: string[] = [];
  try {
    const sd = seo.structuredData ?? seo.jsonLd ?? [];
    schemaTypes = sd
      .map(j => {
        try {
          const p = j.parsed;
          if (p && typeof p === 'object' && !p.parseError) {
            if (Array.isArray(p)) return p.map((i: any) => i['@type']).filter(Boolean);
            return p['@type'];
          }
        } catch {}
        return null;
      })
      .flat()
      .filter(Boolean);
  } catch {}

  let keywords: string[] = [];
  if (typeof (seo as any).keywords === 'string' && (seo as any).keywords.trim()) {
    keywords = (seo as any).keywords.split(',').map((k: string) => k.trim()).filter(Boolean);
  } else if (Array.isArray((seo as any).keywords)) {
    keywords = (seo as any).keywords;
  } else {
    keywords = parseKeywordsFromOgTags(seo.ogTags);
  }

  return {
    title: seo.title,
    metaDescription: seo.metaDescription,
    canonicalUrl: seo.canonical,
    ogTitle,
    ogDescription,
    ogImage,
    twitterCard,
    twitterTitle,
    twitterDescription,
    twitterImage,
    robotsMeta: seo.robots,
    h1Tag: seo.h1,
    schemaTypes,
    keywords,
    focusKeywordsInContent: [],
  };
}

const ValidateSeoModal: React.FC<Props> = ({ item, blogs, properties, onClose, onValidationComplete }) => {
  const [validation, setValidation] = useState<SeoValidationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [selectedField, setSelectedField] = useState<string | null>(null);
  const [showDebug, setShowDebug] = useState(false);
  const [debugData, setDebugData] = useState<DebugData | null>(null);
  const [serverRunning, setServerRunning] = useState<boolean | null>(null);
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});
  const cancelledRef = useRef(false);

  const toggleSection = (key: string) => {
    setExpandedSections(prev => ({ ...prev, [key]: !prev[key] }));
  };

  useEffect(() => {
    checkValidatorHealth()
      .then(ok => setServerRunning(ok))
      .catch(() => setServerRunning(false));
  }, []);

  const runValidation = async () => {
    setLoading(true);
    setFetchError(null);
    setValidation(null);
    setDebugData(null);
    setExpandedSections({});
    cancelledRef.current = false;

    const requestedUrl = item.url.startsWith('http') ? item.url : buildPublicUrl(item.url);
    const source = getSeoSourceForContentItem(item, blogs, properties);

    try {
      const result = await validateUrlWithPlaywright(requestedUrl);
      if (cancelledRef.current) return;

      const seo = result.seo;

      setDebugData({
        requestedUrl: result.requestedUrl,
        finalUrl: result.finalUrl,
        httpStatus: result.httpStatus,
        responseTimeMs: result.executionTimeMs,
        executionTimeMs: result.executionTimeMs,
        contentType: 'text/html (Playwright rendered)',
        renderedHtml: result.renderedHtml,
        renderedHead: result.renderedHead,
        screenshot: result.screenshot,
        rawSeo: seo,
      });

      setServerRunning(true);

      if (!result.success) {
        setFetchError(`Validator error: ${result.error || 'Unknown error'}`);
        setLoading(false);
        return;
      }

      if (result.httpStatus && result.httpStatus >= 400) {
        const statusMessage = result.httpStatus === 429
          ? 'The public website rate-limited the validator. Wait a few minutes, then retry.'
          : `The public website returned HTTP ${result.httpStatus}.`;
        setFetchError(statusMessage);
        setLoading(false);
        return;
      }

      if (!result.renderedHtml || result.renderedHtml.length < 50) {
        setFetchError(`Could not retrieve public page. Received empty response (${result.renderedHtml?.length || 0} chars) from ${requestedUrl}`);
        setLoading(false);
        return;
      }

      const rendered = validatorResponseToRenderedSeo(result);

      let comparisonResult: SeoValidationResult;
      const foundProperty = item.contentType === 'property'
        ? properties.find(p => p.id === item.contentId || item.url.includes(p.seo?.slug || ''))
        : null;
      const itemPath = contentItemPath(item.url);
      const foundBlog = !foundProperty
        ? blogs.find(b =>
            b.id === item.contentId ||
            item.id.includes(b.id) ||
            item.url.includes(b.slug) ||
            Boolean(b.pageType && itemPath === `/${b.pageType}`)
          )
        : null;
      if (foundProperty) {
        comparisonResult = compareSeoWithFallback('property', foundProperty, rendered, requestedUrl);
      } else if (foundBlog) {
        comparisonResult = compareSeoWithFallback(
          foundBlog.pageType ? 'legal' : 'blog',
          foundBlog,
          rendered,
          requestedUrl
        );
      } else {
        comparisonResult = compareSeoWithFallback(null, null, rendered, requestedUrl);
      }

      if (cancelledRef.current) return;
      setValidation(comparisonResult);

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

      comparisonResult.score = statusAndScore.score;
      comparisonResult.status = statusAndScore.status;
      comparisonResult.failedRules = failedRules;

      const updatePayload: ValidationUpdatePayload = {
        url: requestedUrl,
        contentId: item.contentId,
        contentType: item.contentType,
        validation: comparisonResult,
        seoValidation: persistedValidation,
        validationReport,
        status: statusAndScore.status,
        score: statusAndScore.score,
      };
      onValidationComplete?.(updatePayload);
    } catch (e) {
      if (cancelledRef.current) return;
      const isConnRefused = e instanceof TypeError && (
        e.message.includes('Failed to fetch') || e.message.includes('NetworkError')
      );
      const message = isConnRefused
        ? 'Validator server is not running. Start it with: cd server/seo-validator && npm install && npm start'
        : e instanceof Error ? e.message : 'Validation failed';
      setFetchError(message);
      setServerRunning(false);
    }
    setLoading(false);
  };

  useEffect(() => {
    runValidation();
    return () => { cancelledRef.current = true; };
  }, []);

  const explanations = validation ? buildIssueExplanations(validation) : [];

  const DebugPanel = () => {
    if (!debugData) return null;
    if (!showDebug) return null;

    const d = debugData;

    return (
      <div className="mb-6 rounded-xl border border-slate-700 bg-slate-900 overflow-hidden">
        <div className="p-4 text-green-400 font-mono text-[11px] space-y-1">
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-3">
            Debug — Playwright Rendered Page Diagnostics
          </p>

          {/* Request metadata */}
          <div className="grid grid-cols-[150px_1fr] gap-x-4 gap-y-1.5 mb-4">
            <span className="text-slate-500">Requested URL:</span>
            <span className="text-green-300 break-all">{d.requestedUrl}</span>
            <span className="text-slate-500">Final URL:</span>
            <span className="text-green-300 break-all">{d.finalUrl || '(no redirect)'}</span>
            <span className="text-slate-500">HTTP Status:</span>
            <span className={d.httpStatus === 200 ? 'text-green-300' : 'text-red-400'}>{d.httpStatus ?? 'N/A'}</span>
            <span className="text-slate-500">Execution Time:</span>
            <span className="text-green-300">{d.executionTimeMs != null ? `${d.executionTimeMs}ms` : 'N/A'}</span>
            <span className="text-slate-500">Content-Type:</span>
            <span className="text-green-300">{d.contentType}</span>
            <span className="text-slate-500">HTML Size:</span>
            <span className="text-green-300">{d.renderedHtml ? `${d.renderedHtml.length.toLocaleString()} chars` : 'N/A'}</span>
          </div>

          {d.rawSeo && (
            <>
              {/* Parsed SEO Fields */}
              <div className="mb-4">
                <button
                  type="button"
                  onClick={() => toggleSection('parsed')}
                  className="flex items-center gap-1.5 text-slate-400 hover:text-slate-300 transition-colors mb-2"
                >
                  {expandedSections.parsed ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
                  <span className="text-[10px] font-bold uppercase tracking-wider">Parsed SEO Fields</span>
                </button>
                {expandedSections.parsed && (
                  <div className="grid grid-cols-[150px_1fr] gap-x-4 gap-y-1.5 pl-4">
                    <span className="text-slate-500">Title:</span>
                    <span className={d.rawSeo.title ? 'text-green-300' : 'text-red-400'}>{d.rawSeo.title || '(empty)'}</span>
                    <span className="text-slate-500">Meta Description:</span>
                    <span className={d.rawSeo.metaDescription ? 'text-green-300' : 'text-red-400'}>{d.rawSeo.metaDescription || '(empty)'}</span>
                    <span className="text-slate-500">Canonical:</span>
                    <span className={d.rawSeo.canonical ? 'text-green-300' : 'text-red-400'}>{d.rawSeo.canonical || '(empty)'}</span>
                    <span className="text-slate-500">Robots:</span>
                    <span className={d.rawSeo.robots ? 'text-green-300' : 'text-slate-500'}>{d.rawSeo.robots || '(not set)'}</span>
                    <span className="text-slate-500">Viewport:</span>
                    <span className="text-green-300">{d.rawSeo.viewport || '(not set)'}</span>
                    <span className="text-slate-500">Theme Color:</span>
                    <span className="text-green-300">{d.rawSeo.themeColor || '(not set)'}</span>
                    <span className="text-slate-500">Favicon:</span>
                    <span className={d.rawSeo.favicon ? 'text-green-300' : 'text-slate-500'}>{d.rawSeo.favicon || '(not set)'}</span>
                    <span className="text-slate-500">H1 Tag:</span>
                    <span className={d.rawSeo.h1 ? 'text-green-300' : 'text-red-400'}>{d.rawSeo.h1 || '(empty)'}</span>
                  </div>
                )}
              </div>

              {/* Open Graph */}
              <div className="mb-4">
                <button
                  type="button"
                  onClick={() => toggleSection('og')}
                  className="flex items-center gap-1.5 text-slate-400 hover:text-slate-300 transition-colors"
                >
                  {expandedSections.og ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
                  <span className="text-[10px] font-bold uppercase tracking-wider">Open Graph Tags ({d.rawSeo.ogTags?.length || 0})</span>
                </button>
                {expandedSections.og && (
                  <div className="mt-2 space-y-1 pl-4">
                    {(!d.rawSeo.ogTags || d.rawSeo.ogTags.length === 0) ? (
                      <span className="text-red-400">No Open Graph tags found in rendered page</span>
                    ) : (
                      d.rawSeo.ogTags.map((t: any, i: number) => (
                        <div key={i}>
                          <span className="text-slate-500">{t.property}: </span>
                          <span className="text-green-300 break-all">{t.content}</span>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>

              {/* Twitter */}
              <div className="mb-4">
                <button
                  type="button"
                  onClick={() => toggleSection('twitter')}
                  className="flex items-center gap-1.5 text-slate-400 hover:text-slate-300 transition-colors"
                >
                  {expandedSections.twitter ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
                  <span className="text-[10px] font-bold uppercase tracking-wider">Twitter Card Tags ({d.rawSeo.twitterTags?.length || 0})</span>
                </button>
                {expandedSections.twitter && (
                  <div className="mt-2 space-y-1 pl-4">
                    {(!d.rawSeo.twitterTags || d.rawSeo.twitterTags.length === 0) ? (
                      <span className="text-red-400">No Twitter Card tags found in rendered page</span>
                    ) : (
                      d.rawSeo.twitterTags.map((t: any, i: number) => (
                        <div key={i}>
                          <span className="text-slate-500">{t.name}: </span>
                          <span className="text-green-300 break-all">{t.content}</span>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>

              {/* JSON-LD */}
              <div className="mb-4">
                <button
                  type="button"
                  onClick={() => toggleSection('jsonld')}
                  className="flex items-center gap-1.5 text-slate-400 hover:text-slate-300 transition-colors"
                >
                  {expandedSections.jsonld ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
                  <span className="text-[10px] font-bold uppercase tracking-wider">JSON-LD Structured Data ({(d.rawSeo.structuredData ?? d.rawSeo.jsonLd ?? []).length || 0})</span>
                </button>
                {expandedSections.jsonld && (
                  <div className="mt-2 space-y-2 pl-4">
                    {(!(d.rawSeo.structuredData ?? d.rawSeo.jsonLd) || (d.rawSeo.structuredData ?? d.rawSeo.jsonLd).length === 0) ? (
                      <span className="text-red-400">No JSON-LD structured data found in rendered page</span>
                    ) : (
                      (d.rawSeo.structuredData ?? d.rawSeo.jsonLd ?? []).map((j: any, i: number) => (
                        <div key={i} className="bg-slate-800 p-2 rounded-lg">
                          <pre className="text-[10px] text-green-300 whitespace-pre-wrap break-all">{JSON.stringify(j.parsed, null, 2)}</pre>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>

              {/* Hreflang */}
              <div className="mb-4">
                <button
                  type="button"
                  onClick={() => toggleSection('hreflang')}
                  className="flex items-center gap-1.5 text-slate-400 hover:text-slate-300 transition-colors"
                >
                  {expandedSections.hreflang ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
                  <span className="text-[10px] font-bold uppercase tracking-wider">Hreflang Tags ({d.rawSeo.hreflangTags?.length || 0})</span>
                </button>
                {expandedSections.hreflang && (
                  <div className="mt-2 space-y-1 pl-4">
                    {(!d.rawSeo.hreflangTags || d.rawSeo.hreflangTags.length === 0) ? (
                      <span className="text-slate-500">No hreflang tags</span>
                    ) : (
                      d.rawSeo.hreflangTags.map((t: any, i: number) => (
                        <div key={i}>
                          <span className="text-slate-500">{t.hreflang}: </span>
                          <span className="text-green-300 break-all">{t.href}</span>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>

              {/* Headings */}
              <div className="mb-4">
                <button
                  type="button"
                  onClick={() => toggleSection('headings')}
                  className="flex items-center gap-1.5 text-slate-400 hover:text-slate-300 transition-colors"
                >
                  {expandedSections.headings ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
                  <span className="text-[10px] font-bold uppercase tracking-wider">Headings ({d.rawSeo.headings?.length || 0})</span>
                </button>
                {expandedSections.headings && (
                  <div className="mt-2 space-y-1 pl-4">
                    {d.rawSeo.headings?.map((h: any, i: number) => (
                      <div key={i}>
                        <span className="text-slate-500">&lt;{h.tag}&gt;: </span>
                        <span className="text-green-300">{h.text || '(empty)'}</span>
                      </div>
                    )) || <span className="text-slate-500">No headings</span>}
                  </div>
                )}
              </div>

              {/* Images */}
              <div className="mb-4">
                <button
                  type="button"
                  onClick={() => toggleSection('images')}
                  className="flex items-center gap-1.5 text-slate-400 hover:text-slate-300 transition-colors"
                >
                  {expandedSections.images ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
                  <span className="text-[10px] font-bold uppercase tracking-wider">Images ({d.rawSeo.images?.length || 0})</span>
                </button>
                {expandedSections.images && (
                  <div className="mt-2 space-y-1 pl-4">
                    {d.rawSeo.images?.map((img: any, i: number) => (
                      <div key={i}>
                        <span className="text-slate-500">alt="{img.alt}": </span>
                        <span className="text-green-300 break-all">{img.src}</span>
                      </div>
                    )) || <span className="text-slate-500">No images</span>}
                  </div>
                )}
              </div>

              {/* Internal Links */}
              <div className="mb-4">
                <button
                  type="button"
                  onClick={() => toggleSection('links')}
                  className="flex items-center gap-1.5 text-slate-400 hover:text-slate-300 transition-colors"
                >
                  {expandedSections.links ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
                  <span className="text-[10px] font-bold uppercase tracking-wider">Internal Links ({d.rawSeo.internalLinks?.length || 0})</span>
                </button>
                {expandedSections.links && (
                  <div className="mt-2 space-y-1 pl-4">
                    {d.rawSeo.internalLinks?.map((link: any, i: number) => (
                      <div key={i}>
                        <span className="text-slate-500">{link.text || '(no text)'}: </span>
                        <span className="text-green-300 break-all">{link.href}</span>
                      </div>
                    )) || <span className="text-slate-500">No internal links</span>}
                  </div>
                )}
              </div>
            </>
          )}

          {/* Rendered Head */}
          {d.renderedHead && (
            <div className="mb-4">
              <button
                type="button"
                onClick={() => toggleSection('rawhead')}
                className="flex items-center gap-1.5 text-slate-400 hover:text-slate-300 transition-colors"
              >
                {expandedSections.rawhead ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
                <span className="text-[10px] font-bold uppercase tracking-wider">Rendered &lt;head&gt; HTML</span>
              </button>
              {expandedSections.rawhead && (
                <pre className="mt-2 text-[10px] text-green-300 whitespace-pre-wrap break-all bg-slate-800 p-3 rounded-lg max-h-[400px] overflow-y-auto">
                  {d.renderedHead}
                </pre>
              )}
            </div>
          )}

          {/* Rendered Full HTML */}
          {d.renderedHtml && (
            <div className="mb-4">
              <button
                type="button"
                onClick={() => toggleSection('rawhtml')}
                className="flex items-center gap-1.5 text-slate-400 hover:text-slate-300 transition-colors"
              >
                {expandedSections.rawhtml ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
                <span className="text-[10px] font-bold uppercase tracking-wider">Rendered Full HTML ({d.renderedHtml.length.toLocaleString()} chars)</span>
              </button>
              {expandedSections.rawhtml && (
                <pre className="mt-2 text-[10px] text-green-300 whitespace-pre-wrap break-all bg-slate-800 p-3 rounded-lg max-h-[400px] overflow-y-auto">
                  {d.renderedHtml.slice(0, 10000)}{d.renderedHtml.length > 10000 ? '\n\n... (truncated)' : ''}
                </pre>
              )}
            </div>
          )}

          {/* Screenshot */}
          {d.screenshot && (
            <div className="mb-4">
              <button
                type="button"
                onClick={() => toggleSection('screenshot')}
                className="flex items-center gap-1.5 text-slate-400 hover:text-slate-300 transition-colors"
              >
                {expandedSections.screenshot ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
                <span className="text-[10px] font-bold uppercase tracking-wider">Screenshot</span>
              </button>
              {expandedSections.screenshot && (
                <img
                  src={`data:image/png;base64,${d.screenshot}`}
                  alt="Page screenshot"
                  className="mt-2 rounded-lg border border-slate-700 max-w-full"
                />
              )}
            </div>
          )}

          {validation && (
            <div className="mt-2 pt-2 border-t border-slate-700 text-slate-500">
              <span>Total comparisons: {validation.total} | Passed: {validation.passed} | Failed: {validation.failed}</span>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4" onClick={onClose}>
      <div
        className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-3xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-6 pb-4 border-b border-slate-100 sticky top-0 bg-white z-10">
          <div className="flex items-center gap-3">
            <div>
              <h3 className="text-base font-bold text-slate-900">Validate Rendered SEO</h3>
              <p className="text-xs text-slate-500 font-mono truncate max-w-[300px]">{item.url}</p>
            </div>
            {validation && (
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                validation.failed === 0 ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
              }`}>
                {validation.passed}/{validation.total} passed
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            {serverRunning === false && (
              <span className="flex items-center gap-1.5 px-2 py-1 bg-rose-100 text-rose-700 rounded-lg text-[9px] font-bold uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                Validator Offline
              </span>
            )}
            <button
              type="button"
              onClick={() => setShowDebug(!showDebug)}
              className={`p-2 rounded-xl transition-all ${showDebug ? 'bg-amber-100 text-amber-700' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-100'}`}
              title="Toggle debug diagnostics"
            >
              <Bug className="w-4 h-4" />
            </button>
            <button type="button" onClick={onClose} className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-all">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-6">
          <DebugPanel />

          {serverRunning === false && !loading && !fetchError && (
            <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-xl">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-amber-800 mb-1">Validator Server Offline</p>
                  <p className="text-xs text-amber-700 leading-relaxed">
                    The Playwright validation server is not running. To validate rendered SEO:
                  </p>
                  <pre className="mt-2 text-[11px] bg-amber-100/50 p-2 rounded-lg text-amber-800 font-mono">
                    cd server/seo-validator{'\n'}
                    npm install{'\n'}
                    npx playwright install chromium{'\n'}
                    npm start
                  </pre>
                  <button
                    type="button"
                    onClick={runValidation}
                    disabled={loading}
                    className="mt-3 px-4 py-2 rounded-xl bg-amber-600 text-white text-xs font-bold hover:bg-amber-700 transition-all"
                  >
                    {loading ? 'Connecting...' : 'Try Again'}
                  </button>
                </div>
              </div>
            </div>
          )}

          {loading && (
            <div className="flex items-center justify-center py-12">
              <RefreshCw className="w-6 h-6 text-indigo-600 animate-spin" />
              <span className="ml-3 text-sm font-semibold text-slate-600">
                Launching headless Chromium to render {buildPublicUrl(item.url)} ...
              </span>
            </div>
          )}

          {fetchError && !loading && (
            <div className="p-5 bg-rose-50 border border-rose-200 rounded-xl">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-rose-800 mb-1">Could not validate public page.</p>
                  <p className="text-xs text-rose-700 leading-relaxed">{fetchError}</p>
                  {debugData && (
                    <div className="mt-3 text-[11px] font-mono text-rose-600 bg-rose-100/50 p-2 rounded-lg space-y-1">
                      <p>Requested URL: {debugData.requestedUrl}</p>
                      <p>Final URL: {debugData.finalUrl || 'N/A'}</p>
                      <p>Status: {debugData.httpStatus ?? 'N/A'} | Execution: {debugData.executionTimeMs ?? 'N/A'}ms</p>
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={runValidation}
                    className="mt-3 px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 transition-all"
                  >
                    Retry
                  </button>
                </div>
              </div>
            </div>
          )}

          {validation && !loading && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 px-3 py-2 bg-indigo-50 border border-indigo-200 rounded-xl text-xs">
                <CheckCircle2 className="w-4 h-4 text-indigo-500" />
                <span className="text-indigo-700 font-medium">
                  Validated via Playwright: <span className="font-mono">{debugData?.finalUrl || buildPublicUrl(item.url)}</span>
                </span>
                <a
                  href={debugData?.finalUrl || buildPublicUrl(item.url)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-auto text-indigo-500 hover:text-indigo-700"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {debugData?.executionTimeMs != null && (
                <div className="text-center text-[11px] text-slate-400 font-medium">
                  Rendered in {debugData.executionTimeMs}ms (headless Chromium via Playwright)
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-center">
                  <p className="text-2xl font-black text-slate-900">{validation.total}</p>
                  <p className="text-xs text-slate-500 font-medium">Total Checks</p>
                </div>
                <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200 text-center">
                  <p className="text-2xl font-black text-emerald-600">{validation.passed}</p>
                  <p className="text-xs text-emerald-600 font-medium">Passed</p>
                </div>
                <div className="p-4 bg-rose-50 rounded-xl border border-rose-200 text-center">
                  <p className="text-2xl font-black text-rose-600">{validation.failed}</p>
                  <p className="text-xs text-rose-600 font-medium">Failed</p>
                </div>
              </div>

              <div className="space-y-2">
                {validation.comparisons.map((comp) => {
                  const isSelected = selectedField === comp.field;
                  const explanation = explanations.find(e => e.field === comp.field);
                  const isAuto = comp.fallback?.autoGenerated;
                  return (
                    <div key={comp.field}>
                      <button
                        type="button"
                        onClick={() => setSelectedField(isSelected ? null : comp.field)}
                        className={`w-full flex items-center justify-between p-3 rounded-xl border text-left transition-all ${
                          comp.status === 'pass' ? 'bg-emerald-50/50 border-emerald-200/60 hover:bg-emerald-50' :
                          comp.status === 'mismatch' ? 'bg-amber-50/50 border-amber-200/60 hover:bg-amber-50' :
                          'bg-rose-50/50 border-rose-200/60 hover:bg-rose-50'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          {comp.status === 'pass' ? <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" /> :
                           comp.status === 'mismatch' ? <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" /> :
                           <XCircle className="w-4 h-4 text-rose-600 shrink-0" />}
                          <div className="min-w-0">
                            <span className="text-xs font-bold text-slate-800 capitalize">{comp.field.replace(/([A-Z])/g, ' $1').trim()}</span>
                            <p className="text-[10px] text-slate-500 truncate max-w-[400px]">
                              {comp.status === 'pass' ? (
                                isAuto ? (
                                  <span className="flex items-center gap-1">
                                    <span className="text-emerald-600 font-semibold">✓ Auto-generated</span>
                                    <span className="text-slate-400">from {comp.fallback?.sourceLabel || 'fallback'}</span>
                                  </span>
                                ) : (
                                  <span className="text-emerald-600 font-mono">✓ {comp.rendered}</span>
                                )
                              ) : comp.difference || comp.status}
                            </p>
                          </div>
                        </div>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase shrink-0 ${
                          isAuto && comp.status === 'pass' ? 'bg-indigo-100 text-indigo-700' :
                          comp.status === 'pass' ? 'bg-emerald-100 text-emerald-700' :
                          comp.status === 'mismatch' ? 'bg-amber-100 text-amber-700' :
                          'bg-rose-100 text-rose-700'
                        }`}>
                          {isAuto && comp.status === 'pass' ? 'Auto' : comp.status}
                        </span>
                      </button>

                      {isSelected && (
                        <div className="mt-1 ml-6 p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                          {isAuto && (
                            <div className="flex items-center gap-2 px-3 py-2 bg-indigo-50 border border-indigo-200 rounded-lg text-xs">
                              <CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0" />
                              <span className="text-indigo-700">
                                Auto-generated from <strong>{comp.fallback?.sourceLabel}</strong>
                              </span>
                            </div>
                          )}
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                                {isAuto ? 'Final Value' : 'Expected'}
                              </p>
                              <pre className="text-xs bg-white p-2 rounded-lg border border-slate-200 text-slate-700 break-all whitespace-pre-wrap">{comp.configured || '(empty)'}</pre>
                            </div>
                            <div>
                              <p className="text-[10px] font-bold text-rose-600 uppercase tracking-wider mb-1">Rendered (public page)</p>
                              <pre className="text-xs bg-white p-2 rounded-lg border border-slate-200 text-slate-700 break-all whitespace-pre-wrap">{comp.rendered || '(empty)'}</pre>
                            </div>
                          </div>
                          {comp.difference && (
                            <div>
                              <p className="text-[10px] font-bold text-amber-600 uppercase tracking-wider mb-1">Difference</p>
                              <p className="text-xs text-amber-700">{comp.difference}</p>
                            </div>
                          )}
                          {!isAuto && explanation && (
                            <div>
                              <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider mb-1">How to fix</p>
                              <p className="text-xs text-slate-700">{explanation.howToFix}</p>
                            </div>
                          )}
                          {isAuto && comp.status === 'pass' && (
                            <div>
                              <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider mb-1">Status</p>
                              <p className="text-xs text-slate-700">
                                ✓ <strong>Auto-generated</strong> — No manual configuration needed. To override, go to SEO Settings.
                              </p>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="flex justify-center pt-4">
                <button
                  type="button"
                  onClick={runValidation}
                  disabled={loading}
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 transition-all shadow-sm flex items-center gap-2 disabled:opacity-50"
                >
                  <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                  Re-validate via Playwright
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ValidateSeoModal;
