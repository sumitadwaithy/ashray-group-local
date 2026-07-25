import React from "react";
import { Sparkles } from "lucide-react";
import { useBranding } from "../../BrandingContext";

interface BrandingSectionProps {
  data: {
    siteTitle: string;
    footerDescription?: string;
  };
  onChange: (data: any) => void;
}

const BrandingSection: React.FC<BrandingSectionProps> = ({ data, onChange }) => {
  const { updateBranding } = useBranding();
  const MAX_FOOTER_LENGTH = 180;

  const handleTextChange = (field: string, value: string) => {
    onChange({ [field]: value });
    updateBranding({ [field]: value });
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-8">
      <div className="space-y-3">
        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
          Website Name
        </label>
        <div className="relative">
          <input
            type="text"
            value={data.siteTitle}
            onChange={(e) => handleTextChange("siteTitle", e.target.value)}
            className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 font-semibold"
          />
          <Sparkles className="absolute right-4 top-4 w-4 h-4 text-slate-300" />
        </div>
      </div>

      <div className="space-y-3">
        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
          Footer Description
        </label>
        <textarea
          value={data.footerDescription || ""}
          onChange={(e) => handleTextChange("footerDescription", e.target.value.slice(0, MAX_FOOTER_LENGTH))}
          rows={4}
          maxLength={MAX_FOOTER_LENGTH}
          className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 font-semibold resize-none"
          placeholder="Short description shown in footer (max 180 characters)"
        />
        <div className="text-xs text-slate-400 text-right">
          {(data.footerDescription?.length || 0)}/{MAX_FOOTER_LENGTH} characters
        </div>
      </div>
    </div>
  );
};

export default BrandingSection;
