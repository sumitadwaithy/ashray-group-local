
import React, { useEffect, useRef, useState } from 'react';
import { getLogs, SeoLogEntry } from '../engine/seoLogger';

const AutomationFeed: React.FC = () => {
  const [logs, setLogs] = useState<SeoLogEntry[]>(getLogs);
  const feedRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setLogs(getLogs());
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (feedRef.current) {
      feedRef.current.scrollTop = feedRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="bg-slate-900 rounded-xl overflow-hidden flex flex-col h-full border border-slate-800">
      <div className="bg-slate-800 px-4 py-2 flex items-center justify-between">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
          Live SEO Automation Engine
        </span>
        <span className="text-[10px] text-slate-500">v2.4.0 Active</span>
      </div>
      <div 
        ref={feedRef}
        className="flex-1 overflow-y-auto p-4 space-y-2 font-mono text-xs scroll-smooth"
      >
        {logs.map((log) => (
          <div key={log.id} className="flex gap-3 animate-in">
            <span className="text-slate-500 whitespace-nowrap">[{log.timestamp}]</span>
            <span className={
              log.type === 'success' ? 'text-emerald-400' :
              log.type === 'warning' ? 'text-amber-400' :
              log.type === 'error' ? 'text-rose-400' : 'text-indigo-400'
            }>
              {log.message}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AutomationFeed;
