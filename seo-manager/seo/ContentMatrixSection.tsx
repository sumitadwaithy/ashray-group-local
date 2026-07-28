import React, { useCallback, useEffect, useLayoutEffect, useRef, useState, useMemo } from "react";
import { createPortal } from "react-dom";
import { ContentItem, BlogPost, Property } from "../../types";
import {
  Search,
  RefreshCw,
  ExternalLink,
  Eye,
  Copy,
  Download,
  MoreVertical,
  Globe,
  Clock,
  Layers,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Sparkles,
  ArrowUpDown,
  Filter,
  Check,
  Zap,
  Info,
  X,
  PenLine,
  FileSearch,
  ListChecks,
  BugPlay,
  Trash2
} from "lucide-react";
import SeoSettingsModal from "./SeoSettingsModal";
import ValidateSeoModal from "./ValidateSeoModal";
import SeoIssueExplainer from "./SeoIssueExplainer";
import SeoDetailsPanel from "./SeoDetailsPanel";

interface Props {
  items: ContentItem[];
  inventoryTab: string;
  setInventoryTab: (v: string) => void;
  onAutoFetch: () => void;
  isAutoFetching: boolean;
  inventoryCategories?: { id: string; label: string; count: number }[];
  onRefreshItem?: (item: ContentItem) => Promise<void> | void;
  onRemoveItem?: (item: ContentItem) => void;
  onUpdateKeywords?: (itemId: string, keywords: string[]) => void;
  onSaveSeoSettings?: (contentId: string, contentType: string, seo: Record<string, any>) => void;
  onValidateComplete?: (itemId: string, payload: { status: string; score: number; validation: any }) => void;
  blogs: BlogPost[];
  properties: Property[];
}

