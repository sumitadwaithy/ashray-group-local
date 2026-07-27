import React, { useEffect, useState } from "react";
import { useData } from "../../contexts/DataContext";
import { fetchSeoReport, SeoReport } from "../../api/seoApi";

interface TrafficMetric {
  label: string;
  value: string;
  hint: string;
}

const TrafficSection: React.FC = () => {
  const { properties, blogs, leads } = useData();
  const [report, setReport] = useState<SeoReport | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSeoReport()
      .then(r => { setReport(r); setLoading(false); })
      .catch(() => { setReport(null); setLoading(false); });
  }, []);

  const metrics: TrafficMetric[] = [
    {
      label: "Users",
      value: loading ? "--" : (report?.ga.users ?? 0).toLocaleString(),
      hint: report ? "from Google Analytics" : "No data"
    },
    {
      label: "Sessions",
      value: loading ? "--" : (report?.ga.sessions ?? 0).toLocaleString(),
      hint: report ? "from Google Analytics" : "No data"
    },
    {
      label: "Page Views",
      value: loading ? "--" : (report?.ga.pageviews ?? 0).toLocaleString(),
      hint: report ? "from Google Analytics" : "No data"
    },
    {
      label: "Total Properties",
      value: properties.length.toLocaleString(),
      hint: "registered listings"
    },
    {
      label: "Blog Posts",
      value: blogs.length.toLocaleString(),
      hint: "published articles"
    },
    {
      label: "Captured Leads",
      value: leads.length.toLocaleString(),
      hint: "real inquiries"
    }
  ];

  return (
    <div className="glass-panel rounded-2xl p-6 shadow-sm flex flex-col bg-white border border-slate-100">

      <div className="flex items-center justify-between mb-8">
        <h4 className="font-black text-slate-900 uppercase text-[12px] tracking-[0.3em]">
          Traffic & Content Overview
        </h4>

        <span className="text-[10px] font-black uppercase tracking-widest text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
          Live
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {metrics.map((m, i) => (
          <div
            key={i}
            className="bg-white p-4 rounded-xl border border-slate-100 hover:shadow-md transition"
          >
            <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide mb-1">
              {m.label}
            </p>
            <p className="text-2xl font-black text-slate-900 tracking-tight leading-none mb-1">
              {m.value}
            </p>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
              {m.hint}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrafficSection;
