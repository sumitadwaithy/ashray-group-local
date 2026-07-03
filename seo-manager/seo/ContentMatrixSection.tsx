import React from "react";
import { ContentItem } from "../../types";

interface Props {
  items: ContentItem[];
  inventoryTab: "All" | "Property" | "Blog";
  setInventoryTab: (v: "All" | "Property" | "Blog") => void;
  onAutoFetch: () => void;
  isAutoFetching: boolean;
}

const ContentMatrixSection: React.FC<Props> = ({
  items,
  inventoryTab,
  setInventoryTab,
  onAutoFetch,
  isAutoFetching
}) => {
  const filtered = items.filter(
    i => inventoryTab === "All" || i.type === inventoryTab
  );

  return (
     <div className="glass-panel rounded-2xl border border-slate-100 shadow-sm bg-white mb-6">
          <div className="p-6 border-b border-slate-100 flex flex-col xl:flex-row xl:items-center justify-between gap-6">
            <div>
              <h4 className="text-xl font-bold text-slate-900 uppercase mb-1">CONTENT INDEX MATRIX</h4>
              <p className="text-slate-500 text-xs">Unified inventory manager for property listings and organic blog architectures.</p>
            </div>
            
            <div className="flex flex-col items-end gap-4">

           {/* Trigger FIRST */}
           <button 
             onClick={onAutoFetch}
             disabled={isAutoFetching}
              className={`flex items-center gap-3 h-10 px-5 rounded-lg text-[11px] font-black uppercase tracking-[0.25em] transition-all ${
               isAutoFetching
                 ? 'bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200'
                 : 'bg-indigo-600 text-white hover:bg-black shadow-xl shadow-indigo-200 active:scale-95'
             }`}
           >
             <svg className={`w-5 h-5 ${isAutoFetching ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
             </svg>
             {isAutoFetching ? 'Scanning Assets...' : 'Trigger AI Auto-Fetch'}
           </button>

           {/* Tabs SECOND */}
           <div className="flex items-center gap-2 p-1 bg-white rounded-xl border border-slate-200">
             {(['All', 'Property', 'Blog'] as const).map((t) => (
               <button
                 key={t}
                 onClick={() => setInventoryTab(t)}
                 className={`px-6 py-2 rounded-lg text-[11px] font-black uppercase tracking-[0.25em] transition-all ${
                   inventoryTab === t
                     ? 'bg-indigo-600 text-white shadow-md'
                     : 'text-slate-500 hover:text-indigo-600'
                 }`}
               >
                 {t === 'All' ? 'Everything' : t + 's'}
               </button>
             ))}
           </div>
         </div>
        </div>
          
          <div className="w-full">
            <table className="w-full text-left table-fixed">
              <thead className="bg-slate-50 border-b border-slate-100">
                <tr>
                  <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-[0.3em]">Resource Name</th>
                  <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-[0.3em]">Category</th>
                  <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-[0.3em]">SEO Score</th>
                  <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-[0.3em]">Last Crawled</th>
                  <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-[0.3em]">Status</th>
                  <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {filtered.map((item, idx) => (
                  <tr key={item.id} className="hover:bg-slate-50/50 transition-all group animate-in" style={{ animationDelay: `${idx * 40}ms` }}>
                    <td className="px-6 py-4">
                      <div className="flex flex-col min-w-0">
                        <span className="font-semibold text-slate-900 text-sm leading-tight group-hover:text-indigo-600 transition-colors truncate">{item.title}</span>
                        <span className="text-[11px] text-slate-400 font-mono truncate">{item.url}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-6 py-2.5 rounded-[1rem] text-[10px] font-black uppercase tracking-[0.2em] border shadow-sm ${
                        item.type === 'Property' ? 'bg-indigo-50 text-indigo-600 border-indigo-100' : 'bg-emerald-50 text-emerald-600 border-emerald-100'
                      }`}>
                        {item.type}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-5">
                         <div className="w-44 h-3.5 bg-slate-100 rounded-full overflow-hidden shadow-inner">
                            <div 
                              className={`h-full transition-all duration-[3000ms] ${
                                item.seoHealth > 80 ? 'bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)]' : 
                                item.seoHealth > 40 ? 'bg-amber-500' : 'bg-rose-500'
                              }`}
                              style={{ width: `${item.seoHealth}%` }}
                            ></div>
                         </div>
                         <span className="text-[14px] font-black text-slate-800">{item.seoHealth}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-[13px] text-slate-500 font-black font-mono tracking-tighter uppercase">{item.lastFetched}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-[0.15em] border ${
                        item.status === 'Optimized' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 'bg-slate-50 text-slate-400 border-slate-100'
                      }`}>
                        <div className={`w-2.5 h-2.5 rounded-full ${item.status === 'Optimized' ? 'bg-emerald-500 animate-pulse' : 'bg-slate-300'}`}></div>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="p-4 text-slate-400 hover:text-indigo-600 hover:bg-white rounded-[1.5rem] transition-all shadow-sm border border-slate-50 bg-slate-50/50 active:scale-90">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"></path></svg>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
  );
};

export default ContentMatrixSection;