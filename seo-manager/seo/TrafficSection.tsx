import React, { useMemo } from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip
} from "recharts";
import { useData } from "../../contexts/DataContext";

interface OriginStat {
  name: string;
  value: number;
  color: string;
  pct: number;
}

const COLORS = {
  property: "#6366f1",
  blog: "#10b981",
  organic: "#f59e0b",
  direct: "#ec4899"
};

const TrafficSection: React.FC = () => {
  const { leads, seoSnapshots } = useData();

  const originData: OriginStat[] = useMemo(() => {

  const property = seoSnapshots
    .filter(s => s.pageType === "property")
    .reduce((s, snap) => s + (snap.sessions || 0), 0);

  const blog = seoSnapshots
    .filter(s => s.pageType === "blog")
    .reduce((s, snap) => s + (snap.sessions || 0), 0);

  const organic = property + blog;

  const direct = leads?.length || 0;

  const total = property + blog + direct || 1;

  return [
    {
      name: "Property Pages",
      value: property,
      color: COLORS.property,
      pct: Math.round((property / total) * 100)
    },
    {
      name: "Blog Posts",
      value: blog,
      color: COLORS.blog,
      pct: Math.round((blog / total) * 100)
    },
    {
      name: "Organic Traffic",
      value: organic,
      color: COLORS.organic,
      pct: Math.round((organic / total) * 100)
    },
    {
      name: "Direct Traffic",
      value: direct,
      color: COLORS.direct,
      pct: Math.round((direct / total) * 100)
    }
  ];

}, [seoSnapshots, leads]);

const totalUsers = originData.reduce((s, i) => s + i.value, 0);

  return (
    <div className="glass-panel rounded-2xl p-6 shadow-sm flex flex-col bg-white border border-slate-100">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h4 className="font-black text-slate-900 uppercase text-[12px] tracking-[0.3em]">
          Traffic Origins
        </h4>

        <span className="text-[10px] font-black uppercase tracking-widest text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
          Live
        </span>
      </div>

      <div className="flex flex-col lg:flex-row items-center lg:items-center gap-8">

        {/* Chart */}
        <div className="relative w-full h-[220px] lg:w-[220px] shrink-0 flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={originData}
                cx="50%"
                cy="50%"
                innerRadius={68}
                outerRadius={82}
                paddingAngle={6}
                dataKey="value"
                stroke="none"
              >
                {originData.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>

              <Tooltip
                formatter={(value: any, name: any) => [
                  Number(value).toLocaleString(),
                   name
                ]}
                contentStyle={{
                  borderRadius: 14,
                  border: "none",
                  fontSize: 12,
                  boxShadow: "0 10px 25px rgba(0,0,0,0.08)"
                }}
              />
            </PieChart>
          </ResponsiveContainer>

          {/* Center KPI */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-2xl font-black text-slate-900 tracking-tight">
              {totalUsers.toLocaleString()}
            </span>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.35em]">
              Users
            </p>
          </div>
        </div>

        {/* Stats grid */}
        <div className="flex flex-col gap-3 w-full max-w-[220px]">
          {originData.map((source, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between p-3 rounded-xl border border-slate-200 bg-white hover:shadow-md transition"
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-3.5 h-3.5 rounded-full"
                  style={{ backgroundColor: source.color }}
                />
                <div className="flex flex-col">
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-wider">
                    {source.name}
                  </span>
                  <span className="text-lg font-black text-slate-900 leading-none">
                    {source.value.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Percent badge */}
              <span className="text-[10px] font-black text-indigo-600 bg-indigo-50 px-2 py-1 rounded-md border border-indigo-100">
                {source.pct}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrafficSection;