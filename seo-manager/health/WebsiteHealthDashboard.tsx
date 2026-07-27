import React, { useMemo, useState } from 'react';
import { WebsiteHealthReport, HealthFinding, HealthFindingCategory, HealthScore } from '../../types';

interface Props {
  report: WebsiteHealthReport | null;
  loading: boolean;
  error: string | null;
  onRefresh: () => void;
  onExportReport?: (format: 'json' | 'csv' | 'html') => void;
  onSelectPage?: (url: string) => void;
}

const CATEGORY_LABELS: Record<HealthFindingCategory, string> = {
  seo: 'SEO',
  performance: 'Performance',
  accessibility: 'Accessibility',
  indexability: 'Indexability',
  metadata: 'Metadata',
  structured_data: 'Structured Data',
  broken_links: 'Broken Links',
  images: 'Images',
  internal_linking: 'Internal Linking',
  security: 'Security',
} as Record<HealthFindingCategory, string>;

const CATEGORY_ICONS: Record<HealthFindingCategory, string> = {
  seo: 'M13 10V3L4 14h7v7l9-11h-7z',
  performance: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
  accessibility: 'M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z',
  indexability: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
  metadata: 'M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z',
  structured_data: 'M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4',
  broken_links: 'M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1',
  images: 'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z',
  internal_linking: 'M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1',
  security: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z',
} as Record<HealthFindingCategory, string>;

const SEVERITY_STYLES: Record<string, string> = {
  critical: 'bg-rose-50 text-rose-700 border-rose-200',
  high: 'bg-orange-50 text-orange-700 border-orange-200',
  medium: 'bg-amber-50 text-amber-700 border-amber-200',
  low: 'bg-slate-50 text-slate-600 border-slate-200',
};

function getScoreColor(score: number): string {
  if (score >= 80) return 'text-emerald-600';
  if (score >= 50) return 'text-amber-600';
  return 'text-rose-600';
}

function getScoreBarColor(score: number): string {
  if (score >= 80) return 'bg-emerald-500';
  if (score >= 50) return 'bg-amber-500';
  return 'bg-rose-500';
}

function getScoreLabel(label: string): { text: string; color: string } {
  switch (label) {
    case 'good': return { text: 'Good', color: 'bg-emerald-100 text-emerald-700' };
    case 'needs_improvement': return { text: 'Needs Improvement', color: 'bg-amber-100 text-amber-700' };
    case 'poor': return { text: 'Poor', color: 'bg-rose-100 text-rose-700' };
    default: return { text: 'Unknown', color: 'bg-slate-100 text-slate-600' };
  }
}

const DashboardSkeleton: React.FC = () => (
  <div className="animate-pulse space-y-6 p-6">
    <div className="h-8 bg-slate-200 rounded w-1/3" />
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {Array.from({ length: 9 }).map((_, i) => (
        <div key={i} className="h-32 bg-slate-100 rounded-2xl" />
      ))}
    </div>
    <div className="h-64 bg-slate-100 rounded-2xl" />
  </div>
);

