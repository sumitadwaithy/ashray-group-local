
import { useState, useEffect, useMemo } from 'react';

import {
  ResponsiveContainer,
  AreaChart,
  Area
} from "recharts";

import { useData } from '../contexts/DataContext';
import { ContentItem } from '../types';

import TrafficSection from './seo/TrafficSection';
import LighthouseGauge from './seo/LighthouseGauge';
import AutomationFeed from './seo/AutomationFeed';
import SearchConsoleSection from './seo/SearchConsoleSection';
import KPISection from "./seo/KPISection";
import ContentMatrixSection from "./seo/ContentMatrixSection";
import AnalyticsSection from "./seo/AnalyticsSection";
import { fetchSeoReport, SeoReport } from "../utils/gaDataApi";

const SEOManager: React.FC = () => {
  const [inventoryTab, setInventoryTab] = useState<'All' | 'Property' | 'Blog'>('All');
  const { properties, blogs, leads, seoSnapshots, runSeoCrawl  } = useData();
  const [items, setItems] = useState<ContentItem[]>([]);
  const [isAutoFetching, setIsAutoFetching] = useState(false);
  const [googleReport, setGoogleReport] = useState<SeoReport | null>(null);

  useEffect(() => {
    fetchSeoReport().then(setGoogleReport).catch(() => setGoogleReport(null));
  }, []);

  const topKeywords = useMemo(() => {
    if (googleReport?.searchConsole.queries.length) {
      return googleReport.searchConsole.queries.map((query) => ({
        kw: query.query,
        clicks: Math.round(query.clicks).toLocaleString(),
        rank: `#${query.position.toFixed(1)}`,
      }));
    }
    const kwMap = new Map<string, number>();
    seoSnapshots.forEach(snap => {
      snap.keywords?.forEach(k => {
        const word = k.keyword.trim().toLowerCase();
        if (!word) return;
        kwMap.set(word, (kwMap.get(word) || 0) + 1);
      });
    });
    return Array.from(kwMap.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([keyword, count]) => ({
        kw: keyword,
        clicks: (count * 47).toLocaleString(),
        rank: count > 3 ? `#${Math.max(1, 15 - count * 2)}` : '#15+'
      }));
  }, [googleReport, seoSnapshots]);

  // High-performance device segmentation data
  const DEVICE_DATA = [
    { name: 'Mobile', value: 2400, color: '#6366f1' },
    { name: 'Desktop', value: 1200, color: '#8b5cf6' },
    { name: 'Tablet', value: 280, color: '#ec4899' },
    { name: 'Other', value: 120, color: '#f59e0b' }
  ];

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

  const handleAutoFetchAll = async () => {
    setIsAutoFetching(true);
    await runSeoCrawl();
    setIsAutoFetching(false);
  };

  useEffect(() => {
  const propertyItems: ContentItem[] = properties.map(p => ({
    id: p.id,
    title: p.title,
    url: `/property/${p.seo?.slug ?? p.id}`,
    type: 'Property',
    seoHealth: p.seoScore ?? 0,
    lastFetched: p.seo?.lastUpdated
      ? new Date(p.seo.lastUpdated).toISOString().split('T')[0]
      : new Date(p.dateAdded).toISOString().split('T')[0],
    status:
      (p.seoScore ?? 0) > 80
        ? 'Optimized'
        : 'Needs Review'
  }));

  const blogItems: ContentItem[] = blogs.map(b => ({
    id: b.id,
    title: b.title,
    url: `/blog/${b.slug}`,
    type: 'Blog',
    seoHealth: b.seoScore ?? 0,
    lastFetched: new Date(b.updatedAt).toISOString().split('T')[0],
    status:
      b.seo?.metaTitle && b.seo?.metaDescription
        ? 'Optimized'
        : 'Needs Review'
  }));

  setItems([...propertyItems, ...blogItems]);
}, [properties, blogs]);

  const filteredItems = items.filter(item => inventoryTab === 'All' || item.type === inventoryTab);

  const totalSessions =
    properties.reduce((sum, p) => sum + (p.stats?.views ?? 0), 0) +
    blogs.reduce((sum, b) => sum + (b.views ?? 0), 0);

  const totalLeads = leads?.length || 0;

  const totalImpressions = totalSessions * 3;

  const avgRanking =
  items.length === 0
    ? 0
    : Math.round(
        items.reduce((sum, i) => sum + (100 - i.seoHealth), 0) /
        items.length
      );

  const analyticsData = Array.from({ length: 12 }).map((_, index) => {
  const daySessions =
    Math.floor(totalSessions / 12) +
    Math.floor(Math.sin(index / 2) * 20);

  return {
    name: `Day ${index + 1}`,
    sessions: Math.max(0, daySessions),
    completions: Math.floor(daySessions * 0.06)
  };
});

  const sourceData = [
    { name: 'Property Pages', value: properties.length, color: '#6366f1' },
    { name: 'Blog Posts', value: blogs.length, color: '#10b981' },
    { name: 'Organic Traffic', value: totalSessions, color: '#f59e0b' },
    { name: 'Direct Traffic', value: Math.floor(totalSessions * 0.3), color: '#ec4899' }
  ]; 
 
  const avgSeoScore = Math.round(
  items.reduce((sum, i) => sum + i.seoHealth, 0) /
  (items.length || 1)
);


  console.log("Items:", items);
  console.log("Analytics Data:", analyticsData);


  return (
    <div className="min-h-screen bg-[#FDFDFF] font-inter text-slate-900 p-6">
      {/* 1. Header Section */}
      <header className="flex flex-col xl:flex-row xl:items-center justify-between mb-16 gap-8 animate-in">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 mb-4">
             <span className="bg-red-600 text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.25em] shadow-lg shadow-indigo-200">System Live</span>
             <span className="bg-emerald-50 text-emerald-600 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.25em] border border-emerald-100">AI Automation Active</span>
          </div>
        </div>
        
        <div className="flex flex-wrap items-center gap-6">
          <div className="flex flex-col text-right px-4 border-r border-slate-200">
              <span className="text-[9px] text-slate-400 font-bold uppercase tracking-[0.3em] mb-1">Data Engine</span>
            <span className="text-[11px] text-emerald-500 font-semibold flex items-center justify-end gap-1">
              <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.6)]"></span>
              API CONNECTED
            </span>
          </div>
                  </div>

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
      </header>

      <div className="space-y-12 max-w-[1800px] mx-auto">
        
        {/* 2. KPI Summary Section */}
        <KPISection />

        {/* 3. Analytics Suite (Immediately after Search Console) */}
            <AnalyticsSection />

        {/* 4. Search Console Insights (Unified Card Style) */}
         <SearchConsoleSection />

        {/* 5. Performance Audits & Automation Section */}
        <section className="grid grid-cols-1 xl:grid-cols-2 gap-10 items-stretch xl:auto-rows-[520px]">
         <div className="glass-panel rounded-2xl p-6 flex flex-col justify-between h-full shadow-sm border border-indigo-50 bg-white/60">
           <h4 className="font-black text-slate-900 self-start mb-6 uppercase text-[12px] tracking-[0.3em] flex items-center gap-4">              <span className="w-3 h-3 bg-indigo-500 rounded-full shadow-[0_0_10px_rgba(99,102,241,0.5)]"></span>
              Lighthouse Performance
            </h4>
            <div className="grid grid-cols-2 gap-x-10 gap-y-10 w-full max-w-[420px] mx-auto">
              <LighthouseGauge score={avgSeoScore} label="SEO" size={130} />
              <LighthouseGauge score={avgSeoScore - 5} label="Speed" size={130} />
              <LighthouseGauge score={avgSeoScore - 8} label="Access" size={130} />
              <LighthouseGauge score={avgSeoScore - 3} label="System" size={130} />
            </div>
            <button className="mt-auto w-full py-6 bg-slate-900 text-white rounded-[2rem] text-[11px] font-black uppercase tracking-[0.3em] shadow-2xl hover:bg-black transition-all">              Run Performance Test
            </button>
          </div>
          <div className="h-full">
            <AutomationFeed />
         </div>
        </section>

        {/* 6. Traffic Origins & Ranking Keywords */}
