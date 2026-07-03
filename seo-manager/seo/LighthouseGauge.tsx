
import React from 'react';

interface LighthouseGaugeProps {
  score: number;
  label: string;
  size?: number;
}

const LighthouseGauge: React.FC<LighthouseGaugeProps> = ({ score, label, size = 100 }) => {
  const radius = size * 0.4;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  const getColor = (s: number) => {
    if (s >= 90) return 'stroke-emerald-500';
    if (s >= 50) return 'stroke-amber-500';
    return 'stroke-rose-500';
  };

  const getBgColor = (s: number) => {
    if (s >= 90) return 'text-emerald-500 bg-emerald-50';
    if (s >= 50) return 'text-amber-500 bg-amber-50';
    return 'text-rose-500 bg-rose-50';
  };

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="transparent"
            stroke="currentColor"
            strokeWidth="8"
            className="text-slate-100"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="transparent"
            stroke="currentColor"
            strokeWidth="8"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className={`${getColor(score)} transition-all duration-1000 ease-out`}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className={`text-2xl font-black tracking-tight ${getBgColor(score).split(' ')[0]}`}>
           {score}%
          </span>
        </div>
      </div>
      <span className="mt-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">{label}</span>
    </div>
  );
};

export default LighthouseGauge;