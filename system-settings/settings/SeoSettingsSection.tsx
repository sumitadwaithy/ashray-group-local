import React, { memo } from "react";
import {
  BarChart3,
  Search,
  Globe,
  Key,
  ExternalLink
} from "lucide-react";

interface SeoSettingsSectionProps {
  data: {
    googleAnalyticsId: string;
    googleSearchConsoleProperty: string;
    googleApiCredentials: string;
  };
  onChange: (data: any) => void;
}

const ModernInput = memo(
  ({
    icon: Icon,
    label,
    value,
    field,
    placeholder,
    type = "text",
    onChange
  }: any) => (
    <div className="space-y-3">
      <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.15em] ml-1">
        {label}
      </label>

      <div className="relative group">
        <div className="absolute left-5 top-1/2 -translate-y-1/2 p-2 bg-white rounded-lg shadow-sm border border-slate-100 group-focus-within:border-blue-200 transition-all">
          <Icon className="w-4 h-4 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
        </div>

        <input
          type={type}
          value={value}
          onChange={(e) => onChange({ [field]: e.target.value })}
          placeholder={placeholder}
          className="w-full pl-16 pr-6 py-3 rounded-2xl bg-slate-50 border border-slate-200 font-bold text-slate-900 focus:ring-4 focus:ring-blue-50/50 focus:border-blue-500 outline-none transition-all"
        />
      </div>
    </div>
  )
);

ModernInput.displayName = "ModernInput";

const SeoSettingsSection: React.FC<SeoSettingsSectionProps> = ({ data, onChange }) => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-10">

      <div className="flex items-center space-x-2 mb-2">
        <BarChart3 className="w-5 h-5 text-blue-500" />
        <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest">
          Google Service Credentials
        </h4>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        <ModernInput
          icon={Globe}
          label="Google Analytics ID"
          value={data.googleAnalyticsId}
          field="googleAnalyticsId"
          placeholder="G-XXXXXXXXXX"
          onChange={onChange}
        />

        <ModernInput
          icon={Search}
          label="Search Console Property"
          value={data.googleSearchConsoleProperty}
          field="googleSearchConsoleProperty"
          placeholder="sc-domain:example.com"
          onChange={onChange}
        />

      </div>

      {/* API Credentials */}
      <div className="space-y-3">
        <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.15em] ml-1 flex items-center gap-2">
          <Key className="w-3.5 h-3.5" />
          Google API Credentials (JSON)
        </label>

        <div className="relative group">
          <textarea
            value={data.googleApiCredentials}
            onChange={(e) => onChange({ googleApiCredentials: e.target.value })}
            rows={6}
            className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 font-mono text-xs text-slate-900 focus:ring-4 focus:ring-blue-50/50 focus:border-blue-500 outline-none transition-all resize-none"
            placeholder='Paste your Google service account JSON key here...'
          />
        </div>
        <p className="text-[10px] text-slate-400 font-semibold flex items-center gap-1.5">
          <ExternalLink className="w-3 h-3" />
          Create a service account in Google Cloud Console with Analytics &amp; Search Console API access
        </p>
      </div>
    </div>
  );
};

export default SeoSettingsSection;
