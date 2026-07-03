import React, { useMemo } from 'react';
import { PublishStatus, BlogPost } from '../../types';

interface PublishingPanelProps {
  status: PublishStatus;
  publishDate?: string;
  categories?: string[];
  visibility?: BlogPost['visibility'];
  pageType?: BlogPost['pageType'];
  editorType?: 'blog' | 'legal';
  onUpdate: (data: Partial<BlogPost>) => void;
  onSave: () => void;
}

const DEFAULT_VISIBILITY = {
  showOnBlogPage: true,
  showOnHome: false,
  featuredOnHome: false
};

const CATEGORY_OPTIONS = [
  "Market Trends",
  "Investment",
  "Real Estate",
  "Buyer Guide",
  "Company News"
];

type LegalPageType =
  | 'privacy'
  | 'terms'
  | 'refund'
  | 'cookies'
  | 'disclaimer'
  | 'about';

const LEGAL_PAGE_LABELS: Record<LegalPageType, string> = {
  privacy: 'Privacy Policy',
  terms: 'Terms & Conditions',
  refund: 'Refund Policy',
  cookies: 'Cookie Policy',
  disclaimer: 'Disclaimer',
  about: 'About Us'
};

const LEGAL_PAGE_OPTIONS: LegalPageType[] = [
  'privacy',
  'terms',
  'refund',
  'cookies',
  'disclaimer',
  'about'
];

const PublishingPanel: React.FC<PublishingPanelProps> = ({
  status,
  publishDate,
  categories,
  visibility = DEFAULT_VISIBILITY,
  pageType,
  editorType = 'blog',
  onUpdate,
  onSave
}) => {

  const selectedCategory = useMemo(() => {
  if (!categories || categories.length === 0) return "";
  return categories[0];
}, [categories]);

  const getStatusColor = () => {
    switch (status) {
      case PublishStatus.PUBLISHED:
        return 'bg-emerald-50 text-emerald-600 border-emerald-100';
      case PublishStatus.SCHEDULED:
        return 'bg-amber-50 text-amber-600 border-amber-100';
      default:
        return 'bg-red-50 text-red-600 border-red-100';
    }
  };

  const formatForInput = (date?: string) => {
    if (!date) return '';
    const d = new Date(date);
    return d.toISOString().slice(0, 16);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

      <div className="px-5 py-3 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
        <h3 className="text-[11px] font-bold text-slate-700 uppercase tracking-wider">
          Publishing
        </h3>
        <div className={`px-2 py-0.5 rounded text-[9px] font-bold border ${getStatusColor()}`}>
          {status.toUpperCase()}
        </div>
      </div>

      <div className="p-5 space-y-5">

        {/* Status */}
        <div>
          <label className="text-xs font-bold text-slate-500 uppercase">Status</label>
          <select
            value={status}
            onChange={(e) => onUpdate({ status: e.target.value as PublishStatus })}
            className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm mt-1"
          >
            {Object.values(PublishStatus).map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        {pageType && (
          <div className="text-[11px] font-bold text-purple-600 bg-purple-50 border border-purple-100 px-3 py-2 rounded-lg">
            Legal Page • {pageType.toUpperCase()}
          </div>
        )}

        {/* Category */}
        {editorType === 'legal' ? (
          <div>
            <label className="text-xs font-bold text-slate-500 uppercase">Legal Page</label>
            <select
              value={pageType ?? ''}
              onChange={(e) => {
  const type = (e.target.value || undefined) as BlogPost['pageType'];

  onUpdate({
  pageType: type,
  slug: type ?? undefined
});
}}

              className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm mt-1"
            >
              <option value="">Select legal page</option>
              {LEGAL_PAGE_OPTIONS.map(p => (
                <option key={p} value={p}>
                    {LEGAL_PAGE_LABELS[p]}
                </option>
              ))}
            </select>
          </div>
        ) : (
          <div>
            <label className="text-xs font-bold text-slate-500 uppercase">Category</label>
            <select
              value={selectedCategory}
              onChange={(e) =>
                onUpdate({
                  categories: [e.target.value]
                })
              }
              className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm mt-1"
            >
              <option value="">Select category</option>
              {CATEGORY_OPTIONS.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        )}

        {/* Visibility */}
        {editorType !== 'legal' && (
          <div className="space-y-3">
            <label className="flex items-center gap-2 text-sm font-medium">
              <input
                type="checkbox"
                checked={visibility?.showOnBlogPage ?? true}
                onChange={(e) =>
                  onUpdate({
                    visibility: { ...visibility, showOnBlogPage: e.target.checked }
                  })
                }
              />
              Show on Blog Page
            </label>

            <label className="flex items-center gap-2 text-sm font-medium">
              <input
               type="checkbox"
                checked={visibility?.featuredOnHome ?? false}
                onChange={(e) =>
                  onUpdate({
                    visibility: { ...visibility, featuredOnHome: e.target.checked }
                  })
                }
              />
              Featured on Home
            </label>
          </div>
        )}

        {/* Schedule */}
        <div>
          <label className="text-xs font-bold text-slate-500 uppercase">Schedule</label>
          <input
            type="datetime-local"
            value={formatForInput(publishDate)}
            onChange={(e) => onUpdate({ publishDate: e.target.value })}
            className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm mt-1"
          />
        </div>

        <button
          onClick={onSave}
          className="w-full bg-slate-900 hover:bg-red-600 text-white font-bold py-3 rounded-xl transition-all"
        >
          Update Article
        </button>

      </div>
    </div>
  );
};

export default PublishingPanel;