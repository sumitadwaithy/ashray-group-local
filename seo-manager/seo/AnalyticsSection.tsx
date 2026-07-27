import React, { useEffect, useState } from "react";
import { useData } from "../../contexts/DataContext";
import { useSeoPipeline } from "../hooks/useSeoPipeline";
import { fetchSeoReport, SeoReport } from "../../api/seoApi";

interface Stat {
  label: string;
  value: string;
  hint: string;
}

const AnalyticsSection: React.FC = () => {
  const { properties, blogs, leads, seoSnapshots } = useData();
  const { runFullSync, running } = useSeoPipeline();
  const [report, setReport] = useState<SeoReport | null>(null);
  const [gaError, setGaError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setGaError(null);
    fetchSeoReport()
      .then(r => { setReport(r); setLoading(false); })
      .catch(err => {
        console.error("GA API error:", err);
        setGaError(err.message);
        setReport(null);
        setLoading(false);
      });
  }, []);

  const sessions = report?.ga.sessions ?? 0;
  const users = report?.ga.users ?? 0;
  const contentViews = report?.ga.pageviews ?? 0;
  const totalLeads = leads.length;

  const conversionRate = sessions ? ((totalLeads / sessions) * 100).toFixed(1) : "0";

  const stats: Stat[] = [
    {
      label: "Total Sessions",
      value: loading ? "--" : sessions.toLocaleString(),
      hint: report ? "from Google Analytics" : gaError ? "Google API unavailable" : "No data"
    },
    {
      label: "Users",
      value: loading ? "--" : users.toLocaleString(),
      hint: report ? "from Google Analytics" : gaError ? "Google API unavailable" : "No data"
    },
    {
      label: "Content Views",
      value: loading ? "--" : contentViews.toLocaleString(),
      hint: report ? "from Google Analytics" : gaError ? "Google API unavailable" : "No data"
    },
    {
      label: "Lead Conversions",
      value: totalLeads.toLocaleString(),
      hint: "real captured leads"
    },
    {
      label: "Conversion Rate",
      value: `${conversionRate}%`,
      hint: "sessions → leads"
    }
  ];

  return (
    <section className="glass-panel p-6 rounded-2xl border border-slate-100 bg-white shadow-sm">
      {/* HEADER — same pattern as other sections */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-6">
          <div className="p-3 bg-indigo-600 rounded-xl text-white flex items-center justify-center">
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 17v-6M13 17V7M17 17V4M4 17h16" />
            </svg>
          </div>

          <div>
            <h3 className="text-xl font-bold text-slate-900 mb-1">
              Google Analytics Engine
            </h3>
            <p className="text-slate-500 text-xs">
              Real behavioral analytics derived from platform activity.
            </p>
          </div>
        </div>

        <span className="px-4 py-1.5 rounded-lg text-[10px] font-semibold uppercase tracking-wide text-indigo-600 bg-indigo-50 border border-indigo-100">
            {running ? "Syncing…" : "Live Data"}
        </span>
      </div>

      {/* STATS — identical style to Search Console cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {stats.map((s, i) => (
          <div
            key={i}
            className="bg-white p-5 rounded-xl border border-slate-100 group hover:shadow-md transition"
          >
            <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide mb-6">
              {s.label}
            </p>

            <p className="text-2xl font-bold text-slate-900 tracking-tight leading-none mb-2">
              {s.value}
            </p>

            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-tighter">
              {s.hint}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AnalyticsSection;