const CATEGORY_STYLES: Record<string, { bg: string; text: string; border: string }> = {
  marketing: { bg: 'bg-indigo-50', text: 'text-indigo-700', border: 'border-indigo-200/60' },
  property: { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200/60' },
  blog: { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200/60' },
  legal: { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200/60' },
  search: { bg: 'bg-cyan-50', text: 'text-cyan-700', border: 'border-cyan-200/60' },
  account: { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200/60' },
  admin: { bg: 'bg-slate-100', text: 'text-slate-700', border: 'border-slate-200' },
  system: { bg: 'bg-zinc-100', text: 'text-zinc-700', border: 'border-zinc-200' },
};

const DEFAULT_CATEGORY_STYLE = { bg: 'bg-indigo-50', text: 'text-indigo-700', border: 'border-indigo-200/60' };

const STATUS_CONFIG: Record<string, { bg: string; text: string; border: string; dot: string; icon: React.ReactNode }> = {
  Healthy: {
    bg: 'bg-emerald-50',
    text: 'text-emerald-700',
    border: 'border-emerald-200/80',
    dot: 'bg-emerald-500 animate-pulse',
    icon: <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
  },
  Good: {
    bg: 'bg-blue-50',
    text: 'text-blue-700',
    border: 'border-blue-200/80',
    dot: 'bg-blue-500',
    icon: <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
  },
  'Needs Attention': {
    bg: 'bg-amber-50',
    text: 'text-amber-800',
    border: 'border-amber-200/80',
    dot: 'bg-amber-500',
    icon: <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
  },
  Critical: {
    bg: 'bg-rose-50',
    text: 'text-rose-700',
    border: 'border-rose-200/80',
    dot: 'bg-rose-500',
    icon: <XCircle className="w-3.5 h-3.5 text-rose-600" />
  },
  'Not Validated': {
    bg: 'bg-slate-100',
    text: 'text-slate-600',
    border: 'border-slate-200',
    dot: 'bg-slate-400',
    icon: <Clock className="w-3.5 h-3.5 text-slate-400" />
  },
  Optimized: {
    bg: 'bg-emerald-50',
    text: 'text-emerald-700',
    border: 'border-emerald-200/80',
    dot: 'bg-emerald-500 animate-pulse',
    icon: <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
  },
  'Missing Meta Description': {
    bg: 'bg-amber-50',
    text: 'text-amber-800',
    border: 'border-amber-200/80',
    dot: 'bg-amber-500',
    icon: <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
  },
  'Missing H1': {
    bg: 'bg-amber-50',
    text: 'text-amber-800',
    border: 'border-amber-200/80',
    dot: 'bg-amber-500',
    icon: <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
  },
  'Missing Description': {
    bg: 'bg-amber-50',
    text: 'text-amber-800',
    border: 'border-amber-200/80',
    dot: 'bg-amber-500',
    icon: <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
  },
  'Canonical Missing': {
    bg: 'bg-amber-50',
    text: 'text-amber-800',
    border: 'border-amber-200/80',
    dot: 'bg-amber-500',
    icon: <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
  },
  'Duplicate Title': {
    bg: 'bg-orange-50',
    text: 'text-orange-800',
    border: 'border-orange-200/80',
    dot: 'bg-orange-500',
    icon: <AlertTriangle className="w-3.5 h-3.5 text-orange-600" />
  },
  'Metadata Mismatch': {
    bg: 'bg-orange-50',
    text: 'text-orange-800',
    border: 'border-orange-200/80',
    dot: 'bg-orange-500',
    icon: <AlertTriangle className="w-3.5 h-3.5 text-orange-600" />
  },
  'Robots Issue': {
    bg: 'bg-amber-50',
    text: 'text-amber-800',
    border: 'border-amber-200/80',
    dot: 'bg-amber-500',
    icon: <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
  },
  'Social Metadata Issue': {
    bg: 'bg-amber-50',
    text: 'text-amber-800',
    border: 'border-amber-200/80',
    dot: 'bg-amber-500',
    icon: <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
  },
  'Focus Keyword Missing': {
    bg: 'bg-amber-50',
    text: 'text-amber-800',
    border: 'border-amber-200/80',
    dot: 'bg-amber-500',
    icon: <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
  },
  'Needs Review': {
    bg: 'bg-amber-50',
    text: 'text-amber-800',
    border: 'border-amber-200/80',
    dot: 'bg-amber-500',
    icon: <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
  },
  '404': {
    bg: 'bg-rose-50',
    text: 'text-rose-700',
    border: 'border-rose-200/80',
    dot: 'bg-rose-500',
    icon: <XCircle className="w-3.5 h-3.5 text-rose-600" />
  },
  Noindex: {
    bg: 'bg-slate-100',
    text: 'text-slate-700',
    border: 'border-slate-200',
    dot: 'bg-slate-400',
    icon: <Info className="w-3.5 h-3.5 text-slate-500" />
  },
  Pending: {
    bg: 'bg-slate-50',
    text: 'text-slate-600',
    border: 'border-slate-200',
    dot: 'bg-slate-300',
    icon: <Clock className="w-3.5 h-3.5 text-slate-400" />
  },
};

const DEFAULT_STATUS_CONFIG = {
  bg: 'bg-slate-50',
  text: 'text-slate-700',
  border: 'border-slate-200',
  dot: 'bg-slate-400',
  icon: <Info className="w-3.5 h-3.5 text-slate-500" />
};

const ActionsDropdown: React.FC<{
  item: ContentItem;
  onClose: () => void;
  buttonRect: DOMRect | null;
  onAutoFetch: () => void;
  onRefreshItem?: (item: ContentItem) => Promise<void> | void;
  onRemoveItem?: (item: ContentItem) => void;
  onOpenSeoSettings?: (item: ContentItem) => void;
  onValidateSeo?: (item: ContentItem) => void;
  onShowDetails?: (item: ContentItem) => void;
}> = ({ item, onClose, buttonRect, onAutoFetch, onRefreshItem, onRemoveItem, onOpenSeoSettings, onValidateSeo, onShowDetails }) => {
  const menuRef = useRef<HTMLDivElement>(null);
  const [copiedAction, setCopiedAction] = useState<string | null>(null);
  const [busyAction, setBusyAction] = useState<string | null>(null);

  useEffect(() => {
    const handle = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    const timer = setTimeout(() => {
      document.addEventListener('mousedown', handle);
      document.addEventListener('click', handle);
    }, 50);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('mousedown', handle);
      document.removeEventListener('click', handle);
    };
  }, [onClose]);

  const itemUrl = item.url.startsWith('http') ? item.url : `${window.location.origin}${item.url}`;

  // Measure actual height & position dropdown to never clip off-screen
  const [pos, setPos] = useState({ top: 0, left: 0 });
  useLayoutEffect(() => {
    const update = () => {
      if (!buttonRect) return;
      const dw = 240;
      const gap = 6;
      const h = menuRef.current?.offsetHeight || 380;

      const spaceBelow = window.innerHeight - buttonRect.bottom - gap;
      const spaceAbove = buttonRect.top - gap;

      let top: number;
      let left: number;

      if (spaceBelow >= h + 8) {
        top = buttonRect.bottom + gap;
      } else if (spaceAbove >= h + 8) {
        top = buttonRect.top - h - gap;
      } else {
        top = spaceBelow >= spaceAbove
          ? buttonRect.bottom + gap
          : Math.max(8, buttonRect.top - h - gap);
      }

      left = Math.max(16, buttonRect.left);
      if (left + dw + 16 > window.innerWidth) {
        left = Math.max(16, window.innerWidth - dw - 16);
      }

      setPos({ top, left });
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [buttonRect]);

  const handleCopyUrl = (e: React.SyntheticEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      navigator.clipboard.writeText(itemUrl);
    } catch {
      const el = document.createElement('textarea');
      el.value = itemUrl;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    }
    setCopiedAction('url');
    setTimeout(() => {
      setCopiedAction(null);
      onClose();
    }, 700);
  };

  const handleCopySummary = (e: React.SyntheticEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const cat = item.categoryLabel || item.categoryId || 'Page';
    const summary = `${item.title} (${cat})\nURL: ${itemUrl}\nSEO Score: ${item.seoHealth}%\nStatus: ${item.status}\nLast Tested: ${item.lastFetched}`;
    try {
      navigator.clipboard.writeText(summary);
    } catch {
      const el = document.createElement('textarea');
      el.value = summary;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    }
    setCopiedAction('summary');
    setTimeout(() => {
      setCopiedAction(null);
      onClose();
    }, 700);
  };

  const handleExportCsv = (e: React.SyntheticEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const cat = item.categoryLabel || item.categoryId || 'Page';
    const row = [
      `"${item.title.replace(/"/g, '""')}"`,
      `"${cat}"`,
      `${item.seoHealth}%`,
      `"${item.status}"`,
      `"${item.url}"`,
      `"${item.lastFetched}"`
    ].join(",");
    const header = "Title,Category,SEO Score,Status,URL,Last Crawled\n";
    const blob = new Blob([header + row], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `seo-report-${item.id || 'page'}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    onClose();
  };

  const handleRefreshItem = async (e: React.SyntheticEvent, action: string) => {
    e.preventDefault();
    e.stopPropagation();
    setBusyAction(action);
    try {
      if (onRefreshItem) {
        await onRefreshItem(item);
      } else {
        await Promise.resolve(onAutoFetch());
      }
    } finally {
      setBusyAction(null);
      onClose();
    }
  };

  return createPortal(
    <div
      ref={menuRef}
      onMouseDown={(e) => e.stopPropagation()}
      onClick={(e) => e.stopPropagation()}
      className="fixed z-[9999] w-60 bg-white rounded-2xl shadow-xl border border-slate-200/80 p-1.5 space-y-0.5 animate-in fade-in zoom-in-95 duration-150 text-slate-800"
      style={{ top: pos.top, left: pos.left }}
    >
      <div className="px-3 py-2 border-b border-slate-100 mb-1">
        <p className="text-[11px] font-bold text-slate-900 truncate">{item.title}</p>
        <p className="text-[10px] font-mono text-slate-400 truncate">{item.url}</p>
      </div>

      {/* 1. View page */}
      <button
        type="button"
        onMouseDown={(e) => { e.preventDefault(); e.stopPropagation(); window.location.href = itemUrl; onClose(); }}
        onClick={(e) => { e.stopPropagation(); window.location.href = itemUrl; onClose(); }}
        className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-100/80 hover:text-indigo-600 transition-colors flex items-center gap-2.5 cursor-pointer"
      >
        <Eye className="w-4 h-4 text-slate-400 group-hover:text-indigo-600" />
        <span>View page</span>
      </button>

      {/* 2. Open in new tab */}
      <button
        type="button"
        onMouseDown={(e) => { e.preventDefault(); e.stopPropagation(); window.open(itemUrl, '_blank', 'noopener,noreferrer'); onClose(); }}
        onClick={(e) => { e.stopPropagation(); window.open(itemUrl, '_blank', 'noopener,noreferrer'); onClose(); }}
        className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-100/80 hover:text-indigo-600 transition-colors flex items-center gap-2.5 cursor-pointer"
      >
        <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-indigo-600" />
        <span>Open in new tab</span>
      </button>

      {/* 3. Run SEO audit */}
      <button
        type="button"
        onMouseDown={(e) => { e.preventDefault(); e.stopPropagation(); onClose(); if (onValidateSeo) onValidateSeo(item); }}
        onClick={(e) => { e.stopPropagation(); onClose(); if (onValidateSeo) onValidateSeo(item); }}
        className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-amber-50 hover:text-amber-600 transition-colors flex items-center gap-2.5 cursor-pointer"
      >
        <Zap className="w-4 h-4 text-amber-500" />
        <span>Run SEO audit</span>
      </button>

      {/* 4. SEO Settings */}
      <button
        type="button"
        onMouseDown={(e) => { e.preventDefault(); e.stopPropagation(); onClose(); if (onOpenSeoSettings) onOpenSeoSettings(item); }}
        onClick={(e) => { e.stopPropagation(); onClose(); if (onOpenSeoSettings) onOpenSeoSettings(item); }}
        className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 transition-colors flex items-center gap-2.5 cursor-pointer"
      >
        <PenLine className="w-4 h-4 text-indigo-500" />
        <span>SEO Settings</span>
      </button>

      {/* 5. Validate Rendered SEO */}
      <button
        type="button"
        onMouseDown={(e) => { e.preventDefault(); e.stopPropagation(); onClose(); if (onValidateSeo) onValidateSeo(item); }}
        onClick={(e) => { e.stopPropagation(); onClose(); if (onValidateSeo) onValidateSeo(item); }}
        className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-amber-50 hover:text-amber-600 transition-colors flex items-center gap-2.5 cursor-pointer"
      >
        <FileSearch className="w-4 h-4 text-amber-500" />
        <span>Validate Rendered SEO</span>
      </button>

      {/* 6. SEO Details */}
      <button
        type="button"
        onMouseDown={(e) => { e.preventDefault(); e.stopPropagation(); onClose(); if (onShowDetails) onShowDetails(item); }}
        onClick={(e) => { e.stopPropagation(); onClose(); if (onShowDetails) onShowDetails(item); }}
        className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-100/80 hover:text-slate-900 transition-colors flex items-center gap-2.5 cursor-pointer"
      >
        <ListChecks className="w-4 h-4 text-slate-400" />
        <span>SEO Details</span>
      </button>

      <div className="border-t border-slate-100 my-1"></div>

      {/* Copy URL */}
      <button
        type="button"
        onMouseDown={handleCopyUrl}
        onClick={handleCopyUrl}
        className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-100/80 hover:text-indigo-600 transition-colors flex items-center justify-between cursor-pointer"
      >
        <div className="flex items-center gap-2.5">
          <Copy className="w-4 h-4 text-slate-400" />
          <span>Copy URL</span>
        </div>
        {copiedAction === 'url' && <Check className="w-3.5 h-3.5 text-emerald-600" />}
      </button>

      {/* 5. Copy SEO summary */}
      <button
        type="button"
        onMouseDown={handleCopySummary}
        onClick={handleCopySummary}
        className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-100/80 hover:text-indigo-600 transition-colors flex items-center justify-between cursor-pointer"
      >
        <div className="flex items-center gap-2.5">
          <Sparkles className="w-4 h-4 text-slate-400" />
          <span>Copy SEO summary</span>
        </div>
        {copiedAction === 'summary' && <Check className="w-3.5 h-3.5 text-emerald-600" />}
      </button>

      <div className="border-t border-slate-100 my-1"></div>

      {/* 6. Export CSV report */}
      <button
        type="button"
        onMouseDown={handleExportCsv}
        onClick={handleExportCsv}
        className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-100/80 hover:text-indigo-600 transition-colors flex items-center gap-2.5 cursor-pointer"
      >
        <Download className="w-4 h-4 text-slate-400" />
        <span>Export CSV report</span>
      </button>

      {/* 7. Refresh score */}
      <button
        type="button"
        onMouseDown={(e) => handleRefreshItem(e, 'refresh')}
        onClick={(e) => handleRefreshItem(e, 'refresh')}
        disabled={busyAction !== null}
        className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-100/80 hover:text-indigo-600 transition-colors flex items-center gap-2.5 cursor-pointer"
      >
        <RefreshCw className={`w-4 h-4 text-slate-400 ${busyAction === 'refresh' ? 'animate-spin' : ''}`} />
        <span>{busyAction === 'refresh' ? 'Refreshing...' : 'Refresh score'}</span>
      </button>

      <div className="border-t border-slate-100 my-1"></div>

      {/* 8. Remove from inventory */}
      <button
        type="button"
        onMouseDown={(e) => { e.preventDefault(); e.stopPropagation(); onClose(); if (onRemoveItem) onRemoveItem(item); }}
        onClick={(e) => { e.stopPropagation(); onClose(); if (onRemoveItem) onRemoveItem(item); }}
        className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-red-700 hover:bg-red-50 transition-colors flex items-center gap-2.5 cursor-pointer"
      >
        <Trash2 className="w-4 h-4 text-red-500" />
        <span>Remove from inventory</span>
      </button>
    </div>,
    document.body
  );
};

const ContentMatrixSection: React.FC<Props> = ({
  items,
  inventoryTab,
  setInventoryTab,
  onAutoFetch,
  isAutoFetching,
  inventoryCategories = [],
  onRefreshItem,
  onRemoveItem,
  onUpdateKeywords,
  onSaveSeoSettings,
  onValidateComplete,
  blogs,
  properties
}) => {
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [menuButtonRect, setMenuButtonRect] = useState<DOMRect | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("default");
  const [seoSettingsItem, setSeoSettingsItem] = useState<ContentItem | null>(null);
  const [validateSeoItem, setValidateSeoItem] = useState<ContentItem | null>(null);
  const [selectedIssue, setSelectedIssue] = useState<{ item: ContentItem; issue: any } | null>(null);
  const [detailsItem, setDetailsItem] = useState<ContentItem | null>(null);

  const buttonRefs = useRef<Map<string, HTMLButtonElement>>(new Map());

  const handleOpenMenu = useCallback((id: string, button: HTMLButtonElement) => {
    setMenuButtonRect(button.getBoundingClientRect());
    setOpenMenuId(id);
  }, []);

  const handleCloseMenu = useCallback(() => {
    setOpenMenuId(null);
    setMenuButtonRect(null);
  }, []);

  // Compute metrics summary
  const totalCount = items.length;
  const avgScore = useMemo(() => {
    const validated = items.filter(i => i.seoHealth !== undefined && i.seoHealth !== null);
    if (!validated.length) return null;
    const sum = validated.reduce((acc, curr) => acc + (curr.seoHealth || 0), 0);
    return Math.round(sum / validated.length);
  }, [items]);

  const healthyCount = useMemo(() => {
    return items.filter(i => (i.status as string) === 'Healthy').length;
  }, [items]);

  const issueCount = useMemo(() => {
    return items.filter(i => {
      const s = i.status as string;
      return s === 'Needs Attention' || s === 'Critical' || s === 'Good' || s === 'Needs Review' || s === 'Metadata Mismatch' || s === 'Canonical Missing' || s === 'Social Metadata Issue' || s === '404';
    }).length;
  }, [items]);

  // Categories & tab options
  const categoryTabs = useMemo(() => {
    const cats = inventoryCategories ?? [];
    return cats.filter(
      (c) => !['account', 'admin', 'system'].includes(c.id.toLowerCase())
    );
  }, [inventoryCategories]);

  const activeTabId = useMemo(() => {
    if (inventoryTab === 'all') return 'all';
    return categoryTabs.some((c) => c.id === inventoryTab) ? inventoryTab : 'all';
  }, [inventoryTab, categoryTabs]);

  // Filter & sort logic
  const filteredAndSortedItems = useMemo(() => {
    return items
      .filter((item) => {
        // Category filter
        const catId = item.categoryId;
        if (activeTabId !== 'all' && catId !== activeTabId) {
          return false;
        }

        // Search query filter
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchesTitle = item.title?.toLowerCase().includes(q);
          const matchesUrl = item.url?.toLowerCase().includes(q);
          const matchesCat = ((item as any).categoryLabel || catId || '').toLowerCase().includes(q);
          const matchesStatus = item.status?.toLowerCase().includes(q);
          if (!matchesTitle && !matchesUrl && !matchesCat && !matchesStatus) {
            return false;
          }
        }

        // Status filter
        if (statusFilter === 'healthy') {
          return (item.status as string) === 'Healthy';
        }
        if (statusFilter === 'good') {
          return (item.status as string) === 'Good';
        }
        if (statusFilter === 'needs_attention') {
          return (item.status as string) === 'Needs Attention';
        }
        if (statusFilter === 'critical') {
          return (item.status as string) === 'Critical';
        }
        if (statusFilter === 'not_validated') {
          return (item.status as string) === 'Not Validated';
        }
        if (statusFilter === 'issues') {
          return (item.status as string) !== 'Healthy' && (item.status as string) !== 'Not Validated';
        }
        if (statusFilter === '404') {
          return (item.status as string) === '404' || (item as any).httpStatus === 404;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'score-desc') return (b.seoHealth || 0) - (a.seoHealth || 0);
        if (sortBy === 'score-asc') return (a.seoHealth || 0) - (b.seoHealth || 0);
        if (sortBy === 'title') return a.title.localeCompare(b.title);
        if (sortBy === 'response') return ((b as any).responseTimeMs || 0) - ((a as any).responseTimeMs || 0);
        return 0;
      });
  }, [items, activeTabId, searchQuery, statusFilter, sortBy]);

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden mb-8 transition-all">
      {/* HEADER SECTION */}
      <div className="p-5 sm:p-6 lg:p-7 border-b border-slate-100 bg-slate-50/50">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-indigo-600/10 text-indigo-600 flex items-center justify-center shrink-0">
                <Globe className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2.5">
                  Site Inventory
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-100">
                    {totalCount} {totalCount === 1 ? 'Page' : 'Pages'}
                  </span>
                </h3>
                <p className="text-xs text-slate-500 font-normal">
                  Discovered indexable pages from router, CMS, sitemap, navigation, and internal links.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 self-start lg:self-center">
            <button
              type="button"
              onClick={onAutoFetch}
              disabled={isAutoFetching}
              className={`inline-flex items-center gap-2.5 h-11 px-5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-sm active:scale-95 ${
                isAutoFetching
                  ? 'bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed'
                  : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-100 active:bg-indigo-800'
              }`}
            >
              <RefreshCw className={`w-4 h-4 ${isAutoFetching ? 'animate-spin' : ''}`} />
              <span>{isAutoFetching ? 'Crawling Site...' : 'Run SEO Crawl'}</span>
            </button>
          </div>
        </div>

        {/* QUICK METRICS OVERVIEW CARDS */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-5 border-t border-slate-200/60">
          <div className="bg-white p-3.5 rounded-xl border border-slate-200/80 flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total Discovered</p>
              <p className="text-base font-extrabold text-slate-900">{totalCount}</p>
            </div>
          </div>

          <div className="bg-white p-3.5 rounded-xl border border-slate-200/80 flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Avg Health Score</p>
              <p className="text-base font-extrabold text-indigo-600">{avgScore != null ? `${avgScore}%` : '--'}</p>
            </div>
          </div>

          <div className="bg-white p-3.5 rounded-xl border border-slate-200/80 flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Healthy Pages</p>
              <p className="text-base font-extrabold text-emerald-600">{healthyCount}</p>
            </div>
          </div>

          <div className="bg-white p-3.5 rounded-xl border border-slate-200/80 flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Needs Attention</p>
              <p className="text-base font-extrabold text-amber-600">{issueCount}</p>
            </div>
          </div>
        </div>
      </div>

      {/* FILTER & TABS BAR */}
      <div className="p-4 sm:p-5 border-b border-slate-100 bg-white space-y-4">
        {/* CATEGORY TABS (HORIZONTAL SCROLLABLE) */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar border-b border-slate-100">
          <button
            type="button"
            onClick={() => setInventoryTab('all')}
            className={`whitespace-nowrap px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTabId === 'all'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900'
            }`}
          >
            <span>All Pages</span>
            <span className={`px-2 py-0.5 rounded-md text-[10px] font-semibold ${
              activeTabId === 'all' ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
            }`}>
              {totalCount}
            </span>
          </button>

          {categoryTabs.map((cat) => {
            const isActive = activeTabId === cat.id;
            return (
              <button
                type="button"
                key={cat.id}
                onClick={() => setInventoryTab(cat.id)}
                className={`whitespace-nowrap px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100/80 hover:text-indigo-600'
                }`}
              >
                <span>{cat.label}</span>
                <span className={`px-2 py-0.5 rounded-md text-[10px] font-semibold ${
                  isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                }`}>
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* SEARCH, STATUS FILTER & SORT CONTROLS */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          {/* SEARCH INPUT */}
          <div className="relative flex-1 min-w-[220px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, path, or status..."
              className="w-full pl-10 pr-9 py-2 rounded-xl text-xs font-medium border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all placeholder:text-slate-400"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 text-slate-400 hover:text-slate-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2.5 overflow-x-auto">
            {/* STATUS FILTER DROPDOWN */}
            <div className="flex items-center gap-1 bg-slate-50 p-1 rounded-xl border border-slate-200/80 text-xs shrink-0">
              <Filter className="w-3.5 h-3.5 text-slate-400 ml-2" />
              <button
                type="button"
                onClick={() => setStatusFilter('all')}
                className={`px-3 py-1.5 rounded-lg font-semibold text-[11px] transition-all ${
                  statusFilter === 'all' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                All
              </button>
              <button
                type="button"
                onClick={() => setStatusFilter('healthy')}
                className={`px-3 py-1.5 rounded-lg font-semibold text-[11px] transition-all ${
                  statusFilter === 'healthy' ? 'bg-emerald-500 text-white shadow-sm' : 'text-slate-500 hover:text-emerald-600'
                }`}
              >
                Healthy
              </button>
              <button
                type="button"
                onClick={() => setStatusFilter('issues')}
                className={`px-3 py-1.5 rounded-lg font-semibold text-[11px] transition-all ${
                  statusFilter === 'issues' ? 'bg-amber-500 text-white shadow-sm' : 'text-slate-500 hover:text-amber-600'
                }`}
              >
                Issues
              </button>
            </div>

            {/* SORT BY SELECT */}
            <div className="relative shrink-0">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-slate-50 text-slate-700 pl-3 pr-8 py-2 rounded-xl text-xs font-semibold border border-slate-200/80 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 cursor-pointer"
              >
                <option value="default">Sort by Default</option>
                <option value="score-desc">Score: High to Low</option>
                <option value="score-asc">Score: Low to High</option>
                <option value="title">Title: A - Z</option>
                <option value="response">Response Time</option>
              </select>
              <ArrowUpDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      {/* DESKTOP TABLE VIEW (MD & UP) */}
      <div className="hidden md:block w-full overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/80 border-b border-slate-200/70 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              <th className="py-3.5 px-6 min-w-[240px]">Resource Name</th>
              <th className="py-3.5 px-4 min-w-[130px]">Category</th>
              <th className="py-3.5 px-4 min-w-[90px]">HTTP</th>
              <th className="py-3.5 px-4 min-w-[200px]">SEO Score</th>
              <th className="py-3.5 px-4 min-w-[130px]">Last Crawled</th>
              <th className="py-3.5 px-4 min-w-[160px]">Status</th>
              <th className="py-3.5 px-6 text-right min-w-[90px]">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white text-xs">
            {filteredAndSortedItems.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-12 px-6 text-center">
                  <div className="max-w-xs mx-auto space-y-3">
                    <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                      <Search className="w-6 h-6" />
                    </div>
                    <p className="text-sm font-bold text-slate-800">No pages found</p>
                    <p className="text-xs text-slate-500">
                      Try adjusting your search filters or selected category tab.
                    </p>
                    <button
                      type="button"
                      onClick={() => { setSearchQuery(''); setStatusFilter('all'); setInventoryTab('all'); }}
                      className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold hover:bg-slate-200 transition-colors"
                    >
                      Clear Filters
                    </button>
                  </div>
                </td>
              </tr>
            ) : (
              filteredAndSortedItems.map((item, idx) => {
                const catId = item.categoryId || 'marketing';
                const catStyle = CATEGORY_STYLES[catId] || DEFAULT_CATEGORY_STYLE;
                const catLabel = item.categoryLabel || 'Page';

                const statusCfg = STATUS_CONFIG[item.status] || DEFAULT_STATUS_CONFIG;
                const score = item.seoHealth || 0;

                const httpCode = (item as any).httpStatus || 200;
                const respTime = (item as any).responseTimeMs;

                return (
                  <tr
                    key={item.id}
                    className="hover:bg-slate-50/80 transition-colors group"
                  >
                    {/* RESOURCE NAME */}
                    <td className="py-4 px-6">
                      <div className="flex flex-col min-w-0 pr-2">
                        <span className="font-bold text-slate-900 text-xs group-hover:text-indigo-600 transition-colors truncate">
                          {item.title}
                        </span>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-[11px] text-slate-400 font-mono truncate max-w-[280px]">
                            {item.url}
                          </span>
                          {respTime != null && (
                            <span className="text-[10px] text-slate-400 font-mono px-1.5 py-0.2 bg-slate-100 rounded border border-slate-200/60 shrink-0">
                              {respTime}ms
                            </span>
                          )}
                        </div>
                      </div>
                    </td>

                    {/* CATEGORY */}
                    <td className="py-4 px-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider border ${catStyle.bg} ${catStyle.text} ${catStyle.border}`}>
                        {catLabel}
                      </span>
                    </td>

                    {/* HTTP STATUS */}
                    <td className="py-4 px-4 font-mono font-bold text-xs">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-md ${
                        httpCode === 200 ? 'bg-emerald-50 text-emerald-700' :
                        httpCode === 404 ? 'bg-rose-50 text-rose-700' : 'bg-amber-50 text-amber-700'
                      }`}>
                        {httpCode}
                      </span>
                    </td>

                    {/* SEO SCORE */}
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-32 sm:w-36 h-2 bg-slate-100 rounded-full overflow-hidden shrink-0">
                          <div
                            className={`h-full transition-all duration-700 rounded-full ${
                              item.seoHealth == null ? 'bg-slate-300' :
                              score >= 80 ? 'bg-emerald-500' :
                              score >= 60 ? 'bg-amber-500' : 'bg-rose-500'
                            }`}
                            style={{ width: `${item.seoHealth == null ? 0 : score}%` }}
                          />
                        </div>
                        <span className={`font-bold text-xs ${
                          item.seoHealth == null ? 'text-slate-400 font-mono' :
                          score >= 80 ? 'text-emerald-700' :
                          score >= 60 ? 'text-amber-700' : 'text-rose-700'
                        }`}>
                          {item.seoHealth == null ? '--' : `${score}%`}
                        </span>
                      </div>
                    </td>

                    {/* LAST CRAWLED */}
                    <td className="py-4 px-4 text-[11px] text-slate-500 font-mono">
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3 h-3 text-slate-400" />
                        <span>{item.lastFetched}</span>
                      </div>
                    </td>

                    {/* STATUS */}
                    <td className="py-4 px-4">
                      <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold border ${statusCfg.bg} ${statusCfg.text} ${statusCfg.border}`}>
                        <span className={`w-2 h-2 rounded-full ${statusCfg.dot}`} />
                        <span>{item.status}</span>
                      </span>
                    </td>

                    {/* ACTIONS MENU */}
                    <td className="py-4 px-6 text-right">
                      <button
                        type="button"
                        ref={(el) => { if (el) buttonRefs.current.set(item.id, el); }}
                        onClick={(e) => handleOpenMenu(item.id, e.currentTarget)}
                        className="p-2 text-slate-400 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition-all active:scale-95"
                        title="Actions menu"
                      >
                        <MoreVertical className="w-4 h-4" />
                      </button>

                      {openMenuId === item.id && (
                        <ActionsDropdown
                          item={item}
                          onClose={handleCloseMenu}
                          buttonRect={menuButtonRect}
                          onAutoFetch={onAutoFetch}
                          onRefreshItem={onRefreshItem}
                          onRemoveItem={onRemoveItem}
                          onOpenSeoSettings={(i) => setSeoSettingsItem(i)}
                          onValidateSeo={(i) => setValidateSeoItem(i)}
                          onShowDetails={(i) => setDetailsItem(i)}
                        />
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* MOBILE CARD VIEW (SM & BELOW) */}
      <div className="block md:hidden divide-y divide-slate-100">
        {filteredAndSortedItems.length === 0 ? (
          <div className="py-10 px-4 text-center space-y-2">
            <Search className="w-6 h-6 text-slate-400 mx-auto" />
            <p className="text-sm font-bold text-slate-800">No pages found</p>
            <p className="text-xs text-slate-500">Try adjusting your search terms or filters.</p>
          </div>
        ) : (
          filteredAndSortedItems.map((item) => {
            const catId = item.categoryId || 'marketing';
            const catStyle = CATEGORY_STYLES[catId] || DEFAULT_CATEGORY_STYLE;
            const catLabel = item.categoryLabel || 'Page';

            const statusCfg = STATUS_CONFIG[item.status] || DEFAULT_STATUS_CONFIG;
            const score = item.seoHealth || 0;
            const httpCode = (item as any).httpStatus || 200;

            return (
              <div key={item.id} className="p-4 bg-white hover:bg-slate-50/60 transition-colors space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-slate-900 text-sm leading-snug truncate">{item.title}</p>
                    <p className="text-xs font-mono text-slate-400 truncate mt-0.5">{item.url}</p>
                  </div>

                  <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono font-bold shrink-0 ${
                    httpCode === 200 ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
                  }`}>
                    HTTP {httpCode}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-lg text-[10px] font-bold uppercase tracking-wider border ${catStyle.bg} ${catStyle.text} ${catStyle.border}`}>
                    {catLabel}
                  </span>

                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${statusCfg.bg} ${statusCfg.text} ${statusCfg.border}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${statusCfg.dot}`} />
                    <span>{item.status}</span>
                  </span>
                </div>

                {/* SCORE BAR */}
                <div className="space-y-1">
                  <div className="flex justify-between items-center text-[11px]">
                    <span className="font-semibold text-slate-500">SEO Health</span>
                    <span className={`font-bold ${
                      item.seoHealth == null ? 'text-slate-400 font-mono' :
                      score >= 80 ? 'text-emerald-700' : score >= 60 ? 'text-amber-700' : 'text-rose-700'
                    }`}>
                      {item.seoHealth == null ? '--' : `${score}%`}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        item.seoHealth == null ? 'bg-slate-300' :
                        score >= 80 ? 'bg-emerald-500' : score >= 60 ? 'bg-amber-500' : 'bg-rose-500'
                      }`}
                      style={{ width: `${item.seoHealth == null ? 0 : score}%` }}
                    />
                  </div>
                </div>

                {/* BOTTOM CARD CONTROLS */}
                <div className="pt-2 flex items-center justify-between border-t border-slate-100 text-xs">
                  <div className="flex items-center gap-1 text-[10px] font-mono text-slate-400">
                    <Clock className="w-3 h-3" />
                    <span>{item.lastFetched}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => window.open(item.url.startsWith('http') ? item.url : `${window.location.origin}${item.url}`, '_blank', 'noopener,noreferrer')}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-semibold text-[11px] hover:bg-slate-200 transition-colors flex items-center gap-1"
                    >
                      <ExternalLink className="w-3 h-3" />
                      <span>View</span>
                    </button>

                    <button
                      type="button"
                      ref={(el) => { if (el) buttonRefs.current.set(item.id, el); }}
                      onClick={(e) => handleOpenMenu(item.id, e.currentTarget)}
                      className="p-1.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-all"
                    >
                      <MoreVertical className="w-4 h-4" />
                    </button>

                    {openMenuId === item.id && (
                      <ActionsDropdown
                        item={item}
                        onClose={handleCloseMenu}
                        buttonRect={menuButtonRect}
                        onAutoFetch={onAutoFetch}
                        onRefreshItem={onRefreshItem}
                        onRemoveItem={onRemoveItem}
                        onOpenSeoSettings={(i) => setSeoSettingsItem(i)}
                        onValidateSeo={(i) => setValidateSeoItem(i)}
                        onShowDetails={(i) => setDetailsItem(i)}
                      />
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {seoSettingsItem && (
        <SeoSettingsModal
          item={seoSettingsItem}
          blogs={blogs}
          properties={properties}
          onClose={() => setSeoSettingsItem(null)}
          onSave={(contentId, contentType, seo) => {
            if (onSaveSeoSettings) onSaveSeoSettings(contentId, contentType, seo);
            setSeoSettingsItem(null);
          }}
        />
      )}

      {validateSeoItem && (
        <ValidateSeoModal
          item={validateSeoItem}
          blogs={blogs}
          properties={properties}
          onClose={() => setValidateSeoItem(null)}
          onValidationComplete={(payload) => {
            onValidateComplete?.(validateSeoItem.id, payload);
          }}
        />
      )}

      {detailsItem && (
        <SeoDetailsPanel
          item={detailsItem}
          validation={detailsItem.validation}
          onClose={() => setDetailsItem(null)}
        />
      )}

      {selectedIssue && (
        <SeoIssueExplainer
          issue={selectedIssue.issue}
          onClose={() => setSelectedIssue(null)}
        />
      )}

      {/* FOOTER COUNT BAR */}
      <div className="px-5 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
        <span>
          Showing <strong className="text-slate-800">{filteredAndSortedItems.length}</strong> of <strong className="text-slate-800">{totalCount}</strong> discovered pages
        </span>
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="text-indigo-600 font-semibold hover:underline"
          >
            Clear search
          </button>
        )}
      </div>
    </div>
  );
};

export default ContentMatrixSection;
