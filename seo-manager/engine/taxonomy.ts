/* =========================================================
   TAXONOMY — DATA-DRIVEN PAGE CLASSIFICATION RULES
   Extensible: add a rule to recognise a new page type.
   ========================================================= */

export interface TaxonomyRule {
  id: string;
  priority: number;
  categoryId: string;
  categoryLabel: string;
  subcategoryId?: string;
  subcategoryLabel?: string;
  match: (url: string) => boolean;
}

export interface TaxonomyDefinition {
  id: string;
  label: string;
  parentId: string | null;
}

export const TAXONOMY_TREE: TaxonomyDefinition[] = [
  { id: 'page', label: 'Page', parentId: null },
  { id: 'marketing', label: 'Marketing', parentId: 'page' },
  { id: 'legal', label: 'Legal', parentId: 'page' },
  { id: 'property', label: 'Property', parentId: 'page' },
  { id: 'blog', label: 'Blog', parentId: 'page' },
  { id: 'search', label: 'Search', parentId: 'page' },
  { id: 'account', label: 'Account', parentId: 'page' },
  { id: 'admin', label: 'Admin', parentId: 'page' },
  { id: 'system', label: 'System', parentId: 'page' },
  { id: 'marketing_home', label: 'Home', parentId: 'marketing' },
  { id: 'marketing_contact', label: 'Contact', parentId: 'marketing' },
  { id: 'marketing_agents', label: 'Agents', parentId: 'marketing' },
  { id: 'marketing_about', label: 'About', parentId: 'marketing' },
  { id: 'marketing_faq', label: 'FAQs', parentId: 'marketing' },
  { id: 'legal_privacy', label: 'Privacy', parentId: 'legal' },
  { id: 'legal_terms', label: 'Terms', parentId: 'legal' },
  { id: 'legal_refund', label: 'Refund', parentId: 'legal' },
  { id: 'legal_cookies', label: 'Cookies', parentId: 'legal' },
  { id: 'legal_disclaimer', label: 'Disclaimer', parentId: 'legal' },
  { id: 'legal_about', label: 'About', parentId: 'legal' },
  { id: 'property_detail', label: 'Detail', parentId: 'property' },
  { id: 'blog_listing', label: 'Listing', parentId: 'blog' },
  { id: 'blog_article', label: 'Article', parentId: 'blog' },
  { id: 'search_results', label: 'Results', parentId: 'search' },
  { id: 'account_login', label: 'Login', parentId: 'account' },
  { id: 'account_portal', label: 'Portal', parentId: 'account' },
  { id: 'admin_dashboard', label: 'Dashboard', parentId: 'admin' },
  { id: 'admin_properties', label: 'Properties', parentId: 'admin' },
  { id: 'admin_blogs', label: 'Blogs', parentId: 'admin' },
  { id: 'admin_seo', label: 'SEO', parentId: 'admin' },
  { id: 'admin_leads', label: 'Leads', parentId: 'admin' },
  { id: 'admin_agents', label: 'Agents', parentId: 'admin' },
  { id: 'admin_applications', label: 'Applications', parentId: 'admin' },
  { id: 'admin_settings', label: 'Settings', parentId: 'admin' },
  { id: 'system_sitemap', label: 'Sitemap', parentId: 'system' },
  { id: 'system_robots', label: 'Robots', parentId: 'system' },
];

