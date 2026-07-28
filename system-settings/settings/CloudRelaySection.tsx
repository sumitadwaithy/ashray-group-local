import React, { useState, useEffect } from 'react';
import { Globe, Activity, RefreshCw, AlertTriangle, Check } from 'lucide-react';
import { useData, invalidateBackendUrl, resolveBackendUrl } from '../../contexts/DataContext';
import { getBackendUrl, setBackendUrl } from '../../utils/backendUrl';
import { fetchWebsiteSettings, saveWebsiteSettings } from '../../services/websiteCms';

const CloudRelaySection: React.FC = () => {
  const { pullFromCloud } = useData();

  const [relayStatus, setRelayStatus] = useState<string | null>(null);
  const [lastCloudSync, setLastCloudSync] = useState<string | null>(localStorage.getItem("ashray_last_cloud_sync"));
  const [syncMessage, setSyncMessage] = useState<string | null>(null);
  const [vpsSyncing, setVpsSyncing] = useState(false);

  const [backendUrl, setBackendUrlState] = useState(getBackendUrl());
  const [activeBackendUrl, setActiveBackendUrl] = useState<string>('');
  const [autoSync, setAutoSync] = useState(localStorage.getItem("ashray_auto_sync") === "true");

  useEffect(() => {
    fetchWebsiteSettings().then((settings) => {
      if (settings?.backendUrl) {
        setBackendUrlState(settings.backendUrl);
        setBackendUrl(settings.backendUrl);
        invalidateBackendUrl();
      }
    }).catch(() => {});
  }, []);

  const handleChange = (key: string, value: any) => {
    if (key === "backendUrl") {
      setBackendUrlState(value);
      setBackendUrl(value);
      invalidateBackendUrl();
    }
    if (key === "autoSync") {
      setAutoSync(value);
      localStorage.setItem("ashray_auto_sync", value ? "true" : "false");
    }
  };

  const handleVpsUrlBlur = async () => {
    if (backendUrl) {
      await saveWebsiteSettings({ branding: {}, contact: {}, seo: {}, backendUrl } as any);
    }
  };

  const handleVPSSync = async () => {
    setVpsSyncing(true);
    setRelayStatus("syncing");
    setSyncMessage(null);

    try {
      const resolved = await resolveBackendUrl();
      setActiveBackendUrl(resolved);
      const results = await pullFromCloud();
      const now = new Date().toLocaleString();
      setLastCloudSync(now);
      localStorage.setItem("ashray_last_cloud_sync", now);

      const syncedCount = results?.length || 0;
      if (syncedCount > 0) {
        setSyncMessage(`Successfully synchronized ${syncedCount} data sets from ${resolved}.`);
        setRelayStatus("connected");
      } else {
        setSyncMessage(`Connection established at ${resolved}. No new data changes detected.`);
        setRelayStatus("connected");
      }
    } catch (err) {
      setSyncMessage("Failed to connect to VPS server. Please check the endpoint URL and try again.");
      setRelayStatus("error");
    } finally {
      setVpsSyncing(false);
      setTimeout(() => setRelayStatus(null), 5000);
    }
  };

  useEffect(() => {
    if (autoSync) {
      const interval = setInterval(() => {
        pullFromCloud().catch(() => {});
      }, 300000);
      return () => clearInterval(interval);
    }
  }, [autoSync, pullFromCloud]);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="p-6 border-b border-slate-100 bg-red-50/50 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center space-x-2">
          <Globe className="text-red-600" size={24} />
          <h2 className="text-lg font-medium text-slate-800">Cloud Relay & VPS Sync</h2>
        </div>

        {relayStatus && (
          <div className={`self-start sm:self-auto px-3 py-1 rounded-full text-xs font-bold tracking-wider flex items-center gap-1.5 border ${
            relayStatus === 'syncing' ? 'bg-amber-50 text-amber-600 border-amber-200' :
            relayStatus === 'connected' ? 'bg-emerald-50 text-emerald-600 border-emerald-200' :
            relayStatus === 'error' ? 'bg-red-50 text-red-600 border-red-200' :
            'bg-slate-100 text-slate-600 border-slate-200'
          }`}>
            <span className={`w-1.5 h-1.5 rounded-full ${
              relayStatus === 'syncing' ? 'bg-amber-500 animate-pulse' :
              relayStatus === 'connected' ? 'bg-emerald-500' :
              relayStatus === 'error' ? 'bg-red-500' :
              'bg-slate-400'
            }`} />
            <span className="font-sans font-semibold text-[10px] uppercase tracking-wider">
              {relayStatus === 'syncing' ? 'Syncing...' :
               relayStatus === 'connected' ? 'Connected' :
               relayStatus === 'error' ? 'Error' :
               relayStatus}
            </span>
          </div>
        )}
      </div>

      <div className="p-6 space-y-6 bg-white">
        <div className="bg-slate-50 border border-slate-100 rounded-xl p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="inline-block p-1 rounded bg-red-100 text-red-600">
                <Activity size={14} className="stroke-[2.5]" />
              </span>
              <p className="font-bold text-slate-800 text-sm">Automatic Background Sync</p>
            </div>
            <p className="text-xs text-slate-500 mt-1 max-w-xl">
              When enabled, the application automatically pushes local entries and fetches remote cloud updates every 5 minutes dynamically.
            </p>
          </div>

          <div className="flex items-center gap-3 self-end md:self-auto">
            <span className={`text-[10px] font-bold uppercase tracking-wider font-mono ${autoSync ? 'text-red-600' : 'text-slate-400'}`}>
              {autoSync ? 'Active' : 'Paused'}
            </span>
            <button
              type="button"
              onClick={() => handleChange("autoSync", !autoSync)}
              className={`relative inline-flex w-12 h-6.5 transition-colors duration-200 ease-in-out rounded-full shadow-inner cursor-pointer active:scale-95 ${autoSync ? "bg-red-600" : "bg-slate-300"}`}
            >
              <span
                className={`absolute top-0.5 left-0.5 inline-block w-5.5 h-5.5 bg-white rounded-full shadow-md transform transition-transform duration-200 ease-in-out ${
                  autoSync ? "translate-x-5.5" : "translate-x-0"
                }`}
              />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="border border-slate-200/80 rounded-xl p-5 bg-slate-50/20 flex flex-col justify-between hover:border-slate-300 transition-all duration-200">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Globe className="text-slate-500" size={16} />
                <h3 className="font-bold text-slate-700 text-sm">VPS Server Connection</h3>
              </div>
              <p className="text-xs text-slate-400 mb-4 font-medium leading-relaxed">
                Primary API server host powers both Desktop Ledger Synchronization and SEO Services (validation, metadata crawling, and analytics).
              </p>
            </div>

            <div className="space-y-1.5">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">REST API Endpoint</label>
              <input
                type="text"
                placeholder="https://your-vps-domain.com"
                value={backendUrl}
                onChange={(e) => handleChange('backendUrl', e.target.value)}
                onBlur={handleVpsUrlBlur}
                className="w-full px-3 py-2 rounded-lg border text-sm outline-none transition-all duration-150 font-mono bg-white border-slate-200 text-slate-800 hover:border-slate-300 focus:border-red-500 focus:ring-2 focus:ring-red-500/10"
              />
              <p className="text-[10px] text-slate-400 italic">Example: https://your-vps-domain.com</p>
              {activeBackendUrl && (
                <p className="text-[10px] text-slate-500 font-mono break-all">Active now: {activeBackendUrl}</p>
              )}
              <div className="flex items-center gap-2 pt-1">
                <span className="px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Ledger Sync
                </span>
                <span className="px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider bg-indigo-50 text-indigo-700 border border-indigo-200">
                  SEO Services
                </span>
              </div>
            </div>
          </div>

          <div className="border border-slate-200/80 rounded-xl p-5 bg-slate-50/20 flex flex-col justify-between hover:border-slate-300 transition-all duration-200">
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <RefreshCw className="text-red-500" size={16} />
                  <h3 className="font-bold text-slate-700 text-sm">Force Sync Control</h3>
                </div>
                {lastCloudSync && (
                  <span className="text-[10px] text-slate-500 font-bold font-mono">
                    LATEST: {lastCloudSync.split(',')[1] || lastCloudSync}
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-400 mb-4 font-medium leading-relaxed">
                Executes a complete synchronization pass: first pushes local database transactions upwards to the VPS, then pulls client profiles and registration records downwards.
              </p>
            </div>

            <div>
              <button
                type="button"
                onClick={handleVPSSync}
                disabled={vpsSyncing}
                className={`w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-bold text-xs uppercase tracking-wider transition-all duration-200 shadow-sm ${
                  vpsSyncing
                    ? "bg-amber-500 text-white cursor-not-allowed"
                    : "bg-red-600 hover:bg-red-700 text-white hover:shadow active:scale-[0.98]"
                }`}
              >
                <RefreshCw size={12} className={vpsSyncing ? "animate-spin" : ""} />
                {vpsSyncing ? "Synchronizing..." : "Sync with VPS"}
              </button>
            </div>
          </div>
        </div>

        {syncMessage && (
          <div
            className={`p-4 rounded-xl text-sm font-bold flex items-center justify-between shadow-sm border ${
              syncMessage.includes("❌") || syncMessage.includes("failed")
                ? "bg-red-50 text-red-700 border-red-100"
                : "bg-emerald-50 text-emerald-700 border-emerald-100"
            }`}
          >
            <div className="flex items-center gap-2.5">
              {syncMessage.includes("❌") || syncMessage.includes("failed") ? (
                <AlertTriangle size={18} className="text-red-500 flex-shrink-0" />
              ) : (
                <Check size={18} className="text-emerald-600 flex-shrink-0" />
              )}
              <span>{syncMessage}</span>
            </div>
            <button
              type="button"
              onClick={() => setSyncMessage(null)}
              className="text-[10px] font-black uppercase tracking-wider opacity-60 hover:opacity-100 transition-opacity font-mono px-2 py-1 bg-white hover:bg-slate-100 rounded border border-slate-200"
            >
              Dismiss
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CloudRelaySection;
