
import React, { useState, useMemo } from 'react';
import { PostTable } from './blocks/PostTable';
import { Button } from './blocks/Button';
import { PostStatus } from '../types';
import { ICONS } from '../constants';
import { Post } from '../types';

interface BlogManagerProps {
  posts: Post[];
  trashCount: number;
  onCreate: () => void;
  onEdit: (id: string) => void;
  onQuickEdit: (id: string) => void;
  onTrash: (ids: string[]) => void;
  onView: (id: string) => void;
  onOpenTrash: () => void;
  onOpenLegal: () => void;
}

const BlogManager: React.FC<BlogManagerProps> = ({
  posts,
  trashCount,
  onCreate,
  onEdit,
  onQuickEdit,
  onTrash,
  onView,
  onOpenTrash,
  onOpenLegal
}) => {
  const [currentTab, setCurrentTab] = useState<PostStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [bulkAction, setBulkAction] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [dateFilter, setDateFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  const tabs: { id: PostStatus | 'trash'; label: string; count: number }[] = [
    { id: 'all', label: 'All', count: posts.length },
    { id: 'mine', label: 'Mine', count: posts.filter(p => p.author === "Admin").length },
    { id: 'published', label: 'Published', count: posts.filter(p => p.status === 'published').length },
    { id: 'drafts', label: 'Drafts', count: posts.filter(p => p.status === 'drafts').length },
    { id: 'private', label: 'Private', count: posts.filter(p => p.status === 'private').length },
    { id: 'cornerstone', label: 'Cornerstone content', count: 0 },
    { id: 'trash', label: 'Trash', count: trashCount }
  ];


  const filteredPosts = useMemo(() => {
  return posts
    .filter(p => !("pageType" in p && p.pageType)) // ⭐ remove legal pages
    .filter(post => {
    if (currentTab === 'trash') return false;

    const matchesTab =
      currentTab === 'all' || post.status === currentTab;

    const matchesSearch = post.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());

    /* DATE FILTER */
    let matchesDate = true;
    if (dateFilter !== 'all') {
      const days = Number(dateFilter);
      const postDate = new Date(post.date).getTime();
      const cutoff = Date.now() - days * 86400000;
      matchesDate = postDate >= cutoff;
    }

    /* CATEGORY FILTER */
    const matchesCategory =
      categoryFilter === 'all' ||
      (post.categories || []).includes(categoryFilter);

    return matchesTab && matchesSearch && matchesDate && matchesCategory;
  });
}, [posts, currentTab, searchQuery, dateFilter, categoryFilter]);

  // Refined select classes for high-quality dashboard look
  const selectClasses = "text-sm text-slate-700 border border-slate-300 rounded px-3 py-1.5 focus:border-red-500 focus:ring-2 focus:ring-red-500/20 outline-none bg-white cursor-pointer hover:border-slate-400 transition-all h-9 min-w-[140px]";

  return (
    <div className="w-full">
          {/* Main Header & New Post Button */}
          <div className="flex items-center gap-5 mb-6 max-sm:flex-col max-sm:items-start max-sm:gap-3">
            <h1 className="text-3xl font-light text-slate-900 tracking-tight max-sm:text-2xl">Posts</h1>
            <Button 
              variant="secondary" 
              size="sm" 
              onClick={onCreate}
              className="font-bold px-4 h-8 border-red-500/30 text-red-600 hover:bg-red-50 hover:border-red-500 text-[11px] uppercase tracking-wider rounded transition-all active:scale-95 shadow-sm"
            >
             Add New
            </Button>
          </div>

          {/* Status Filters - Tab style */}
          <div className="flex items-center text-[13px] mb-6 border-b border-slate-300/50 pb-1 max-sm:flex-col max-sm:items-stretch max-sm:gap-3 max-sm:pb-3">

  <div className="flex items-center flex-wrap max-sm:gap-x-3 max-sm:gap-y-1">
    {tabs.map((tab, idx) => (
      <React.Fragment key={tab.id}>
        <button
          onClick={() => {
            if (tab.id === 'trash') {
              onOpenTrash();
              return;
            }
            setCurrentTab(tab.id as PostStatus);
          }}
          className={`relative py-2 px-1 hover:text-red-600 transition-all font-medium ${
            currentTab === tab.id
              ? 'text-slate-950 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-red-600 after:rounded-full'
              : 'text-red-600/80'
          }`}
        >
          {tab.label}{' '}
          <span className="text-slate-400 font-normal text-xs ml-0.5">
            ({tab.count})
          </span>
        </button>

        {idx < tabs.length - 1 && (
          <span className="mx-3 text-slate-300 pointer-events-none max-sm:hidden">|</span>
        )}
      </React.Fragment>
    ))}
  </div>

  {/* RIGHT SIDE BUTTON */}
  <button
    onClick={onOpenLegal}
     className="ml-auto mr-6 bg-red-600 hover:bg-red-700 text-white text-[11px] font-bold px-4 py-1.5 rounded-lg transition-all max-sm:ml-0 max-sm:mr-0 max-sm:py-2"
  >
    Legal Pages
  </button>

</div>


          {/* Action Center */}
          <div className="bg-white rounded-t-xl border border-slate-200 shadow-sm p-4 space-y-4">

            {/* ROW 1 — Filters + Search */}
            <div className="flex items-center justify-between gap-4 flex-nowrap max-sm:flex-col max-sm:items-stretch">

              {/* LEFT SIDE */}
              <div className="flex items-center gap-2 flex-nowrap max-sm:grid max-sm:grid-cols-1">

                <select
                  className={`${selectClasses} min-w-[150px]`}
                  value={bulkAction}
                  onChange={(e) => setBulkAction(e.target.value)}
                >
                  <option value="">Bulk actions</option>
                  <option value="edit">Edit</option>
                  <option value="trash">Move to Trash</option>
                </select>

                <Button
  variant="outline"
  className="h-9 px-4 text-xs font-bold border-slate-300 text-slate-600"
  onClick={() => {
    if (!selectedIds.length) return;

    if (bulkAction === 'trash') {
      onTrash(selectedIds);
      setSelectedIds([]);
      setBulkAction('');
    }

    if (bulkAction === 'edit' && selectedIds.length === 1) {
      onEdit(selectedIds[0]);
    }
  }}
>
  Apply
</Button>

                <select
  className={selectClasses}
  value={dateFilter}
  onChange={(e) => setDateFilter(e.target.value)}
>
  <option value="all">All dates</option>
  <option value="7">Last 7 days</option>
  <option value="30">Last 30 days</option>
  <option value="365">Last year</option>
</select>

                <select
  className={selectClasses}
  value={categoryFilter}
  onChange={(e) => setCategoryFilter(e.target.value)}
>
  <option value="all">All Categories</option>
  {[...new Set(posts.flatMap(p => p.categories || []))].map(cat => (
    <option key={cat} value={cat}>{cat}</option>
  ))}
</select>

                <Button
  variant="outline"
  className="h-9 px-4 text-xs font-bold border-slate-300 text-slate-600"
  onClick={() => {
    setDateFilter(v => v);
    setCategoryFilter(v => v);
  }}
>
  Filter
</Button>

              </div>

              {/* RIGHT SIDE — Search */}
              <div className="flex items-center gap-2 shrink-0 max-sm:grid max-sm:grid-cols-1">

                <div className="relative max-sm:min-w-0">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                    {ICONS.Search}
                  </div>

                  <input
                    type="text"
                    placeholder="Search posts..."
                    className="w-56 pl-10 pr-4 h-9 text-sm border border-slate-300 rounded focus:border-red-500 focus:ring-2 focus:ring-red-500/10 outline-none bg-[#fafafa] max-sm:w-full"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>

                <Button
                  variant="primary"
                  className="h-9 px-4 text-xs font-bold bg-slate-800 text-white"
                >
                  Search Posts
                </Button>

              </div>
            </div>

            {/* ROW 2 — Items Summary & Pagination */}
            <div className="flex items-center justify-between text-[13px] max-sm:flex-col max-sm:items-stretch max-sm:gap-3">
              <div className="flex items-center gap-2 max-sm:flex-wrap">
                <span className="text-slate-500 font-semibold tracking-tight">
                  {tabs.find(t => t.id === currentTab)?.count ?? 0} items
                </span>
                {searchQuery && (
                  <span className="text-red-500 font-medium bg-red-50 px-2 py-0.5 rounded-full text-xs">
                    Searching: "{searchQuery}"
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1.5 max-sm:overflow-x-auto">
                <div className="flex items-center bg-white rounded-md border border-slate-200 overflow-hidden">
                  <button className="w-8 h-8 flex items-center justify-center text-slate-400" disabled>«</button>
                  <button className="w-8 h-8 flex items-center justify-center text-slate-400" disabled>‹</button>
                  <div className="flex items-center px-3 border-x border-slate-100 bg-slate-50/50">
                    <input
                      type="text"
                      value="1"
                      className="w-6 text-center text-sm font-bold text-slate-800 bg-transparent outline-none"
                      readOnly
                    />
                    <span className="text-slate-400 mx-1.5 font-light">of</span>
                    <span className="text-slate-600 font-bold">7</span>
                  </div>
                  <button className="w-8 h-8 flex items-center justify-center text-slate-600">›</button>
                  <button className="w-8 h-8 flex items-center justify-center text-slate-600">»</button>
                </div>
              </div>
            </div>

          </div>

            {/* Main Data Table */}
            <div className="border-t border-slate-100">
              <PostTable
                posts={filteredPosts}
                onEdit={onEdit}
                onQuickEdit={onQuickEdit}
                onTrash={onTrash}
                onView={onView}
                selectedIds={selectedIds}
                setSelectedIds={setSelectedIds}
              />
            </div>

          {/* Footer Toolbar - Consistent Placement */}
          <div className="mt-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <select className={selectClasses}>
                <option value="">Bulk actions</option>
                <option value="edit">Edit</option>
                <option value="trash">Move to Trash</option>
              </select>
              <Button variant="outline" className="h-9 px-4 text-xs font-bold border-slate-300 text-slate-600 bg-white hover:bg-slate-50 transition-all">
                Apply
              </Button>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="text-[12px] text-slate-400 font-medium">
                Page 1 of 7
              </div>
              <div className="text-[12px] text-slate-500 font-bold bg-white px-3 py-1.5 rounded border border-slate-200 shadow-sm">
                Showing {filteredPosts.length} posts
              </div>
            </div>
          </div>
        </div>
  );
};

export default BlogManager;
