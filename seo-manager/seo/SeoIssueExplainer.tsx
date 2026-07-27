import React from "react";
import { SeoIssueDetail } from "../../types";
import { X, AlertTriangle, ExternalLink } from "lucide-react";

interface Props {
  issue: SeoIssueDetail;
  onClose: () => void;
}

const SEVERITY_CONFIG = {
  critical: { bg: 'bg-rose-50', border: 'border-rose-200', text: 'text-rose-700', icon: 'text-rose-500' },
  high: { bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-700', icon: 'text-amber-500' },
  medium: { bg: 'bg-orange-50', border: 'border-orange-200', text: 'text-orange-700', icon: 'text-orange-500' },
  low: { bg: 'bg-slate-50', border: 'border-slate-200', text: 'text-slate-700', icon: 'text-slate-500' },
};

const SeoIssueExplainer: React.FC<Props> = ({ issue, onClose }) => {
  const cfg = SEVERITY_CONFIG[issue.severity];

  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4" onClick={onClose}>
      <div
        className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className={`flex items-center justify-between p-5 rounded-t-3xl ${cfg.bg} border-b ${cfg.border}`}>
          <div className="flex items-center gap-3">
            <AlertTriangle className={`w-5 h-5 ${cfg.icon}`} />
            <div>
              <h3 className="text-sm font-bold text-slate-900 capitalize">{issue.label}</h3>
              <span className={`text-[10px] font-bold uppercase tracking-wider ${cfg.text}`}>{issue.severity} severity</span>
            </div>
          </div>
          <button type="button" onClick={onClose} className="p-2 text-slate-400 hover:text-slate-700 hover:bg-white/50 rounded-xl transition-all">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Why It Failed</p>
            <p className="text-sm text-slate-700 leading-relaxed">{issue.whyFailed}</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200">
              <p className="text-[9px] font-bold text-emerald-600 uppercase tracking-wider mb-1.5">Expected HTML</p>
              <pre className="text-[10px] font-mono text-slate-800 whitespace-pre-wrap break-all">{issue.expectedHtml}</pre>
            </div>
            <div className="p-3 bg-rose-50 rounded-xl border border-rose-200">
              <p className="text-[9px] font-bold text-rose-600 uppercase tracking-wider mb-1.5">Detected HTML</p>
              <pre className="text-[10px] font-mono text-slate-800 whitespace-pre-wrap break-all">{issue.detectedHtml}</pre>
            </div>
          </div>

          <div className="p-4 bg-indigo-50 rounded-xl border border-indigo-200">
            <p className="text-[9px] font-bold text-indigo-600 uppercase tracking-wider mb-1.5">How to Fix</p>
            <p className="text-sm text-slate-700 leading-relaxed">{issue.howToFix}</p>
          </div>
        </div>

        <div className="flex justify-end p-5 pt-0">
          <button type="button" onClick={onClose} className="px-5 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition-all">
            Got it
          </button>
        </div>
      </div>
    </div>
  );
};

export default SeoIssueExplainer;