export const TAXONOMY_RULES: TaxonomyRule[] = [
  {
    id: 'home', priority: 100,
    categoryId: 'marketing', categoryLabel: 'Marketing',
    subcategoryId: 'marketing_home', subcategoryLabel: 'Home',
    match: (url) => {
      const path = new URL(url, 'http://x').pathname;
      return path === '/' || path === '';
    },
  },
  {
    id: 'contact', priority: 90,
    categoryId: 'marketing', categoryLabel: 'Marketing',
    subcategoryId: 'marketing_contact', subcategoryLabel: 'Contact',
    match: (url) => new URL(url, 'http://x').pathname === '/contact',
  },
  {
    id: 'agents', priority: 90,
    categoryId: 'marketing', categoryLabel: 'Marketing',
    subcategoryId: 'marketing_agents', subcategoryLabel: 'Agents',
    match: (url) => new URL(url, 'http://x').pathname === '/agents',
  },
  {
    id: 'about', priority: 90,
    categoryId: 'marketing', categoryLabel: 'Marketing',
    subcategoryId: 'marketing_about', subcategoryLabel: 'About',
    match: (url) => new URL(url, 'http://x').pathname === '/about',
  },
  {
    id: 'faq', priority: 85,
    categoryId: 'marketing', categoryLabel: 'Marketing',
    subcategoryId: 'marketing_faq', subcategoryLabel: 'FAQs',
    match: (url) => new URL(url, 'http://x').pathname === '/faq',
  },
  {
    id: 'privacy', priority: 90,
    categoryId: 'legal', categoryLabel: 'Legal',
    subcategoryId: 'legal_privacy', subcategoryLabel: 'Privacy',
    match: (url) => new URL(url, 'http://x').pathname === '/privacy',
  },
  {
    id: 'terms', priority: 90,
    categoryId: 'legal', categoryLabel: 'Legal',
    subcategoryId: 'legal_terms', subcategoryLabel: 'Terms',
    match: (url) => new URL(url, 'http://x').pathname === '/terms',
  },
  {
    id: 'refund', priority: 90,
    categoryId: 'legal', categoryLabel: 'Legal',
    subcategoryId: 'legal_refund', subcategoryLabel: 'Refund',
    match: (url) => new URL(url, 'http://x').pathname === '/refund',
  },
  {
    id: 'cookies', priority: 90,
    categoryId: 'legal', categoryLabel: 'Legal',
    subcategoryId: 'legal_cookies', subcategoryLabel: 'Cookies',
    match: (url) => new URL(url, 'http://x').pathname === '/cookies',
  },
  {
    id: 'disclaimer', priority: 90,
    categoryId: 'legal', categoryLabel: 'Legal',
    subcategoryId: 'legal_disclaimer', subcategoryLabel: 'Disclaimer',
    match: (url) => new URL(url, 'http://x').pathname === '/disclaimer',
  },
  {
    id: 'property_detail', priority: 80,
    categoryId: 'property', categoryLabel: 'Property',
    subcategoryId: 'property_detail', subcategoryLabel: 'Detail',
    match: (url) => /^\/property\//.test(new URL(url, 'http://x').pathname),
  },
  {
    id: 'blog_listing', priority: 90,
    categoryId: 'blog', categoryLabel: 'Blog',
    subcategoryId: 'blog_listing', subcategoryLabel: 'Listing',
    match: (url) => new URL(url, 'http://x').pathname === '/blog',
  },
  {
    id: 'blog_article', priority: 80,
    categoryId: 'blog', categoryLabel: 'Blog',
    subcategoryId: 'blog_article', subcategoryLabel: 'Article',
    match: (url) => /^\/blog\//.test(new URL(url, 'http://x').pathname),
  },
  {
    id: 'search_results', priority: 90,
    categoryId: 'search', categoryLabel: 'Search',
    subcategoryId: 'search_results', subcategoryLabel: 'Results',
    match: (url) => ['/search', '/properties'].includes(new URL(url, 'http://x').pathname),
  },
  {
    id: 'client_login', priority: 90,
    categoryId: 'account', categoryLabel: 'Account',
    subcategoryId: 'account_login', subcategoryLabel: 'Login',
    match: (url) => new URL(url, 'http://x').pathname === '/client-login',
  },
  {
    id: 'admin_root', priority: 90,
    categoryId: 'admin', categoryLabel: 'Admin',
    subcategoryId: 'admin_dashboard', subcategoryLabel: 'Dashboard',
    match: (url) => {
      const path = new URL(url, 'http://x').pathname;
      return path === '/admin' || path.startsWith('/admin/');
    },
  },
  {
    id: 'system_sitemap', priority: 90,
    categoryId: 'system', categoryLabel: 'System',
    subcategoryId: 'system_sitemap', subcategoryLabel: 'Sitemap',
    match: (url) => /\/sitemap/.test(new URL(url, 'http://x').pathname),
  },
  {
    id: 'system_robots', priority: 90,
    categoryId: 'system', categoryLabel: 'System',
    subcategoryId: 'system_robots', subcategoryLabel: 'Robots',
    match: (url) => /\/robots/.test(new URL(url, 'http://x').pathname),
  },
];

export function classifyUrl(url: string): { categoryId: string; categoryLabel: string; subcategoryId?: string; subcategoryLabel?: string } {
  const sorted = [...TAXONOMY_RULES].sort((a, b) => b.priority - a.priority);
  for (const rule of sorted) {
    if (rule.match(url)) {
      return {
        categoryId: rule.categoryId,
        categoryLabel: rule.categoryLabel,
        subcategoryId: rule.subcategoryId,
        subcategoryLabel: rule.subcategoryLabel,
      };
    }
  }
  return { categoryId: 'page', categoryLabel: 'Page' };
}

export function buildGroupedTaxonomy(): TaxonomyDefinition[] {
  return TAXONOMY_TREE.filter(n => n.parentId !== null);
}

export function getCategoryLabelById(id: string): string {
  return TAXONOMY_TREE.find(n => n.id === id)?.label || id;
}
