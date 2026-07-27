import React from 'react';
import { SeoMetadata } from '../../types';

interface SEOSectionProps {
  seo: SeoMetadata;
  onUpdate: (seo: Partial<SeoMetadata>) => void;
  onAutoFetch: () => void;
  isFetching: boolean;
}

const SectionHeader: React.FC<{ icon: string; title: string }> = ({ icon, title }) => (
  <div className="flex items-center gap-2 mb-3">
    <span className="material-icons-outlined text-slate-400 text-sm">{icon}</span>
    <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{title}</h4>
  </div>
);

const Field: React.FC<{
  label: string;
  value: string;
  onChange: (v: string) => void;
  multiline?: boolean;
  maxLength?: number;
  placeholder?: string;
}> = ({ label, value, onChange, multiline, maxLength, placeholder }) => (
  <div>
    <div className="flex justify-between text-[9px] font-bold mb-1">
      <span>{label}</span>
      {maxLength && (
        <span className={value.length > maxLength ? 'text-red-500' : 'text-emerald-500'}>
          {value.length}/{maxLength}
        </span>
      )}
    </div>
    {multiline ? (
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={3}
        className="w-full px-3 py-2 bg-slate-50 border rounded-xl text-xs"
        placeholder={placeholder}
      />
    ) : (
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2 bg-slate-50 border rounded-xl text-xs"
        placeholder={placeholder}
      />
    )}
  </div>
);

const KeywordEditor: React.FC<{
  keywords: string[];
  onChange: (k: string[]) => void;
}> = ({ keywords, onChange }) => (
  <div>
    <h5 className="text-[9px] font-bold mb-2">Focus Keywords</h5>
    <div className="flex gap-2 mb-2">
      <input
        type="text"
        placeholder="Add keyword (press Enter)"
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            const val = e.currentTarget.value.trim();
            if (val && !keywords.includes(val)) {
              onChange([...keywords, val]);
              e.currentTarget.value = '';
            }
          }
        }}
        className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-red-500"
      />
    </div>
    {keywords.length > 0 ? (
      <div className="flex flex-wrap gap-1.5">
        {keywords.map((kw, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-100 border border-slate-200 rounded-lg text-[10px] text-slate-700 font-medium group hover:bg-red-50 hover:border-red-200 hover:text-red-600 transition-colors"
          >
            {kw}
            <button
              type="button"
              onClick={() => onChange(keywords.filter((_, idx) => idx !== i))}
              className="text-slate-400 hover:text-red-600 ml-0.5"
              title="Remove keyword"
            >
              ×
            </button>
          </span>
        ))}
      </div>
    ) : (
      <span className="text-[10px] text-slate-400">No keywords added yet</span>
    )}
  </div>
);

const SeoSnippet: React.FC<{ seo: SeoMetadata }> = ({ seo }) => {
  const title = seo.metaTitle || 'Page Title';
  const desc = seo.metaDescription || 'Meta description will appear here...';
  const url = seo.canonicalUrl || 'https://example.com/page';
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-3 space-y-1">
      <div className="text-[10px] text-green-700 truncate">{url}</div>
      <div className="text-[13px] text-blue-800 font-medium leading-tight truncate">{title}</div>
      <div className="text-[11px] text-slate-600 leading-tight line-clamp-2">{desc}</div>
    </div>
  );
};

