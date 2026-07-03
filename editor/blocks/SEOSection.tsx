import React from 'react';
import { SEOData } from '../../types';

interface SEOSectionProps {
  seo: SEOData;
  onUpdate: (seo: Partial<SEOData>) => void;
  onAutoFetch: () => void;
  isFetching: boolean;
}

const SEOSection: React.FC<SEOSectionProps> = ({
  seo,
  onUpdate,
  onAutoFetch,
  isFetching
}) => {

  const metaTitle = seo.metaTitle ?? '';
  const metaDescription = seo.metaDescription ?? '';
  const keywords = seo.keywords ?? [];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

      <div className="px-5 py-3 border-b border-slate-100 bg-slate-50/50 flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <span className="material-icons-outlined text-slate-400 text-sm">search</span>
          <h3 className="text-[11px] font-bold text-slate-700 uppercase tracking-wider">
            SEO Optimization
          </h3>
        </div>

        <button
          onClick={onAutoFetch}
          disabled={isFetching}
          className={`text-[9px] font-bold px-3 py-2 rounded-xl border transition-all flex items-center justify-center gap-2 w-full ${
            isFetching
              ? 'bg-slate-100 text-slate-400 border-slate-200'
              : 'bg-red-50 border-red-100 text-red-600 hover:bg-red-600 hover:text-white'
          }`}
        >
          {isFetching ? 'Analyzing...' : 'Auto-Generate Meta'}
        </button>
      </div>

      <div className="p-5 space-y-5">

        {/* Title */}
        <div>
          <div className="flex justify-between text-[9px] font-bold">
            <span>SEO Title</span>
            <span className={metaTitle.length > 60 ? 'text-red-500' : 'text-emerald-500'}>
              {metaTitle.length}/60
            </span>
          </div>

          <input
            type="text"
            value={metaTitle}
            onChange={(e) => onUpdate({ metaTitle: e.target.value })}
            className="w-full px-3 py-2 bg-slate-50 border rounded-xl text-xs"
          />
        </div>

        {/* Description */}
        <div>
          <div className="flex justify-between text-[9px] font-bold">
            <span>Description</span>
            <span className={metaDescription.length > 160 ? 'text-red-500' : 'text-emerald-500'}>
              {metaDescription.length}/160
            </span>
          </div>

          <textarea
            value={metaDescription}
            onChange={(e) => onUpdate({ metaDescription: e.target.value })}
            rows={3}
            className="w-full px-3 py-2 bg-slate-50 border rounded-xl text-xs"
          />
        </div>

        {/* Keywords */}
        <div>
          <h5 className="text-[9px] font-bold mb-2">Focus Keywords</h5>

          {keywords.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {keywords.map((kw, i) => (
                <span key={i} className="px-2 py-1 bg-slate-100 rounded text-[10px]">
                  {kw}
                </span>
              ))}
            </div>
          ) : (
            <span className="text-[10px] text-slate-400">No keywords generated</span>
          )}
        </div>

      </div>
    </div>
  );
};

export default SEOSection;