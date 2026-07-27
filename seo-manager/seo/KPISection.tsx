import React, { useEffect, useState } from "react";
import { useData } from "../../contexts/DataContext";
import { fetchSeoReport, SeoReport } from "../../api/seoApi";

interface KPIItem {
  label: string;
  value: string;
  sub: string;
  status?: string;
  progress?: number;
  showChart?: boolean;
}

const KPISection: React.FC = () => {
  const { leads, seoSnapshots } = useData();
  const [report, setReport] = useState<SeoReport | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSeoReport()
      .then(r => { setReport(r); setLoading(false); })
      .catch(() => { setReport(null); setLoading(false); });
  }, []);

  const totalSessions = report?.ga.sessions ?? seoSnapshots.reduce((s, snap) => s + (snap.sessions || 0), 0);
  const totalLeads = leads?.length || 0;

  const totalImpressions = report?.searchConsole.impressions ?? seoSnapshots.reduce((s, snap) => s + (snap.impressions || 0), 0);

  const kpis: KPIItem[] = [
    {
      label: "Avg. Position",
      value: loading
        ? "--"
        : report?.searchConsole.position != null
          ? `#${report.searchConsole.position.toFixed(1)}`
          : "No ranking data",
      sub: report?.searchConsole.position != null ? "from Google Search Console" : "",
      showChart: true
    },
    {
      label: "GA4 Monthly Sessions",
      value: loading ? "--" : totalSessions.toLocaleString(),
      sub: "From All Assets",
      status: "Live"
    },
    {
      label: "Property Leads",
      value: totalLeads.toLocaleString(),
      sub: "Conversion Goal",
      progress:
      totalSessions
        ? Math.min(100, Math.round((totalLeads / totalSessions) * 100))
        : 0
        },
    {
      label: "Total Visibility",
      value: loading ? "--" : totalImpressions.toLocaleString(),
      sub: "Estimated Impressions (30d)"
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {kpis.map((stat, i) => (
        <div
          key={i}
          className="glass-panel rounded-2xl p-6 shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow"
        >
          <p className="text-slate-400 text-[10px] font-semibold uppercase tracking-wide mb-1">
            {stat.label}
          </p>

          <h3 className="text-3xl xl:text-4xl font-black text-slate-900 tracking-tighter mb-2">
            {stat.value}
          </h3>

          {stat.showChart && (
            <div className="h-12 mt-1 rounded-lg bg-slate-50 border border-dashed border-slate-200 flex items-center justify-center">
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                No historical data yet
              </span>
            </div>
          )}

          {stat.progress !== undefined && (
            <div className="w-full bg-slate-100 h-2 rounded-full mt-4 overflow-hidden">
              <div
                className="bg-indigo-600 h-full rounded-full transition-all"
                style={{ width: `${stat.progress}%` }}
              />
            </div>
          )}

          {stat.sub && stat.progress === undefined && !stat.showChart && (
            <p
              className={`text-[11px] font-bold mt-4 uppercase tracking-tighter flex items-center gap-2 ${
                stat.status ? "text-emerald-500" : "text-slate-400"
              }`}
            >
              {stat.status && (
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              )}
              {stat.sub}
            </p>
          )}
        </div>
      ))}
    </div>
  );
};

export default KPISection;
