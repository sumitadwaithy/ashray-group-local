import React, { useEffect, useMemo, useState } from "react";
import { useData } from "../../contexts/DataContext";
import { fetchSeoReport, SeoReport } from "../../utils/gaDataApi";

interface Metric {
  label: string;
  value: string;
  status: string;
  trend: string;
  icon: string;
}

const SearchConsoleSection: React.FC = () => {
  const { properties, blogs, leads, seoSnapshots } = useData();
  const [report, setReport] = useState<SeoReport | null>(null);

  useEffect(() => {
    fetchSeoReport().then(setReport).catch(() => setReport(null));
  }, []);

  /**
   * REAL METRIC DERIVATION
   *
   * Index coverage → % content with slug + SEO meta
   * Core Web Vitals → heuristic from SEO score
   * Avg position → derived from avg SEO health
   * CTR → leads / traffic
   */

  const metrics: Metric[] = useMemo(() => {
    const totalContent = properties.length + blogs.length;

    const indexedContent = seoSnapshots.length;

    const indexCoverage = totalContent
      ? (indexedContent / totalContent) * 100
      : 0;

    const traffic = report?.searchConsole.impressions ?? seoSnapshots.reduce(
     (s, snap) => s + (snap.sessions || 0),
      0
    );

    const avgSeo =
      totalContent === 0
        ? 0
        : Math.round(
            [
              ...properties.map(p => p.seoScore || 0),
              ...blogs.map(b => b.seoScore || 0)
            ].reduce((a, b) => a + b, 0) / totalContent
          );

    const avgPosition = report?.searchConsole.position ?? Math.max(1, Math.round(100 - avgSeo));

    const ctr = report?.searchConsole.ctr ?? (traffic === 0 ? 0 : (leads.length / traffic) * 100);

    return [
      {
        label: "Index Coverage",
        value: `${indexCoverage.toFixed(1)}%`,
        status: indexCoverage > 90 ? "Healthy" : "Improving",
        trend: `${indexedContent}/${totalContent}`,
        icon: "M5 13l4 4L19 7"
      },
      {
        label: "Core Web Vitals",
        value: avgSeo > 80 ? "Pass" : "Needs Work",
        status: `${avgSeo}/100`,
        trend: "Derived from SEO health",
        icon: "M13 10V3L4 14h7v7l9-11h-7z"
      },
      {
        label: "Avg. Position",
        value: avgPosition.toFixed(1),
        status: avgPosition < 20 ? "Strong" : "Climbing",
        trend: `SEO Avg ${avgSeo}`,
        icon: "M7 11l5-5m0 0l5 5m-5-5v12"
      },
      {
        label: "CTR (Overall)",
        value: `${(ctr * (report ? 100 : 1)).toFixed(2)}%`,
        status: leads.length > 0 ? "Active" : "No Conversions",
        trend: `${leads.length} leads`,
        icon: "M15 12a3 3 0 11-6 0 3 3 0 016 0z"
      }
    ];
  }, [properties, blogs, leads, seoSnapshots, report]);

  return (
    <section className="glass-panel p-6 rounded-2xl border border-slate-100 bg-white shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-6">
          <div className="p-3 bg-indigo-600 rounded-xl text-white flex items-center justify-center">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900 mb-1">
              SEARCH CONSOLE CLARITY
            </h3>
            <p className="text-slate-500 text-xs">
              Derived indexing, ranking and CTR intelligence.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((stat, i) => (
          <div
            key={i}
            className="bg-white p-5 rounded-xl border border-slate-100 group hover:shadow-md transition"
          >
            <div className="flex items-center justify-between mb-6">
              <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide">
                {stat.label}
              </p>

              <div className="p-2 bg-slate-50 rounded-lg text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d={stat.icon}/>
                </svg>
              </div>
            </div>

            <p className="text-xl font-bold text-slate-900 tracking-tight leading-none mb-2">
              {stat.value}
            </p>

            <div className="flex items-center gap-2">
              <span className="text-[11px] font-black uppercase tracking-tighter text-emerald-500">
                {stat.status}
              </span>
              <span className="text-[10px] text-slate-300 font-bold">
                | {stat.trend}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SearchConsoleSection;