const SEOSection: React.FC<SEOSectionProps> = ({
  seo,
  onUpdate,
  onAutoFetch,
  isFetching
}) => {
  const s = {
    metaTitle: seo?.metaTitle ?? '',
    metaDescription: seo?.metaDescription ?? '',
    canonicalUrl: seo?.canonicalUrl ?? '',
    robots: seo?.robots ?? '',
    focusKeywords: seo?.focusKeywords ?? [],
    ogTitle: seo?.ogTitle ?? '',
    ogDescription: seo?.ogDescription ?? '',
    ogImage: seo?.ogImage ?? '',
    twitterCard: seo?.twitterCard ?? '',
    twitterTitle: seo?.twitterTitle ?? '',
    twitterDescription: seo?.twitterDescription ?? '',
    twitterImage: seo?.twitterImage ?? '',
    structuredData: seo?.structuredData ?? '',
    noIndex: seo?.noIndex ?? false,
    noFollow: seo?.noFollow ?? false,
  };

  const update = (partial: Partial<SeoMetadata>) => onUpdate(partial);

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

      <div className="p-5 space-y-6">

        {/* SERP Preview */}
        <SeoSnippet seo={s as SeoMetadata} />

        {/* ============ GENERAL SEO ============ */}
        <div>
          <SectionHeader icon="travel_explore" title="General SEO" />
          <div className="space-y-4">
            <Field label="Meta Title" value={s.metaTitle} onChange={(v) => update({ metaTitle: v })} maxLength={60} placeholder="Page title for search results" />
            <Field label="Meta Description" value={s.metaDescription} onChange={(v) => update({ metaDescription: v })} multiline maxLength={160} placeholder="Brief description for search results" />
            <Field label="Canonical URL" value={s.canonicalUrl} onChange={(v) => update({ canonicalUrl: v })} placeholder="https://example.com/page" />
            <KeywordEditor keywords={s.focusKeywords} onChange={(v) => update({ focusKeywords: v })} />

            {/* Robots / NoIndex NoFollow */}
            <div>
              <h5 className="text-[9px] font-bold mb-2">Robots</h5>
              <div className="flex gap-4">
                <label className="flex items-center gap-2 text-xs">
                  <input
                    type="checkbox"
                    checked={s.noIndex}
                    onChange={(e) => {
                      const noIdx = e.target.checked;
                      const parts = (s.robots || 'index,follow').split(',').map(p => p.trim());
                      const idx = noIdx ? 'noindex' : 'index';
                      const fol = parts[1] || 'follow';
                      update({
                        noIndex: noIdx,
                        robots: `${idx},${fol}`
                      });
                    }}
                    className="rounded"
                  />
                  NoIndex
                </label>
                <label className="flex items-center gap-2 text-xs">
                  <input
                    type="checkbox"
                    checked={s.noFollow}
                    onChange={(e) => {
                      const noFol = e.target.checked;
                      const parts = (s.robots || 'index,follow').split(',').map(p => p.trim());
                      const idx = parts[0] || 'index';
                      const fol = noFol ? 'nofollow' : 'follow';
                      update({
                        noFollow: noFol,
                        robots: `${idx},${fol}`
                      });
                    }}
                    className="rounded"
                  />
                  NoFollow
                </label>
              </div>
              <input
                type="text"
                value={s.robots}
                onChange={(v) => {
                  const val = v.target.value;
                  const parts = val.split(',').map(p => p.trim());
                  update({
                    robots: val,
                    noIndex: parts[0] === 'noindex',
                    noFollow: parts[1] === 'nofollow',
                  });
                }}
                className="w-full px-3 py-1.5 mt-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                placeholder="index,follow"
              />
            </div>
          </div>
        </div>

        {/* ============ OPEN GRAPH ============ */}
        <div>
          <SectionHeader icon="share" title="Open Graph" />
          <div className="space-y-4">
            <Field label="OG Title" value={s.ogTitle} onChange={(v) => update({ ogTitle: v })} placeholder="Title shared on social media" />
            <Field label="OG Description" value={s.ogDescription} onChange={(v) => update({ ogDescription: v })} multiline placeholder="Description shared on social media" />
            <Field label="OG Image URL" value={s.ogImage} onChange={(v) => update({ ogImage: v })} placeholder="https://example.com/image.jpg" />
          </div>
        </div>

        {/* ============ TWITTER ============ */}
        <div>
          <SectionHeader icon="alternate_email" title="Twitter Card" />
          <div className="space-y-4">
            <div>
              <h5 className="text-[9px] font-bold mb-1">Card Type</h5>
              <select
                value={s.twitterCard}
                onChange={(e) => update({ twitterCard: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border rounded-xl text-xs"
              >
                <option value="summary">Summary</option>
                <option value="summary_large_image">Summary Large Image</option>
                <option value="app">App</option>
                <option value="player">Player</option>
              </select>
            </div>
            <Field label="Twitter Title" value={s.twitterTitle} onChange={(v) => update({ twitterTitle: v })} placeholder="Title for Twitter card" />
            <Field label="Twitter Description" value={s.twitterDescription} onChange={(v) => update({ twitterDescription: v })} multiline placeholder="Description for Twitter card" />
            <Field label="Twitter Image URL" value={s.twitterImage} onChange={(v) => update({ twitterImage: v })} placeholder="https://example.com/twitter-image.jpg" />
          </div>
        </div>

        {/* ============ STRUCTURED DATA ============ */}
        <div>
          <SectionHeader icon="data_object" title="Structured Data (JSON-LD)" />
          <div className="space-y-4">
            <textarea
              value={s.structuredData}
              onChange={(e) => update({ structuredData: e.target.value })}
              rows={8}
              className="w-full px-3 py-2 bg-slate-50 border rounded-xl text-xs font-mono"
              placeholder='{"@context": "https://schema.org", ...}'
            />
            {s.structuredData && (
              <div className="text-[10px] text-slate-500">
                {(() => {
                  try {
                    JSON.parse(s.structuredData);
                    return <span className="text-emerald-600">Valid JSON</span>;
                  } catch {
                    return <span className="text-red-500">Invalid JSON</span>;
                  }
                })()}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default SEOSection;