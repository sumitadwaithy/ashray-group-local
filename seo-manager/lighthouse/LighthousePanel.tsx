import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  startLighthouseRun,
  getLighthouseStatus,
  getLighthouseHistory,
  compareLighthouseRuns,
  deleteLighthouseHistory,
} from '../engine/lighthouseApi';
import type { LighthouseAuditResult, LighthouseRunStatus, LighthouseComparisonDiff } from '../../types';
import { PUBLIC_BASE_URL } from '../engine/publicUrl';
import LighthouseGauge from '../seo/LighthouseGauge';

const POLL_INTERVAL = 1500;

function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1048576) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / 1048576).toFixed(1)} MB`;
}

function formatMs(ms: number | null): string {
  if (ms == null) return '—';
  if (ms < 1000) return `${Math.round(ms)} ms`;
  return `${(ms / 1000).toFixed(1)} s`;
}

function clsRating(cls: number | null): { label: string; color: string } {
  if (cls == null) return { label: '—', color: 'text-slate-400' };
  if (cls < 0.1) return { label: 'Good', color: 'text-emerald-600' };
  if (cls < 0.25) return { label: 'Needs Improvement', color: 'text-amber-600' };
  return { label: 'Poor', color: 'text-rose-600' };
}

function metricRating(value: number | null, thresholds: [number, number]): { label: string; color: string } {
  if (value == null) return { label: '—', color: 'text-slate-400' };
  const [good, poor] = thresholds;
  if (value < good) return { label: 'Good', color: 'text-emerald-600' };
  if (value < poor) return { label: 'Needs Improvement', color: 'text-amber-600' };
  return { label: 'Poor', color: 'text-rose-600' };
}

function getDeltaClass(delta: number | null): string {
  if (delta == null) return 'text-slate-400';
  if (delta > 0) return 'text-rose-500';
  if (delta < 0) return 'text-emerald-500';
  return 'text-slate-400';
}

function formatDelta(delta: number | null): string {
  if (delta == null) return '—';
  const sign = delta > 0 ? '+' : '';
  return `${sign}${delta}`;
}

function formatScoreDelta(delta: number | null): string {
  if (delta == null) return '—';
  const sign = delta > 0 ? '+' : '';
  return `${sign}${delta}`;
}

interface LighthousePanelProps {
  initialUrl?: string;
}

const LighthousePanel: React.FC<LighthousePanelProps> = ({ initialUrl }) => {
  const [auditUrl, setAuditUrl] = useState(initialUrl || PUBLIC_BASE_URL);
  const [isRunning, setIsRunning] = useState(false);
  const [runId, setRunId] = useState<string | null>(null);
  const [runStatus, setRunStatus] = useState<LighthouseRunStatus | null>(null);
  const [currentResult, setCurrentResult] = useState<LighthouseAuditResult | null>(null);
  const [history, setHistory] = useState<LighthouseAuditResult[]>([]);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'report' | 'history' | 'compare'>('report');
  const [compareRun1, setCompareRun1] = useState<string>('');
  const [compareRun2, setCompareRun2] = useState<string>('');
  const [comparison, setComparison] = useState<{ run1: LighthouseAuditResult; run2: LighthouseAuditResult; diff: LighthouseComparisonDiff } | null>(null);
  const [scheduleEnabled, setScheduleEnabled] = useState(false);
  const [scheduleFrequency, setScheduleFrequency] = useState<'daily' | 'weekly' | 'monthly'>('weekly');
  const [lastScheduledRun, setLastScheduledRun] = useState<string | null>(null);
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [lighthouseAvailable, setLighthouseAvailable] = useState<boolean | null>(null);
  const [openReportUrl, setOpenReportUrl] = useState<string | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('lighthouse_schedule');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setScheduleEnabled(parsed.enabled || false);
        setScheduleFrequency(parsed.frequency || 'weekly');
        setLastScheduledRun(parsed.lastRun || null);
      } catch {}
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('lighthouse_schedule', JSON.stringify({
      enabled: scheduleEnabled,
      frequency: scheduleFrequency,
      lastRun: lastScheduledRun,
    }));
  }, [scheduleEnabled, scheduleFrequency, lastScheduledRun]);

  const loadHistory = useCallback(async () => {
    setHistoryLoading(true);
    try {
      const data = await getLighthouseHistory();
      setHistory(data.reports || []);
    } catch {
      setHistory([]);
    }
    setHistoryLoading(false);
  }, []);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  useEffect(() => {
    if (runId && isRunning) {
      pollRef.current = setInterval(async () => {
        try {
          const status = await getLighthouseStatus(runId);
          setRunStatus(status);

          if (status.status === 'complete' && status.result) {
            setCurrentResult(status.result);
            setIsRunning(false);
            setRunId(null);
            if (pollRef.current) clearInterval(pollRef.current);
            loadHistory();
          } else if (status.status === 'error') {
            setError(status.error || 'Lighthouse audit failed');
            setIsRunning(false);
            setRunId(null);
            if (pollRef.current) clearInterval(pollRef.current);
          }
        } catch {
          setError('Failed to poll Lighthouse status. Is the validator server running?');
          setIsRunning(false);
          setRunId(null);
          if (pollRef.current) clearInterval(pollRef.current);
        }
      }, POLL_INTERVAL);

      return () => {
        if (pollRef.current) clearInterval(pollRef.current);
      };
    }
  }, [runId, isRunning, loadHistory]);

  const handleRunTest = useCallback(async () => {
    setError(null);
    setCurrentResult(null);
    setRunStatus(null);
    setIsRunning(true);

    try {
      const { runId: newRunId } = await startLighthouseRun(auditUrl);
      setRunId(newRunId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to start Lighthouse audit');
      setIsRunning(false);
    }
  }, [auditUrl]);

  const handleOpenReport = useCallback(() => {
    if (currentResult) {
      const reportWindow = window.open('', '_blank');
      if (!reportWindow) return;
      const html = generateStandaloneHtml(currentResult);
      reportWindow.document.write(html);
      reportWindow.document.close();
    }
  }, [currentResult]);

  const handleDownloadJson = useCallback(() => {
    if (!currentResult) return;
    const blob = new Blob([JSON.stringify(currentResult, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `lighthouse-${currentResult.url.replace(/[^a-z0-9]/gi, '-')}-${currentResult.timestamp.slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [currentResult]);

  const handleDownloadHtml = useCallback(() => {
    if (!currentResult) return;
    const html = generateStandaloneHtml(currentResult);
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `lighthouse-${currentResult.url.replace(/[^a-z0-9]/gi, '-')}-${currentResult.timestamp.slice(0, 10)}.html`;
    a.click();
    URL.revokeObjectURL(url);
  }, [currentResult]);

  const handleCompare = useCallback(async () => {
    if (!compareRun1 || !compareRun2) return;
    try {
      const data = await compareLighthouseRuns(compareRun1, compareRun2);
      setComparison(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Comparison failed');
    }
  }, [compareRun1, compareRun2]);

  const handleDeleteHistory = useCallback(async (id: string) => {
    try {
      await deleteLighthouseHistory(id);
      loadHistory();
    } catch {}
  }, [loadHistory]);

  const handleScheduledRun = useCallback(async () => {
    if (scheduleEnabled && lighthouseAvailable) {
      try {
        const { runId: newRunId } = await startLighthouseRun(PUBLIC_BASE_URL);
        const pollForCompletion = () => {
          const check = async () => {
            try {
              const status = await getLighthouseStatus(newRunId);
              if (status.status === 'complete' || status.status === 'error') {
                setLastScheduledRun(new Date().toISOString());
                loadHistory();
                return;
              }
              setTimeout(check, 5000);
            } catch { setTimeout(check, 5000); }
          };
          check();
        };
        pollForCompletion();
      } catch {}
    }
  }, [scheduleEnabled, lighthouseAvailable, loadHistory]);

  useEffect(() => {
    if (!scheduleEnabled || !lighthouseAvailable) return;

    const checkSchedule = () => {
      if (!lastScheduledRun) {
        handleScheduledRun();
        return;
      }

      const last = new Date(lastScheduledRun).getTime();
      const now = Date.now();
      const msInDay = 86400000;

      let interval: number;
      if (scheduleFrequency === 'daily') interval = msInDay;
      else if (scheduleFrequency === 'weekly') interval = msInDay * 7;
      else interval = msInDay * 30;

      if (now - last >= interval) {
        handleScheduledRun();
      }
    };

    checkSchedule();
    const intervalId = setInterval(checkSchedule, 60000);
    return () => clearInterval(intervalId);
  }, [scheduleEnabled, scheduleFrequency, lastScheduledRun, lighthouseAvailable, handleScheduledRun]);

  const lastResult = currentResult || history[0] || null;
  const hasResult = currentResult || history.length > 0;

  const renderLogs = () => {
    if (!runStatus || !isRunning) return null;
    return (
      <div className="mb-6 p-4 bg-slate-900 rounded-xl font-mono text-[11px] leading-relaxed max-h-[200px] overflow-y-auto space-y-1">
        {runStatus.logs.map((log, i) => (
          <div key={i} className={`flex items-start gap-2 ${
            log.type === 'error' ? 'text-rose-400' :
            log.type === 'success' ? 'text-emerald-400' :
            'text-slate-300'
          }`}>
            <span className="shrink-0 text-slate-500">{'>'}</span>
            <span>{log.message}</span>
          </div>
        ))}
        {runStatus.status === 'running' && (
          <div className="flex items-center gap-2 text-indigo-400">
            <svg className="animate-spin w-3 h-3" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            <span>Running...</span>
          </div>
        )}
      </div>
    );
  };

  const renderScoreCards = () => {
    if (!lastResult) return null;
    const { scores } = lastResult;
    return (
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        <LighthouseGauge score={scores.performance ?? 0} label="Performance" size={120} />
        <LighthouseGauge score={scores.accessibility ?? 0} label="Accessibility" size={120} />
        <LighthouseGauge score={scores.bestPractices ?? 0} label="Best Practices" size={120} />
        <LighthouseGauge score={scores.seo ?? 0} label="SEO" size={120} />
      </div>
    );
  };

  const renderCoreWebVitals = () => {
    if (!lastResult) return null;
    const { metrics, displayValues } = lastResult;
    return (
      <div className="mb-8">
        <h5 className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-500 mb-4">Core Web Vitals</h5>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {[
            { label: 'LCP', value: metrics.lcp, display: displayValues.lcp, rating: metricRating(metrics.lcp, [2500, 4000]), unit: 'ms' },
            { label: 'FCP', value: metrics.fcp, display: displayValues.fcp, rating: metricRating(metrics.fcp, [1800, 3000]), unit: 'ms' },
            { label: 'CLS', value: metrics.cls, display: displayValues.cls, rating: clsRating(metrics.cls), unit: '' },
            { label: 'INP', value: metrics.inp, display: displayValues.inp, rating: metricRating(metrics.inp, [200, 500]), unit: 'ms' },
            { label: 'TBT', value: metrics.tbt, display: displayValues.tbt, rating: metricRating(metrics.tbt, [200, 600]), unit: 'ms' },
            { label: 'Speed Index', value: metrics.speedIndex, display: displayValues.speedIndex, rating: metricRating(metrics.speedIndex, [3400, 5800]), unit: 'ms' },
            { label: 'TTI', value: metrics.tti, display: displayValues.tti, rating: metricRating(metrics.tti, [3800, 7300]), unit: 'ms' },
          ].map((m) => (
            <div key={m.label} className="p-3 bg-white rounded-xl border border-slate-100 shadow-sm">
              <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400">{m.label}</span>
              <div className="mt-1 text-sm font-black text-slate-900">
                {m.display || (m.value != null ? formatMs(m.value) : '—')}
              </div>
              <span className={`text-[10px] font-bold ${m.rating.color}`}>{m.rating.label}</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderOpportunities = () => {
    if (!lastResult || !lastResult.opportunities.length) return null;
    return (
      <div className="mb-8">
        <h5 className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-500 mb-4">
          Performance Opportunities ({lastResult.opportunities.length})
        </h5>
        <div className="space-y-2">
          {lastResult.opportunities.slice(0, 10).map((opp) => (
            <div key={opp.id} className="flex items-center justify-between p-3 bg-white rounded-xl border border-slate-100 shadow-sm hover:border-indigo-200 transition-colors">
              <div className="flex items-center gap-3 min-w-0">
                <div className={`w-2 h-2 rounded-full shrink-0 ${
                  opp.score != null && opp.score >= 0.5 ? 'bg-amber-400' : 'bg-rose-400'
                }`} />
                <span className="text-xs font-semibold text-slate-700 truncate">{opp.title}</span>
              </div>
              <div className="flex items-center gap-4 shrink-0 ml-4">
                {opp.potentialSavings && (
                  <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-md">
                    Save {opp.potentialSavings}
                  </span>
                )}
                {opp.numericValue != null && (
                  <span className="text-[10px] font-semibold text-slate-400">{formatMs(opp.numericValue)}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderResourceSummary = () => {
    if (!lastResult) return null;
    const { resourceSummary, hasCaching, hasCompression, usesModernFormats, renderBlockingResources, lazyLoadingCount, largestImage } = lastResult;
    return (
      <div className="mb-8">
        <h5 className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-500 mb-4">Resource Summary</h5>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          <div className="p-3 bg-white rounded-xl border border-slate-100 shadow-sm">
            <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Total Size</span>
            <div className="mt-1 text-sm font-black text-slate-900">{formatBytes(resourceSummary.totalTransferSize)}</div>
          </div>
          <div className="p-3 bg-white rounded-xl border border-slate-100 shadow-sm">
            <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Total Requests</span>
            <div className="mt-1 text-sm font-black text-slate-900">{resourceSummary.totalRequestCount}</div>
          </div>
          <div className="p-3 bg-white rounded-xl border border-slate-100 shadow-sm">
            <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Images</span>
            <div className="mt-1 text-sm font-black text-slate-900">{formatBytes(resourceSummary.imageTransferSize)}</div>
            <span className="text-[9px] text-slate-400">{resourceSummary.imageRequestCount} requests</span>
          </div>
          <div className="p-3 bg-white rounded-xl border border-slate-100 shadow-sm">
            <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400">JavaScript</span>
            <div className="mt-1 text-sm font-black text-slate-900">{formatBytes(resourceSummary.scriptTransferSize)}</div>
            <span className="text-[9px] text-slate-400">{resourceSummary.scriptRequestCount} requests</span>
          </div>
          <div className="p-3 bg-white rounded-xl border border-slate-100 shadow-sm">
            <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400">CSS</span>
            <div className="mt-1 text-sm font-black text-slate-900">{formatBytes(resourceSummary.styleTransferSize)}</div>
            <span className="text-[9px] text-slate-400">{resourceSummary.styleRequestCount} requests</span>
          </div>
          <div className="p-3 bg-white rounded-xl border border-slate-100 shadow-sm">
            <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Caching</span>
            <div className={`mt-1 text-sm font-black ${hasCaching ? 'text-emerald-600' : 'text-rose-600'}`}>
              {hasCaching ? 'Enabled' : 'Disabled'}
            </div>
          </div>
          <div className="p-3 bg-white rounded-xl border border-slate-100 shadow-sm">
            <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Compression</span>
            <div className={`mt-1 text-sm font-black ${hasCompression ? 'text-emerald-600' : 'text-rose-600'}`}>
              {hasCompression ? 'Enabled' : 'Disabled'}
            </div>
          </div>
          <div className="p-3 bg-white rounded-xl border border-slate-100 shadow-sm">
            <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Modern Image Formats</span>
            <div className={`mt-1 text-sm font-black ${usesModernFormats ? 'text-emerald-600' : 'text-amber-600'}`}>
              {usesModernFormats ? 'Yes' : 'No'}
            </div>
          </div>
          {renderBlockingResources.length > 0 && (
            <div className="p-3 bg-white rounded-xl border border-slate-100 shadow-sm col-span-2">
              <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Render-Blocking Resources</span>
              <div className="mt-1 space-y-0.5">
                {renderBlockingResources.slice(0, 5).map((r, i) => (
                  <div key={i} className="text-[10px] text-slate-600 truncate">{r}</div>
                ))}
                {renderBlockingResources.length > 5 && (
                  <div className="text-[10px] text-slate-400">+{renderBlockingResources.length - 5} more</div>
                )}
              </div>
            </div>
          )}
          {largestImage && (
            <div className="p-3 bg-white rounded-xl border border-slate-100 shadow-sm col-span-2">
              <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Largest Image</span>
              <div className="mt-1 text-[10px] text-slate-600 truncate">{largestImage}</div>
            </div>
          )}
          <div className="p-3 bg-white rounded-xl border border-slate-100 shadow-sm">
            <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Lazy-Loaded Images</span>
            <div className="mt-1 text-sm font-black text-slate-900">{lazyLoadingCount}</div>
          </div>
        </div>
      </div>
    );
  };

  const renderHistory = () => {
    if (history.length === 0 && !historyLoading) {
      return (
        <div className="text-center py-10 text-slate-400 text-xs font-semibold">
          No audits yet. Run your first performance test.
        </div>
      );
    }

    if (historyLoading) {
      return (
        <div className="text-center py-10 text-slate-400 text-xs font-semibold">
          Loading...
        </div>
      );
    }

    return (
      <div className="overflow-x-auto">
        <table className="w-full text-[11px]">
          <thead>
            <tr className="border-b border-slate-100">
              <th className="text-left font-bold text-slate-400 uppercase tracking-wider pb-3 pr-4">Date</th>
              <th className="text-left font-bold text-slate-400 uppercase tracking-wider pb-3 pr-4">Perf</th>
              <th className="text-left font-bold text-slate-400 uppercase tracking-wider pb-3 pr-4">Access</th>
              <th className="text-left font-bold text-slate-400 uppercase tracking-wider pb-3 pr-4">BP</th>
              <th className="text-left font-bold text-slate-400 uppercase tracking-wider pb-3 pr-4">SEO</th>
              <th className="text-left font-bold text-slate-400 uppercase tracking-wider pb-3 pr-4">LCP</th>
              <th className="text-left font-bold text-slate-400 uppercase tracking-wider pb-3 pr-4">CLS</th>
              <th className="text-left font-bold text-slate-400 uppercase tracking-wider pb-3 pr-4">INP</th>
              <th className="text-left font-bold text-slate-400 uppercase tracking-wider pb-3 pr-4">Diff</th>
              <th className="text-left font-bold text-slate-400 uppercase tracking-wider pb-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {history.slice(0, 20).map((report, idx) => {
              const prev = history[idx + 1];
              const perfDelta = prev != null && report.scores.performance != null && prev.scores.performance != null
                ? report.scores.performance - prev.scores.performance : null;
              return (
                <tr key={report.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                  <td className="py-3 pr-4 text-slate-600 font-semibold whitespace-nowrap">
                    {new Date(report.timestamp).toLocaleDateString()}
                  </td>
                  <td className="py-3 pr-4">
                    <span className={`font-black ${(report.scores.performance ?? 0) >= 90 ? 'text-emerald-600' : (report.scores.performance ?? 0) >= 50 ? 'text-amber-600' : 'text-rose-600'}`}>
                      {report.scores.performance ?? '—'}
                    </span>
                  </td>
                  <td className="py-3 pr-4">
                    <span className={`font-black ${(report.scores.accessibility ?? 0) >= 90 ? 'text-emerald-600' : (report.scores.accessibility ?? 0) >= 50 ? 'text-amber-600' : 'text-rose-600'}`}>
                      {report.scores.accessibility ?? '—'}
                    </span>
                  </td>
                  <td className="py-3 pr-4">
                    <span className={`font-black ${(report.scores.bestPractices ?? 0) >= 90 ? 'text-emerald-600' : (report.scores.bestPractices ?? 0) >= 50 ? 'text-amber-600' : 'text-rose-600'}`}>
                      {report.scores.bestPractices ?? '—'}
                    </span>
                  </td>
                  <td className="py-3 pr-4">
                    <span className={`font-black ${(report.scores.seo ?? 0) >= 90 ? 'text-emerald-600' : (report.scores.seo ?? 0) >= 50 ? 'text-amber-600' : 'text-rose-600'}`}>
                      {report.scores.seo ?? '—'}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-slate-600">{report.displayValues.lcp || formatMs(report.metrics.lcp)}</td>
                  <td className="py-3 pr-4 text-slate-600">{report.displayValues.cls || (report.metrics.cls != null ? report.metrics.cls.toFixed(3) : '—')}</td>
                  <td className="py-3 pr-4 text-slate-600">{report.displayValues.inp || formatMs(report.metrics.inp)}</td>
                  <td className="py-3 pr-4">
                    {perfDelta != null ? (
                      <span className={`font-bold ${perfDelta >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                        {perfDelta >= 0 ? '+' : ''}{perfDelta}
                      </span>
                    ) : <span className="text-slate-300">—</span>}
                  </td>
                  <td className="py-3">
                    <button
                      onClick={() => handleDeleteHistory(report.id)}
                      className="text-[9px] font-bold uppercase tracking-wider text-slate-400 hover:text-rose-500 transition-colors"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    );
  };

  const renderCompare = () => {
    if (!comparison) return null;
    const { run1, run2, diff } = comparison;
    return (
      <div className="mt-6 p-4 bg-white rounded-2xl border border-indigo-100 shadow-sm">
        <h5 className="text-[10px] font-black uppercase tracking-[0.25em] text-indigo-600 mb-4">
          Change from {new Date(run1.timestamp).toLocaleDateString()} → {new Date(run2.timestamp).toLocaleDateString()}
        </h5>
        <div className="space-y-3">
          {Object.entries(diff.scores).map(([key, d]) => (
            <div key={key} className="flex items-center justify-between p-2 bg-slate-50 rounded-lg">
              <span className="text-xs font-semibold text-slate-600 capitalize">{key}</span>
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-slate-400">{d.before ?? '—'}</span>
                <svg className="w-4 h-4 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
                <span className="text-sm font-black text-slate-900">{d.after ?? '—'}</span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                  d.delta != null && d.delta > 0 ? 'bg-emerald-50 text-emerald-600' :
                  d.delta != null && d.delta < 0 ? 'bg-rose-50 text-rose-600' :
                  'bg-slate-50 text-slate-400'
                }`}>
                  {d.delta != null ? (d.delta > 0 ? '+' : '') + d.delta : '—'}
                </span>
              </div>
            </div>
          ))}
          <div className="border-t border-slate-100 pt-3 mt-3">
            <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Metrics Changes</span>
            {Object.entries(diff.metrics).map(([key, d]) => {
              if (d.before == null && d.after == null) return null;
              return (
                <div key={key} className="flex items-center justify-between py-1.5">
                  <span className="text-[10px] font-semibold text-slate-600 uppercase">{key}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-slate-400">{d.before != null ? formatMs(d.before) : '—'}</span>
                    <svg className="w-3 h-3 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                    <span className="text-xs font-bold text-slate-900">{d.after != null ? formatMs(d.after) : '—'}</span>
                    {d.delta != null && (
                      <span className={`text-[9px] font-bold ${d.delta < 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                        {d.delta < 0 ? '↓' : '↑'} {formatMs(Math.abs(d.delta))}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  const renderNoResult = () => (
    <div className="text-center py-16">
      <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-slate-50 border-2 border-dashed border-slate-200 flex items-center justify-center">
        <svg className="w-8 h-8 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      </div>
      <p className="text-sm font-semibold text-slate-400 mb-2">No audit results yet</p>
      <p className="text-[10px] font-medium text-slate-300">Click "Run Performance Test" to audit {auditUrl}</p>
    </div>
  );

  return (
    <div>
      {/* URL Input */}
      <div className="flex items-center gap-3 mb-6">
        <input
          type="url"
          value={auditUrl}
          onChange={(e) => setAuditUrl(e.target.value)}
          placeholder="https://example.com"
          className="flex-1 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50 transition-all"
          disabled={isRunning}
        />
        <button
          onClick={handleRunTest}
          disabled={isRunning}
          className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] shadow-lg transition-all flex items-center gap-2 ${
            isRunning
              ? 'bg-slate-400 text-white cursor-not-allowed'
              : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-200'
          }`}
        >
          {isRunning && (
            <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
          )}
          {isRunning ? 'Running Audit...' : 'Run Performance Test'}
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="mb-6 p-4 bg-rose-50 border border-rose-100 rounded-xl">
          <div className="flex items-start gap-3">
            <svg className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <p className="text-xs font-bold text-rose-700 mb-1">Lighthouse Audit Failed</p>
              <p className="text-[11px] text-rose-600">{error}</p>
              <p className="text-[10px] text-rose-400 mt-2">
                Ensure the validator server is running: <span className="font-mono">npm run validator:start</span>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Live Logs */}
      {renderLogs()}

      {/* Tabs */}
      {hasResult && (
        <div className="flex gap-2 p-1 bg-slate-100 rounded-xl w-fit mb-6">
          {(['report', 'history', 'compare'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all ${
                activeTab === tab ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {tab === 'report' ? 'Report' : tab === 'history' ? 'History' : 'Compare'}
            </button>
          ))}
        </div>
      )}

      {/* Tab Content */}
      {activeTab === 'report' && (
        <>
          {lastResult ? (
            <>
              {/* Score Cards */}
              {renderScoreCards()}

              {/* Lighthouse Version */}
              <div className="text-[9px] font-semibold text-slate-400 mb-4">
                Lighthouse v{lastResult.lighthouseVersion} · {new Date(lastResult.timestamp).toLocaleString()}
              </div>

              {/* Core Web Vitals */}
              {renderCoreWebVitals()}

              {/* Opportunities */}
              {renderOpportunities()}

              {/* Resource Summary */}
              {renderResourceSummary()}

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3 mt-6">
                <button
                  onClick={handleOpenReport}
                  className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-[10px] font-bold uppercase tracking-wider hover:shadow-md transition-all"
                >
                  Open Full Report
                </button>
                <button
                  onClick={handleDownloadJson}
                  className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-[10px] font-bold uppercase tracking-wider hover:shadow-md transition-all"
                >
                  Download JSON
                </button>
                <button
                  onClick={handleDownloadHtml}
                  className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-[10px] font-bold uppercase tracking-wider hover:shadow-md transition-all"
                >
                  Download HTML
                </button>
              </div>
            </>
          ) : renderNoResult()}
        </>
      )}

      {activeTab === 'history' && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h5 className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-500">Audit History</h5>
            <button
              onClick={loadHistory}
              className="text-[9px] font-bold uppercase tracking-wider text-indigo-500 hover:text-indigo-600 transition-colors"
            >
              Refresh
            </button>
          </div>
          {renderHistory()}
        </div>
      )}

      {activeTab === 'compare' && (
        <div>
          <h5 className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-500 mb-4">Compare Audits</h5>
          {history.length < 2 ? (
            <p className="text-xs text-slate-400">Need at least 2 audits to compare.</p>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400 mb-1 block">Baseline</label>
                  <select
                    value={compareRun1}
                    onChange={(e) => setCompareRun1(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 outline-none"
                  >
                    <option value="">Select...</option>
                    {history.slice(1).map((r) => (
                      <option key={r.id} value={r.id}>
                        {new Date(r.timestamp).toLocaleDateString()} (Perf: {r.scores.performance ?? '—'})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400 mb-1 block">Current</label>
                  <select
                    value={compareRun2}
                    onChange={(e) => setCompareRun2(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 outline-none"
                  >
                    <option value="">Select...</option>
                    {history.map((r) => (
                      <option key={r.id} value={r.id}>
                        {new Date(r.timestamp).toLocaleDateString()} (Perf: {r.scores.performance ?? '—'})
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <button
                onClick={handleCompare}
                disabled={!compareRun1 || !compareRun2}
                className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl text-[10px] font-bold uppercase tracking-wider hover:bg-indigo-700 transition-all disabled:bg-slate-300 disabled:cursor-not-allowed"
              >
                Compare
              </button>
              {renderCompare()}
            </>
          )}
        </div>
      )}

      {/* Automation */}
      <div className="mt-8 pt-6 border-t border-slate-100">
        <div className="flex items-center justify-between">
          <div>
            <h5 className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-500">Scheduled Audits</h5>
            <p className="text-[10px] text-slate-400 mt-1">Automatically run Lighthouse on a schedule</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={scheduleEnabled}
              onChange={(e) => setScheduleEnabled(e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-10 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:bg-indigo-600 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all" />
          </label>
        </div>
        {scheduleEnabled && (
          <div className="mt-4 flex items-center gap-4">
            {(['daily', 'weekly', 'monthly'] as const).map((freq) => (
              <button
                key={freq}
                onClick={() => setScheduleFrequency(freq)}
                className={`px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all ${
                  scheduleFrequency === freq
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-white text-slate-500 border border-slate-200 hover:border-indigo-200'
                }`}
              >
                {freq}
              </button>
            ))}
            {lastScheduledRun && (
              <span className="text-[9px] text-slate-400 ml-auto">
                Last: {new Date(lastScheduledRun).toLocaleDateString()}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

function generateStandaloneHtml(result: LighthouseAuditResult): string {
  const scores = result.scores;
  const metrics = result.metrics;

  const scoreBar = (label: string, score: number | null) => {
    const val = score ?? 0;
    const color = val >= 90 ? '#10b981' : val >= 50 ? '#f59e0b' : '#ef4444';
    return `<div style="margin-bottom:12px">
      <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:600;margin-bottom:4px">
        <span>${label}</span><span>${val}</span>
      </div>
      <div style="height:8px;background:#e5e7eb;border-radius:4px;overflow:hidden">
        <div style="height:100%;width:${val}%;background:${color};border-radius:4px;transition:width 0.5s"></div>
      </div>
    </div>`;
  };

  const opps = result.opportunities.slice(0, 10).map(o =>
    `<li style="padding:8px 12px;background:#f9fafb;border-radius:8px;font-size:12px;color:#374151;margin-bottom:4px;display:flex;justify-content:space-between">
      <span>${o.title}</span>
      ${o.potentialSavings ? `<span style="color:#6366f1;font-weight:600">Save ${o.potentialSavings}</span>` : ''}
    </li>`
  ).join('');

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>Lighthouse Report - ${result.url}</title>
<style>
  body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #f8fafc; margin: 0; padding: 32px; color: #0f172a; }
  .container { max-width: 800px; margin: 0 auto; }
  h1 { font-size: 20px; font-weight: 800; margin: 0 0 4px; }
  .subtitle { font-size: 12px; color: #94a3b8; margin-bottom: 24px; }
  .grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 32px; }
  .card { background: white; border-radius: 12px; padding: 20px; text-align: center; box-shadow: 0 1px 3px rgba(0,0,0,0.06); border: 1px solid #e2e8f0; }
  .card-score { font-size: 36px; font-weight: 800; }
  .card-label { font-size: 10px; text-transform: uppercase; letter-spacing: 0.15em; color: #94a3b8; margin-top: 4px; }
  .section-title { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.2em; color: #94a3b8; margin: 24px 0 12px; }
  .metrics { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 24px; }
  .metric { background: white; border-radius: 8px; padding: 12px; border: 1px solid #e2e8f0; }
  .metric-label { font-size: 9px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: #94a3b8; }
  .metric-value { font-size: 18px; font-weight: 800; color: #0f172a; margin: 4px 0 2px; }
  .metric-rating { font-size: 10px; font-weight: 600; }
  ul { list-style: none; padding: 0; margin: 0; }
  .resources { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }
  .resource { background: white; border-radius: 8px; padding: 12px; border: 1px solid #e2e8f0; }
  .green { color: #10b981; } .amber { color: #f59e0b; } .red { color: #ef4444; } .slate { color: #94a3b8; }
</style></head>
<body><div class="container">
  <h1>Lighthouse Report</h1>
  <div class="subtitle">${result.url} · ${new Date(result.timestamp).toLocaleString()} · Lighthouse v${result.lighthouseVersion}</div>

  <div class="grid">
    <div class="card"><div class="card-score ${(scores.performance ?? 0) >= 90 ? 'green' : (scores.performance ?? 0) >= 50 ? 'amber' : 'red'}">${scores.performance ?? '—'}</div><div class="card-label">Performance</div></div>
    <div class="card"><div class="card-score ${(scores.accessibility ?? 0) >= 90 ? 'green' : (scores.accessibility ?? 0) >= 50 ? 'amber' : 'red'}">${scores.accessibility ?? '—'}</div><div class="card-label">Accessibility</div></div>
    <div class="card"><div class="card-score ${(scores.bestPractices ?? 0) >= 90 ? 'green' : (scores.bestPractices ?? 0) >= 50 ? 'amber' : 'red'}">${scores.bestPractices ?? '—'}</div><div class="card-label">Best Practices</div></div>
    <div class="card"><div class="card-score ${(scores.seo ?? 0) >= 90 ? 'green' : (scores.seo ?? 0) >= 50 ? 'amber' : 'red'}">${scores.seo ?? '—'}</div><div class="card-label">SEO</div></div>
  </div>

  <div class="section-title">Core Web Vitals</div>
  <div class="metrics">
    ${[
      { label: 'LCP', value: metrics.lcp, display: result.displayValues.lcp },
      { label: 'FCP', value: metrics.fcp, display: result.displayValues.fcp },
      { label: 'CLS', value: metrics.cls, display: result.displayValues.cls },
      { label: 'INP', value: metrics.inp, display: result.displayValues.inp },
      { label: 'TBT', value: metrics.tbt, display: result.displayValues.tbt },
      { label: 'Speed Index', value: metrics.speedIndex, display: result.displayValues.speedIndex },
      { label: 'TTI', value: metrics.tti, display: result.displayValues.tti },
    ].map(m => {
      const val = m.value != null
        ? (m.label === 'CLS' ? m.value.toFixed(3) : m.value < 1000 ? Math.round(m.value) + ' ms' : (m.value / 1000).toFixed(1) + ' s')
        : '—';
      return `<div class="metric"><div class="metric-label">${m.label}</div><div class="metric-value">${m.display || val}</div></div>`;
    }).join('')}
  </div>

  <div class="section-title">Performance Opportunities</div>
  <ul>${opps || '<li style="color:#94a3b8;font-size:12px">No significant opportunities found</li>'}</ul>

  <div class="section-title">Resource Summary</div>
  <div class="resources">
    <div class="resource"><div class="metric-label">Total Size</div><div class="metric-value" style="font-size:14px">${formatBytes(result.resourceSummary.totalTransferSize)}</div></div>
    <div class="resource"><div class="metric-label">Total Requests</div><div class="metric-value" style="font-size:14px">${result.resourceSummary.totalRequestCount}</div></div>
    <div class="resource"><div class="metric-label">Images</div><div class="metric-value" style="font-size:14px">${formatBytes(result.resourceSummary.imageTransferSize)}</div></div>
    <div class="resource"><div class="metric-label">JavaScript</div><div class="metric-value" style="font-size:14px">${formatBytes(result.resourceSummary.scriptTransferSize)}</div></div>
  </div>

  <div style="margin-top:32px;padding-top:16px;border-top:1px solid #e2e8f0;font-size:10px;color:#94a3b8">
    Generated by Ashray Group Lighthouse Engine
  </div>
</div></body></html>`;
}

export default LighthousePanel;
