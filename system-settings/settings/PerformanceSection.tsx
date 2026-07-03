
import React, { useState, useEffect } from 'react';
import { Zap, Timer, Wind, ShieldCheck, CheckCircle2, Loader2, Sparkles, HardDrive, ChevronRight, Activity, X, BarChart3, Globe, ZapOff, Server } from 'lucide-react';

interface PerformanceSectionProps {
  data: {
    imageOptimization: boolean;
    scriptMinification: boolean;
    cdnEnabled: boolean;
    lastPurge: string;
  };
  onChange: (data: any) => void;
}

const ToggleCard = ({ title, description, active, field, icon: Icon, onClick }: any) => (
  <div 
    className={`p-7 rounded-[1.75rem] border transition-all duration-500 flex items-start space-x-5 cursor-pointer group/card
      ${active ? 'bg-white border-blue-200 shadow-xl shadow-blue-500/5 translate-y-[-2px]' : 'bg-slate-50 border-slate-100 hover:border-slate-300 hover:bg-white'}
    `}
    onClick={() => onClick({ [field]: !active })}
  >
    <div className={`w-12 h-12 shrink-0 rounded-2xl flex items-center justify-center transition-all duration-500
      ${active ? 'bg-blue-600 text-white shadow-lg shadow-blue-200 scale-110' : 'bg-white text-slate-400 border border-slate-100 group-hover/card:text-slate-600'}
    `}>
      <Icon className="w-6 h-6" />
    </div>
    <div className="flex-1 space-y-1">
      <h5 className={`font-black text-sm tracking-tight transition-colors ${active ? 'text-slate-900' : 'text-slate-500'}`}>{title}</h5>
      <p className="text-[11px] text-slate-400 font-medium leading-relaxed">{description}</p>
    </div>
    <div className={`w-10 h-6 shrink-0 rounded-full p-1 transition-all duration-500 ${active ? 'bg-blue-600 shadow-inner shadow-blue-800/20' : 'bg-slate-200'}`}>
      <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform duration-500 ${active ? 'translate-x-4' : 'translate-x-0'}`}></div>
    </div>
  </div>
);

const PerformanceSection: React.FC<PerformanceSectionProps> = ({ data, onChange }) => {
  const [isPurging, setIsPurging] = useState(false);
  const [purgeStatus, setPurgeStatus] = useState<string | null>(null);
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [liveLatency, setLiveLatency] = useState(24);

  // Simulate live latency data jitter
  useEffect(() => {
    if (showAnalytics) {
      const interval = setInterval(() => {
        setLiveLatency(prev => Math.max(12, Math.min(48, prev + (Math.random() * 4 - 2))));
      }, 2000);
      return () => clearInterval(interval);
    }
  }, [showAnalytics]);

  const handlePurge = () => {
    setIsPurging(true);
    setPurgeStatus(null);
    
    setTimeout(() => {
      setIsPurging(false);
      setPurgeStatus('System Refreshed');
      onChange({ lastPurge: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }) });
      setTimeout(() => setPurgeStatus(null), 4000);
    }, 1800);
  };

  return (
    <div className="relative bg-white rounded-[2.5rem] p-10 shadow-sm border border-slate-200 space-y-12 overflow-hidden">
      
      {/* Real-time Analytics Panel (Overlay) */}
      <div className={`absolute inset-0 z-50 bg-slate-950 transition-all duration-700 ease-out flex flex-col ${showAnalytics ? 'translate-y-0' : 'translate-y-full'}`}>
        <div className="p-10 flex flex-col h-full space-y-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-blue-500/20 rounded-2xl flex items-center justify-center border border-blue-500/30">
                <BarChart3 className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <h4 className="text-xl font-black text-white tracking-tight">System Analytics</h4>
                <div className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Live Node Cluster: 04</span>
                </div>
              </div>
            </div>
            <button 
              onClick={() => setShowAnalytics(false)}
              className="p-3 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white rounded-2xl transition-all border border-slate-800"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-2">
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Global Latency</span>
              <div className="flex items-baseline space-x-2">
                <span className="text-3xl font-black text-white">{liveLatency.toFixed(0)}</span>
                <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">ms</span>
              </div>
              <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div className="bg-blue-500 h-full transition-all duration-1000" style={{ width: `${(liveLatency / 50) * 100}%` }}></div>
              </div>
            </div>
            <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-2">
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Cache Hit Rate</span>
              <div className="flex items-baseline space-x-2">
                <span className="text-3xl font-black text-white">99.4</span>
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">%</span>
              </div>
              <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full" style={{ width: '99.4%' }}></div>
              </div>
            </div>
            <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-2">
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Active Requests</span>
              <div className="flex items-baseline space-x-2">
                <span className="text-3xl font-black text-white">1,204</span>
                <span className="text-xs font-bold text-purple-400 uppercase tracking-widest">/sec</span>
              </div>
              <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div className="bg-purple-500 h-full" style={{ width: '65%' }}></div>
              </div>
            </div>
          </div>

          <div className="flex-1 bg-slate-900/50 rounded-[2.5rem] border border-slate-800 p-8 relative overflow-hidden flex flex-col justify-center items-center">
            <Globe className="w-48 h-48 text-slate-800 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-20" />
            <div className="relative z-10 flex flex-col items-center space-y-4">
              <div className="p-4 bg-slate-800 rounded-3xl shadow-2xl">
                <Activity className="w-12 h-12 text-blue-400" />
              </div>
              <h5 className="text-sm font-black text-white uppercase tracking-[0.3em]">Traffic Distribution Map</h5>
              <p className="text-slate-500 text-xs font-medium text-center max-w-xs">Visualizing real-time request packets from 12 global regions to your primary edge nodes.</p>
            </div>
            {/* Simple Animated Lines using SVG to simulate activity */}
            <svg className="absolute inset-0 w-full h-full opacity-30 pointer-events-none">
              <path d="M0,100 Q250,50 500,100 T1000,100" fill="none" stroke="#2563eb" strokeWidth="1" className="animate-[pulse_4s_infinite]" />
              <path d="M0,150 Q250,200 500,150 T1000,150" fill="none" stroke="#10b981" strokeWidth="1" className="animate-[pulse_3s_infinite]" />
            </svg>
          </div>
          
          <button 
            onClick={() => setShowAnalytics(false)}
            className="w-full py-5 bg-white text-slate-900 font-black text-xs uppercase tracking-[0.2em] rounded-2xl hover:bg-slate-100 transition-all active:scale-[0.98]"
          >
            Close Protocol Overlay
          </button>
        </div>
      </div>

      {/* Hero Performance Card - Premium & Balanced */}
      <div className="relative p-10 rounded-[2rem] bg-slate-900 overflow-hidden group">
        <div className="relative z-10 flex flex-col xl:flex-row items-center justify-between gap-10">
          <div className="space-y-5 text-center xl:text-left">
            <div className="flex items-center justify-center xl:justify-start space-x-3">
              <div className="p-2 bg-blue-500/10 rounded-lg backdrop-blur-sm border border-blue-500/20">
                <Sparkles className="w-4 h-4 text-blue-400" />
              </div>
              <h4 className="text-[11px] font-black text-blue-400 uppercase tracking-[0.25em]">Optimization Protocol</h4>
            </div>
            
            <div className="space-y-2">
              <h3 className="text-2xl font-black text-white tracking-tight">Extreme Speed Refresh</h3>
              <p className="text-slate-400 text-sm max-w-md font-medium leading-relaxed">
                Clear global edge cache and re-minify assets across all active deployment nodes instantly.
              </p>
            </div>

            <div className="flex items-center justify-center xl:justify-start space-x-6">
              <div className="flex flex-col">
                <span className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-1">Cache Size</span>
                <div className="flex items-center text-slate-300 font-bold text-xs">
                  <HardDrive className="w-3 h-3 mr-1.5 text-blue-500" />
                  1.2 GB
                </div>
              </div>
              <div className="w-px h-8 bg-slate-800"></div>
              <div className="flex flex-col">
                <span className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-1">Last Deployment</span>
                <div className="flex items-center text-slate-300 font-bold text-xs">
                  <Timer className="w-3 h-3 mr-1.5 text-emerald-500" />
                  {data.lastPurge}
                </div>
              </div>
            </div>
          </div>

          <div className="relative shrink-0">
            <button
              onClick={handlePurge}
              disabled={isPurging}
              className={`
                group/btn relative px-10 py-5 rounded-2xl font-black text-xs tracking-[0.1em] transition-all overflow-hidden flex items-center space-x-4
                ${isPurging ? 'bg-blue-600 cursor-not-allowed shadow-none' : 'bg-blue-600 hover:bg-white hover:text-blue-600 hover:scale-105 active:scale-95 text-white shadow-2xl shadow-blue-500/30'}
              `}
            >
              {isPurging ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span className="uppercase">Synchronizing...</span>
                </>
              ) : (
                <>
                  <Zap className="w-5 h-5 group-hover/btn:animate-pulse" />
                  <span className="uppercase">Clear Global Cache</span>
                </>
              )}
            </button>
            
            {purgeStatus && (
              <div className="absolute top-full mt-4 left-1/2 -translate-x-1/2 whitespace-nowrap flex items-center space-x-2 text-emerald-400 text-[10px] font-black uppercase tracking-[0.15em] animate-[bounce_2s_infinite]">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{purgeStatus}</span>
              </div>
            )}
          </div>
        </div>

        {/* Decorative Background Elements */}
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-500/10 blur-[100px] rounded-full group-hover:bg-blue-500/15 transition-all duration-1000"></div>
        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-emerald-500/5 blur-[100px] rounded-full group-hover:bg-emerald-500/10 transition-all duration-1000"></div>
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 0)', backgroundSize: '30px 30px' }}></div>
      </div>

      {/* Feature Grid - Balanced 2-Column Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <ToggleCard 
          icon={Wind}
          title="Image Edge Optimization" 
          description="Lossless compression using WebP/Avif protocols with automatic viewport resizing." 
          active={data.imageOptimization}
          field="imageOptimization"
          onClick={onChange}
        />
        <ToggleCard 
          icon={Zap}
          title="Engine Minification" 
          description="Aggressive JavaScript & CSS bundle compression to reduce initial payload overhead." 
          active={data.scriptMinification}
          field="scriptMinification"
          onClick={onChange}
        />
        <div className="md:col-span-2">
           <ToggleCard 
            icon={ShieldCheck}
            title="CDN Distribution Network" 
            description="Broadcast static assets to 200+ global edge locations for sub-50ms latency response times." 
            active={data.cdnEnabled}
            field="cdnEnabled"
            onClick={onChange}
          />
        </div>
      </div>

      <div className="pt-10 border-t border-slate-100 flex items-center justify-between">
        <div className="flex items-center space-x-3">
           <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
           <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Continuous Performance Monitoring Active</span>
        </div>
        <button 
          onClick={() => setShowAnalytics(true)}
          className="group flex items-center space-x-2 text-[10px] font-black text-blue-600 hover:text-blue-700 transition-all uppercase tracking-[0.2em]"
        >
          <span>View Real-time Analytics</span>
          <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};

export default PerformanceSection;
