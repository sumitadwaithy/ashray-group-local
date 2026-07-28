import React, { useState, useEffect } from 'react';
import { ShieldAlert, Activity, Lock, X, Key, ShieldCheck, Loader2, Zap, Server, Users, Cpu, SignalHigh } from 'lucide-react';
import { fetchWebsiteSettings } from '../../services/websiteCms';

interface SystemSectionProps {
  data: {
    maintenanceMode: boolean;
  };
  onChange: (data: { maintenanceMode: boolean }) => void;
}

const MetricBadge = ({ icon: Icon, label, value, colorClass }: any) => (
  <div className="flex flex-col space-y-2 p-4 bg-slate-50 border border-slate-100 rounded-2xl transition-all hover:bg-white hover:shadow-sm">
    <div className="flex items-center space-x-2">
      <Icon className={`w-3.5 h-3.5 ${colorClass}`} />
      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</span>
    </div>
    <span className="text-sm font-black text-slate-900 tracking-tight">{value}</span>
  </div>
);

const SystemSection: React.FC<SystemSectionProps> = ({ data, onChange }) => {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [adminId, setAdminId] = useState('');
  const [masterToken, setMasterToken] = useState('');
  const [cmsAdminPassword, setCmsAdminPassword] = useState("password");
  useEffect(() => {
    fetchWebsiteSettings().then((settings) => {
      if (settings?.admin?.password) {
        setCmsAdminPassword(settings.admin.password);
      }
    });
  }, []);
  const [activeSessions, setActiveSessions] = useState<number>(1);
  const [latency, setLatency] = useState<number>(0);

  const measureLatency = async () => {
  try {
    const start = performance.now();
    await fetch(window.location.href, { method: "HEAD", cache: "no-store" });
    const end = performance.now();
    setLatency(Math.round(end - start));
  } catch {
    setLatency(0);
  }
};

useEffect(() => {
  measureLatency();
  const interval = setInterval(measureLatency, 10000);
  return () => clearInterval(interval);
}, []);


  const [nodes, setNodes] = useState<number>(1);

  useEffect(() => {
    setNodes(navigator.hardwareConcurrency || 2);
  }, []);
  const [uptime, setUptime] = useState<string>("0m");

  useEffect(() => {
    const START_KEY = "ashray_uptime_start";
const storedStart = localStorage.getItem(START_KEY);

const startTime = storedStart ? parseInt(storedStart, 10) : Date.now();

if (!storedStart) {
  localStorage.setItem(START_KEY, startTime.toString());
}

    const interval = setInterval(() => {
      const diff = Date.now() - startTime;
      const minutes = Math.floor(diff / 60000);
      setUptime(`${minutes}m`);
    }, 60000);

  return () => clearInterval(interval);
}, []);


  const handleToggleAttempt = () => {
    if (data.maintenanceMode) {
      localStorage.setItem("ashray_maintenance_mode", "false");
      onChange({ maintenanceMode: false });
    } else {
      setShowAuthModal(true);
    }
  };


  useEffect(() => {
  const key = "ashray_active_sessions";

  const sessions = parseInt(localStorage.getItem(key) || "0", 10) + 1;
  localStorage.setItem(key, sessions.toString());
  setActiveSessions(sessions);

  const decrement = () => {
    const current = Math.max(
      0,
      parseInt(localStorage.getItem(key) || "1", 10) - 1
    );
    localStorage.setItem(key, current.toString());
  };

  window.addEventListener("beforeunload", decrement);

  return () => {
    decrement();
    window.removeEventListener("beforeunload", decrement);
  };
}, []);


  const handleConfirmActivation = () => {

  if (adminId !== 'admin' || masterToken !== cmsAdminPassword) {
    alert("Invalid Admin Credentials");
    return;
  }

  setIsVerifying(true);

  setTimeout(() => {
    setIsVerifying(false);
    setShowAuthModal(false);
    localStorage.setItem("ashray_maintenance_mode", "true");
    onChange({ maintenanceMode: true });
    setAdminId('');
    setMasterToken('');
  }, 1500);
};

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-8">
      
      {/* Security Authentication Modal */}
      {showAuthModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
          <div 
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-xl animate-[fadeIn_0.3s_ease-out]"
            onClick={() => !isVerifying && setShowAuthModal(false)}
          />
          
          <div className="relative w-full max-w-md bg-white rounded-3xl p-10 shadow-2xl border border-slate-200 animate-[scaleIn_0.4s_cubic-bezier(0.16,1,0.3,1)] overflow-hidden">
            {/* Modal Scanner Decorative Effect */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50 animate-[scan_2s_linear_infinite]" />
            
            <button 
              onClick={() => setShowAuthModal(false)}
              disabled={isVerifying}
              className="absolute top-8 right-8 p-2 text-slate-400 hover:text-slate-900 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="flex flex-col items-center text-center space-y-6">
              <div className="relative">
                <div className="w-20 h-20 bg-slate-900 rounded-[2rem] flex items-center justify-center shadow-2xl shadow-slate-200 relative z-10">
                  <Lock className="w-10 h-10 text-white" />
                </div>
                <div className="absolute -inset-4 bg-blue-500/10 rounded-full blur-2xl animate-pulse" />
              </div>
              
              <div className="space-y-2">
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">Security Gatekeeper</h3>
                <p className="text-sm text-slate-500 font-medium leading-relaxed px-4">
                  Confirm administrative identity to authorize the global 
                  <span className="text-blue-600 font-bold ml-1">Traffic Blockade</span>.
                </p>
              </div>

              <div className="w-full space-y-4 pt-4">
                <div className="space-y-1 text-left">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Admin Identity ID</label>
                  <div className="relative">
                    <ShieldCheck className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input 
                      type="text"
                      value={adminId}
                      onChange={(e) => setAdminId(e.target.value)}
                      placeholder="NEXUS-ADMIN-01"
                      className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-slate-900 outline-none focus:ring-4 focus:ring-blue-50 transition-all placeholder:text-slate-300"
                    />
                  </div>
                </div>

                <div className="space-y-1 text-left">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Master Security Token</label>
                  <div className="relative">
                    <Key className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input 
                      type="password"
                      value={masterToken}
                      onChange={(e) => setMasterToken(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-slate-900 outline-none focus:ring-4 focus:ring-blue-50 transition-all"
                    />
                  </div>
                </div>
              </div>

              <button 
                onClick={handleConfirmActivation}
                disabled={isVerifying || !adminId || !masterToken}
                className={`
                  w-full py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all flex items-center justify-center space-x-3
                  ${isVerifying || !adminId || !masterToken 
                    ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
                    : 'bg-slate-900 text-white hover:bg-black shadow-xl shadow-slate-300 active:scale-[0.98]'}
                `}
              >
                {isVerifying ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Verifying Authority...</span>
                  </>
                ) : (
                  <span>Authorize Protocol</span>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* System Command Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-8 border-b border-slate-100">
        <div className="space-y-2">
           <div className="flex items-center space-x-3">
             <div className="w-2 h-2 bg-emerald-500 rounded-full animate-[ping_2s_infinite]"></div>
             <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em]">Core Vitality Feed</h4>
           </div>
           <h3 className="text-xl font-black text-slate-900 tracking-tight">Mainframe Diagnostics</h3>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 flex-1 lg:flex-none">
          <MetricBadge icon={SignalHigh} label="Latency" value={`${latency}ms`} colorClass="text-blue-500" />
          <MetricBadge icon={Server} label="Nodes" value={`${nodes} Active`} colorClass="text-purple-500" />
          <MetricBadge icon={Users} label="Traffic" value={`${activeSessions} Current`} colorClass="text-emerald-500" />
          <MetricBadge icon={Cpu} label="Uptime" value={uptime} colorClass="text-amber-500" />
        </div>
      </div>

      {/* Maintenance Command - Now the primary focus of System Core */}
      <div className={`
        group relative p-8 rounded-2xl border transition-all duration-700 overflow-hidden
        ${data.maintenanceMode ? 'bg-slate-950 border-slate-900 shadow-2xl shadow-slate-900/40' : 'bg-slate-50 border-slate-100 hover:bg-white hover:border-slate-200'}
      `}>
        <div className="relative z-10 flex flex-col xl:flex-row xl:items-center justify-between gap-12">
          <div className="space-y-6">
            <div className="flex items-center space-x-4">
              <div className={`p-4 rounded-2xl transition-all duration-500 ${data.maintenanceMode ? 'bg-amber-500/20 scale-110' : 'bg-white shadow-sm border border-slate-100'}`}>
                <Activity className={`w-7 h-7 ${data.maintenanceMode ? 'text-amber-500 animate-[pulse_1s_infinite]' : 'text-slate-400'}`} />
              </div>
              <div className="space-y-1">
                <h4 className={`text-sm font-black uppercase tracking-[0.25em] ${data.maintenanceMode ? 'text-white' : 'text-slate-900'}`}>System Interruption</h4>
                <div className={`flex items-center space-x-2 text-[10px] font-bold uppercase tracking-widest ${data.maintenanceMode ? 'text-amber-400' : 'text-slate-400'}`}>
                   <span>Status:</span>
                   <span>{data.maintenanceMode ? 'Active Protocol' : 'Standby Mode'}</span>
                </div>
              </div>
            </div>
            
            <div className="space-y-3">
              <p className={`text-lg font-bold leading-relaxed max-w-xl ${data.maintenanceMode ? 'text-slate-200' : 'text-slate-900'}`}>
                {data.maintenanceMode ? 'All public gateway ports are currently locked.' : 'Redirect public traffic to a placeholder environment.'}
              </p>
              <p className={`text-sm max-w-lg font-medium leading-relaxed ${data.maintenanceMode ? 'text-slate-500' : 'text-slate-500'}`}>
                Activating this mode will terminate all non-administrative socket connections and broadcast a "Coming Soon" signature. 
                Authenticated Nexus-Level 1 credentials are required for bypass.
              </p>
            </div>
          </div>
          
          <div className="flex flex-col items-center space-y-6">
            <div className="relative">
              {/* Outer Glow for Toggle */}
              <div className={`absolute -inset-8 transition-all duration-700 opacity-0 group-hover:opacity-100 blur-3xl ${data.maintenanceMode ? 'bg-blue-600/30' : 'bg-slate-400/10'}`} />
              
              <button 
                onClick={handleToggleAttempt}
                className={`
                  relative w-32 h-16 rounded-full transition-all duration-700 flex items-center px-2.5 shadow-inner group/toggle
                  ${data.maintenanceMode ? 'bg-blue-600' : 'bg-slate-200'}
                `}
              >
                <div className={`w-11 h-11 bg-white rounded-full shadow-2xl transform transition-all duration-700 cubic-bezier(0.16,1,0.3,1) flex items-center justify-center ${data.maintenanceMode ? 'translate-x-16 rotate-[360deg]' : 'translate-x-0'}`}>
                   <ShieldAlert className={`w-6 h-6 transition-colors duration-500 ${data.maintenanceMode ? 'text-blue-600' : 'text-slate-400'}`} />
                </div>
              </button>
            </div>
            
            <div className="text-center space-y-1">
              <span className={`text-[11px] font-black uppercase tracking-[0.2em] transition-colors ${data.maintenanceMode ? 'text-blue-400' : 'text-slate-400'}`}>
                {data.maintenanceMode ? 'Protocol Active' : 'Protocol Standby'}
              </span>
              <div className="flex justify-center items-center space-x-1">
                <span className={`w-1 h-1 rounded-full ${data.maintenanceMode ? 'bg-blue-400' : 'bg-slate-300'}`}></span>
                <span className={`w-1 h-1 rounded-full ${data.maintenanceMode ? 'bg-blue-400' : 'bg-slate-300'}`}></span>
                <span className={`w-1 h-1 rounded-full ${data.maintenanceMode ? 'bg-blue-400' : 'bg-slate-300'}`}></span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Decorative Grid Effect */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
        {data.maintenanceMode && (
          <>
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 blur-[120px] -z-0 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-amber-600/5 blur-[100px] -z-0 rounded-full translate-y-1/2 -translate-x-1/2"></div>
          </>
        )}
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.95) translateY(10px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes scan {
          0% { transform: translateY(-100%) scaleX(0.5); opacity: 0; }
          50% { opacity: 1; }
          100% { transform: translateY(800px) scaleX(1); opacity: 0; }
        }
      `}} />

    </div>
  );
};

export default SystemSection;