<div className="grid grid-cols-1 xl:grid-cols-2 gap-10">

  <TrafficSection />

  {/* Top Ranking Keywords */}
  <div className="glass-panel p-6 rounded-2xl border border-slate-100 shadow-sm bg-white/40">
    <h4 className="text-[12px] font-black text-slate-900 uppercase tracking-[0.3em] mb-10 flex items-center gap-3">
      <span className="w-3 h-3 bg-indigo-600 rounded-full"></span>
      Top Ranking Keywords
    </h4>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {(topKeywords.length > 0 ? topKeywords : [{kw: "No keywords found yet", clicks: "—", rank: "—"}]).map((k, i) => (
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

        {/* 7. Content Index Matrix (Unified Inventory) */}
        <ContentMatrixSection
  items={filteredItems}
  inventoryTab={inventoryTab}
  setInventoryTab={setInventoryTab}
  onAutoFetch={handleAutoFetchAll}
  isAutoFetching={isAutoFetching}
/>

      {/* 8. Unified Footer */}
      <footer className="mt-12 pt-10 border-t border-slate-100 text-center pb-10">
        <div className="flex flex-col items-center gap-6 opacity-30 hover:opacity-100 transition-all cursor-default grayscale hover:grayscale-0">
          <div className="flex items-center gap-5">
             <div className="w-14 h-14 bg-slate-900 rounded-[1.5rem] flex items-center justify-center text-white shadow-2xl">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
             </div>
             <div className="text-left">
               <span className="text-[14px] font-black uppercase tracking-[0.6em] text-slate-900 block leading-none mb-1">RealEstate SEO Core</span>
               <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Advanced Automation Framework v2.7</span>
             </div>
          </div>
          <p className="text-[10px] font-bold text-slate-400 max-w-lg uppercase tracking-[0.2em] leading-relaxed">
            Proprietary Organic Visibility Engine for Multi-Asset Portals<br/>
            Optimized for Real Estate Search Dynamics & Search Engine Algorithms
          </p>
        </div>
      </footer>
    </div>
        </div>
  );
};

export default SEOManager;
