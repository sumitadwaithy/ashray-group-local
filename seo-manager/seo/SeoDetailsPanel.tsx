import React, { useState } from "react";
import { ContentItem, SeoValidationResult, PersistedValidationReport } from "../../types";
import { CheckCircle2, XCircle, AlertTriangle, Minus, ChevronDown, ChevronRight, X } from "lucide-react";

interface Props {
  item: ContentItem;
  validation?: SeoValidationResult | null;
  validationReport?: PersistedValidationReport | null;
  onClose: () => void;
}

const SeoDetailsPanel: React.FC<Props> = ({ item, validation, validationReport, onClose }) => {
  const [activeTab, setActiveTab] = useState<'issues' | 'rules'>('issues');
  const report = validationReport || item.validationReport;
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pass': return <CheckCircle2 className="w-4 h-4 text-emerald-600" />;
      case 'fail':
      case 'missing': return <XCircle className="w-4 h-4 text-rose-600" />;
      case 'mismatch': return <AlertTriangle className="w-4 h-4 text-amber-600" />;
      default: return <Minus className="w-4 h-4 text-slate-400" />;
    }
  };

  const score = report?.score ?? validation?.score ?? item.seoHealth;
  const status = report?.status ?? validation?.status ?? item.status;
  const issues = report?.issues || [];
  const rules = report?.ruleResults || (validation?.comparisons || []).map(c => ({
    ruleId: c.field,
    field: c.field,
    status: c.status,
    configured: c.configured,
    rendered: c.rendered,
    difference: c.difference,
  }));

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h4 className="text-sm font-bold text-slate-900">SEO Audit Report</h4>
            <span className="text-[10px] font-mono text-slate-400">({item.id})</span>
          </div>
          <p className="text-[11px] text-slate-500 font-mono truncate max-w-[300px]">{item.url}</p>
        </div>
        <div className="flex items-center gap-3">
          {score !== undefined && score !== null ? (
            <div className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
              status === 'Healthy' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
              status === 'Good' ? 'bg-blue-50 text-blue-700 border border-blue-200' :
              status === 'Needs Attention' ? 'bg-amber-50 text-amber-700 border border-amber-200' :
              status === 'Critical' ? 'bg-rose-50 text-rose-700 border border-rose-200' :
              'bg-slate-100 text-slate-600 border border-slate-200'
            }`}>
              {score}% — {status}
            </div>
          ) : (
            <div className="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 text-slate-600 border border-slate-200">
              Not Validated
            </div>
          )}
          <button type="button" onClick={onClose} className="p-1 text-slate-400 hover:text-slate-700 rounded-lg">
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* SUB-HEADER TABS */}
      <div className="flex border-b border-slate-100 px-4 bg-slate-50/30">
        <button
          type="button"
          onClick={() => setActiveTab('issues')}
          className={`py-2 px-3 text-xs font-bold border-b-2 transition-all ${
            activeTab === 'issues' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          Issues ({issues.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('rules')}
          className={`py-2 px-3 text-xs font-bold border-b-2 transition-all ${
            activeTab === 'rules' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          Rule Results ({rules.length})
        </button>
      </div>

      <div className="p-4 space-y-3 max-h-[420px] overflow-y-auto">
        {activeTab === 'issues' && (
          issues.length === 0 ? (
            <div className="text-center py-8 text-sm text-slate-500">
              <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
              <p className="font-bold text-slate-800">No issues found!</p>
              <p className="text-xs text-slate-400 mt-0.5">All Playwright validation rules passed for this page.</p>
            </div>
          ) : (
            issues.map((iss, idx) => (
              <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-800 capitalize">
                    {iss.field.replace(/([A-Z])/g, ' $1').trim()}
                  </span>
                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                    iss.severity === 'critical' ? 'bg-rose-100 text-rose-800' :
                    iss.severity === 'high' ? 'bg-orange-100 text-orange-800' :
                    'bg-amber-100 text-amber-800'
                  }`}>
                    {iss.severity}
                  </span>
                </div>
                <p className="text-xs text-slate-700 font-medium">{iss.whyFailed}</p>
                {iss.howToFix && (
                  <div className="text-[11px] bg-indigo-50/60 p-2 rounded-lg text-indigo-900 border border-indigo-100/60">
                    <strong>How to Fix:</strong> {iss.howToFix}
                  </div>
                )}
              </div>
            ))
          )
        )}

        {activeTab === 'rules' && (
          rules.length === 0 ? (
            <div className="text-center py-8 text-sm text-slate-400">
              <p>No validation data available.</p>
              <p className="text-xs mt-1">Run "Validate Rendered SEO" to compare configured vs rendered values.</p>
            </div>
          ) : (
            rules.map((comp) => (
              <div key={comp.field} className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
                <div className="mt-0.5">{getStatusIcon(comp.status)}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800 capitalize">
                      {comp.field.replace(/([A-Z])/g, ' $1').trim()}
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                      comp.status === 'pass' ? 'bg-emerald-100 text-emerald-700' :
                      comp.status === 'mismatch' ? 'bg-amber-100 text-amber-700' :
                      'bg-rose-100 text-rose-700'
                    }`}>
                      {comp.status}
                    </span>
                  </div>
                  <div className="mt-1.5 space-y-1 text-[11px]">
                    <div className="flex items-center gap-2">
                      <span className="text-slate-400 font-medium w-20 shrink-0">Configured:</span>
                      <span className="text-slate-700 font-mono truncate">{comp.configured || <span className="text-slate-400 italic">not set</span>}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-slate-400 font-medium w-20 shrink-0">Rendered:</span>
                      <span className="text-slate-700 font-mono truncate">{comp.rendered || <span className="text-slate-400 italic">not detected</span>}</span>
                    </div>
                    {comp.difference && (
                      <div className="flex items-start gap-2">
                        <span className="text-slate-400 font-medium w-20 shrink-0">Difference:</span>
                        <span className="text-amber-600 font-medium">{comp.difference}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))
          )
        )}
      </div>
    </div>
  );
};

export default SeoDetailsPanel;
