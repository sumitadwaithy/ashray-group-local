import React, { useState, useMemo } from 'react';
import { PostTable } from './blocks/PostTable';
import { Button } from './blocks/Button';
import { Post } from '../types';
import { ICONS } from '../constants';

interface LegalPagesManagerProps {
  pages: Post[];
  trashCount: number;
  onOpenTrash: () => void;
  onCreate: () => void;
  onEdit: (id: string) => void;
  onQuickEdit: (id: string) => void;
  onTrash: (ids: string[]) => void;
  onBack: () => void;
  onView: (id: string) => void;
}

const LegalPagesManager: React.FC<LegalPagesManagerProps> = ({
  pages,
  trashCount,
  onOpenTrash,
  onCreate,
  onEdit,
  onQuickEdit,
  onTrash,
  onBack,
  onView
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const [bulkAction, setBulkAction] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const filteredPages = useMemo(() => {
    return pages.filter(p =>
      p.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [pages, searchQuery]);

  const selectClasses =
    "text-sm text-slate-700 border border-slate-300 rounded px-3 py-1.5 focus:border-red-500 focus:ring-2 focus:ring-red-500/20 outline-none bg-white cursor-pointer hover:border-slate-400 transition-all h-9 min-w-[140px]";

  // ⭐ FIX — open legal pages by pageType (not id)

const handleEdit = (id: string) => {
  const page = pages.find(p => p.id === id);
  if (!page) return;

  const pageType = (page as any).pageType;

  if (pageType) {
    onEdit(`legal_${pageType}`);
    return;
  }

  onEdit(id);
};

const handleQuickEdit = (id: string) => {
  const page = pages.find(p => p.id === id);
  if (!page) return;

  const pageType = (page as any).pageType;

  if (pageType) {
    onQuickEdit(`legal_${pageType}`);
    return;
  }

  onQuickEdit(id);
};

  return (
    <div className="w-full">

      {/* Back */}
      <button
        onClick={onBack}
        className="text-sm text-gray-500 hover:text-red-600 mb-4"
      >
        ← Back to Blog Manager
      </button>

      {/* Header */}
      <div className="flex items-center justify-between mb-5 max-sm:flex-col max-sm:items-stretch max-sm:gap-3">

        <div className="flex items-center gap-4 max-sm:flex-col max-sm:items-start max-sm:gap-3">
          <h1 className="text-3xl font-light text-slate-900 tracking-tight max-sm:text-2xl">
            Pages
          </h1>

          {/* Add + Trash group */}
          <div className="flex items-center gap-2">

            <Button
              variant="secondary"
              size="sm"
              onClick={onCreate}
              className="font-bold px-4 h-8 border-red-500/30 text-red-600 hover:bg-red-50 hover:border-red-500 text-[11px] uppercase tracking-wider rounded transition-all active:scale-95 shadow-sm"
            >
              Add New
            </Button>

            <button
              onClick={onOpenTrash}
              className="h-8 px-3 text-xs font-bold rounded border border-slate-300 bg-white hover:bg-slate-50 transition flex items-center gap-1"
            >
              Trash
              <span className="px-1.5 py-0.5 text-[10px] rounded bg-slate-100 border">
                {trashCount}
              </span>
            </button>

          </div>
        </div>

        {/* Items count (top right like WP) */}
        <div className="text-xs text-slate-400 font-semibold">
          {filteredPages.length} items
        </div>
      </div>

      {/* Action Bar */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 space-y-4">

        <div className="flex items-center justify-between gap-4 max-sm:flex-col max-sm:items-stretch">

          {/* Bulk */}
          <div className="flex items-center gap-2 max-sm:grid max-sm:grid-cols-1">
            <select
              value={bulkAction}
              onChange={(e) => setBulkAction(e.target.value)}
              className={selectClasses}
            >
              <option value="">Bulk actions</option>
              <option value="trash">Move to Trash</option>
            </select>

            <Button
  variant="outline"
  className="h-9 px-4 text-xs font-bold border-slate-300 text-slate-600"
  onClick={() => {
    if (bulkAction === 'trash' && selectedIds.length) {
      onTrash(selectedIds);
      setSelectedIds([]);
      setBulkAction('');
    }
  }}
>
  Apply
</Button>
          </div>

          {/* Search */}
          <div className="flex items-center gap-2 max-sm:grid max-sm:grid-cols-1">

            <div className="relative max-sm:min-w-0">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                {ICONS.Search}
              </div>

              <input
                type="text"
                placeholder="Search pages..."
                className="w-60 pl-10 pr-4 h-9 text-sm border border-slate-300 rounded focus:border-red-500 focus:ring-2 focus:ring-red-500/10 outline-none bg-[#fafafa] max-sm:w-full"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <Button
              variant="primary"
              className="h-9 px-4 text-xs font-bold bg-slate-800 text-white"
            >
              Search
            </Button>

          </div>
        </div>
      </div>

      {/* Table */}
      <div className="border-t border-slate-100 mt-3">
        <PostTable
          posts={filteredPages}
          onEdit={handleEdit}
          onQuickEdit={handleQuickEdit}
          onTrash={onTrash}
          onView={onView}
          selectedIds={selectedIds}
          setSelectedIds={setSelectedIds}
        />
      </div>
    </div>
  );
};

export default LegalPagesManager;