const HealthCard: React.FC<{
  category: HealthFindingCategory;
  score: number;
  findingCount: number;
  findings: HealthFinding[];
  onSelectPage?: (url: string) => void;
}> = ({ category, score, findingCount, findings, onSelectPage }) => {
  const label = CATEGORY_LABELS[category] || category;
  const icon = CATEGORY_ICONS[category] || 'M13 10V3L4 14h7v7l9-11h-7z';

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-50 rounded-lg">
            <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d={icon} />
            </svg>
          </div>
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">{label}</span>
        </div>
        <span className={`text-xs font-black ${getScoreColor(score)}`}>{score}%</span>
      </div>

      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden mb-4">
        <div className={`h-full transition-all ${getScoreBarColor(score)}`} style={{ width: `${score}%` }} />
      </div>

      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-slate-400">{findingCount} finding{findingCount !== 1 ? 's' : ''}</span>
        <span className={`px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider border ${getScoreLabel(
          score >= 80 ? 'good' : score >= 50 ? 'needs_improvement' : 'poor'
        ).color}`}>
          {getScoreLabel(score >= 80 ? 'good' : score >= 50 ? 'needs_improvement' : 'poor').text}
        </span>
      </div>

      {findings.length > 0 && (
        <div className="mt-4 pt-3 border-t border-slate-100">
          <div className="space-y-2">
            {findings.slice(0, 3).map(f => (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  if (f.affectedPages[0] && onSelectPage) {
                    onSelectPage(f.affectedPages[0]);
                  }
                }}
                className="w-full text-left text-[11px] font-medium text-slate-600 hover:text-indigo-600 truncate cursor-pointer"
              >
                • {f.title}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const FindingsTable: React.FC<{ findings: HealthFinding[]; onSelectPage?: (url: string) => void }> = ({ findings, onSelectPage }) => {
  if (findings.length === 0) {
    return (
      <div className="text-center py-16 bg-white rounded-2xl border border-slate-100">
        <svg className="w-16 h-16 mx-auto text-emerald-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p className="text-sm font-semibold text-slate-700">No issues found. Your website is healthy!</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto bg-white rounded-2xl border border-slate-100 shadow-sm">
      <table className="w-full text-left">
        <thead className="bg-slate-50 border-b border-slate-100">
          <tr>
            <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Finding</th>
            <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Category</th>
            <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Severity</th>
            <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Affected Pages</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 bg-white">
          {findings.map(f => (
            <tr key={f.id} className="hover:bg-slate-50/50 transition-all">
              <td className="px-6 py-4">
                <div className="flex flex-col">
                  <span className="font-semibold text-slate-900 text-sm">{f.title}</span>
                  <span className="text-[11px] text-slate-500 mt-0.5 max-w-md truncate">{f.description}</span>
                  {f.recommendation && (
                    <span className="text-[10px] text-indigo-600 font-medium mt-1">Fix: {f.recommendation}</span>
                  )}
                </div>
              </td>
              <td className="px-6 py-4">
                <span className="px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider bg-indigo-50 text-indigo-600 border border-indigo-100">
                  {CATEGORY_LABELS[f.category] || f.category}
                </span>
              </td>
              <td className="px-6 py-4">
                <span className={`px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider border ${SEVERITY_STYLES[f.severity]}`}>
                  {f.severity}
                </span>
              </td>
              <td className="px-6 py-4">
                <div className="flex flex-col gap-1">
                  {f.affectedPages.slice(0, 3).map(url => (
                    <button
                      key={url}
                      type="button"
                      onClick={() => onSelectPage?.(url)}
                      className="text-[11px] font-mono text-indigo-600 hover:underline truncate max-w-[220px] text-left cursor-pointer"
                    >
                      {url}
                    </button>
                  ))}
                  {f.affectedPages.length > 3 && (
                    <span className="text-[10px] font-bold text-slate-400">+{f.affectedPages.length - 3} more</span>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const WebsiteHealthDashboard: React.FC<Props> = ({ report, loading, error, onRefresh, onExportReport, onSelectPage }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'findings'>('overview');

  const sortedCategories = useMemo(() => {
    if (!report) return [];
    const cats: { category: HealthFindingCategory; score: HealthScore }[] = [];
    for (const [cat, score] of Object.entries(report.categories)) {
      cats.push({ category: cat as HealthFindingCategory, score: score! });
    }
    return cats.sort((a, b) => a.score.score - b.score.score);
  }, [report]);

  if (loading) return <DashboardSkeleton />;

  if (error) {
    return (
      <div className="p-6">
        <div className="bg-rose-50 border border-rose-200 rounded-2xl p-8 text-center">
          <p className="text-sm font-semibold text-rose-700 mb-2">Failed to analyze website health</p>
          <p className="text-xs text-rose-500 mb-4">{error}</p>
          <button
            type="button"
            onClick={onRefresh}
            className="px-6 py-2.5 bg-rose-600 text-white rounded-xl text-xs font-bold hover:bg-rose-700 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!report) {
    return (
      <div className="p-6">
        <div className="text-center py-16 bg-white rounded-2xl border border-slate-100 shadow-sm">
          <svg className="w-16 h-16 mx-auto text-slate-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          <p className="text-sm font-semibold text-slate-700 mb-1">No health data available</p>
          <p className="text-xs text-slate-400 mb-4">Run an SEO health check to analyze overall site performance and metadata.</p>
          <button
            type="button"
            onClick={onRefresh}
            className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-xs font-bold hover:bg-indigo-700 transition-colors"
          >
            Run Health Check
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold text-slate-900 mb-1">Website Health Dashboard</h3>
            <p className="text-xs text-slate-500">
              {report.totalPages} pages analyzed | {report.findings.length} findings detected
            </p>
          </div>

          <div className="flex items-center gap-4 flex-wrap">
            {onExportReport && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onExportReport('json')}
                  className="h-9 px-3.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-[10px] font-bold uppercase tracking-wider hover:bg-slate-50 transition-all cursor-pointer"
                >
                  JSON
                </button>
                <button
                  type="button"
                  onClick={() => onExportReport('csv')}
                  className="h-9 px-3.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-[10px] font-bold uppercase tracking-wider hover:bg-slate-50 transition-all cursor-pointer"
                >
                  CSV
                </button>
                <button
                  type="button"
                  onClick={() => onExportReport('html')}
                  className="h-9 px-3.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-[10px] font-bold uppercase tracking-wider hover:bg-slate-50 transition-all cursor-pointer"
                >
                  PDF-Ready HTML
                </button>
              </div>
            )}

            <div className="text-center px-4 border-l border-slate-100">
              <div className={`text-3xl font-black ${getScoreColor(report.overall.score)}`}>
                {report.overall.score}%
              </div>
              <span className={`inline-block mt-0.5 px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider border ${getScoreLabel(report.overall.label).color}`}>
                {getScoreLabel(report.overall.label).text}
              </span>
            </div>

            <button
              type="button"
              onClick={onRefresh}
              className="h-10 px-5 bg-indigo-600 text-white rounded-xl text-[10px] font-bold uppercase tracking-[0.15em] hover:bg-indigo-700 transition-all flex items-center gap-2 cursor-pointer shadow-sm"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Refresh
            </button>
          </div>
        </div>
      </div>

      <div className="flex gap-2 p-1 bg-slate-100 rounded-xl w-fit">
        <button
          type="button"
          onClick={() => setActiveTab('overview')}
          className={`px-6 py-2 rounded-lg text-[11px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
            activeTab === 'overview' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          Overview
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('findings')}
          className={`px-6 py-2 rounded-lg text-[11px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
            activeTab === 'findings' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          All Findings ({report.findings.length})
        </button>
      </div>

      {activeTab === 'overview' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {sortedCategories.map(({ category, score }) => (
            <HealthCard
              key={category}
              category={category}
              score={score.score}
              findingCount={score.findingCount}
              findings={report.findings.filter(f => f.category === category)}
              onSelectPage={onSelectPage}
            />
          ))}
        </div>
      ) : (
        <FindingsTable findings={report.findings} onSelectPage={onSelectPage} />
      )}
    </div>
  );
};

export default WebsiteHealthDashboard;
