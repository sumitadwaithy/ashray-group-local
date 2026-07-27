interface ClassificationMatch {
  categoryId: string;
  categoryLabel: string;
  subcategoryId?: string;
  subcategoryLabel?: string;
}

const RULES: {
  id: string;
  priority: number;
  categoryId: string;
  categoryLabel: string;
  subcategoryId?: string;
  subcategoryLabel?: string;
  match: (path: string) => boolean;
}[] = [
  { id: 'home', priority: 100, categoryId: 'marketing', categoryLabel: 'Marketing', subcategoryId: 'marketing_home', subcategoryLabel: 'Home', match: (p) => p === '/' || p === '' },
  { id: 'contact', priority: 90, categoryId: 'marketing', categoryLabel: 'Marketing', subcategoryId: 'marketing_contact', subcategoryLabel: 'Contact', match: (p) => p === '/contact' },
  { id: 'agents', priority: 90, categoryId: 'marketing', categoryLabel: 'Marketing', subcategoryId: 'marketing_agents', subcategoryLabel: 'Agents', match: (p) => p === '/agents' },
  { id: 'about', priority: 90, categoryId: 'marketing', categoryLabel: 'Marketing', subcategoryId: 'marketing_about', subcategoryLabel: 'About', match: (p) => p === '/about' },
  { id: 'privacy', priority: 90, categoryId: 'legal', categoryLabel: 'Legal', subcategoryId: 'legal_privacy', subcategoryLabel: 'Privacy', match: (p) => p === '/privacy' },
  { id: 'terms', priority: 90, categoryId: 'legal', categoryLabel: 'Legal', subcategoryId: 'legal_terms', subcategoryLabel: 'Terms', match: (p) => p === '/terms' },
  { id: 'refund', priority: 90, categoryId: 'legal', categoryLabel: 'Legal', subcategoryId: 'legal_refund', subcategoryLabel: 'Refund', match: (p) => p === '/refund' },
  { id: 'cookies', priority: 90, categoryId: 'legal', categoryLabel: 'Legal', subcategoryId: 'legal_cookies', subcategoryLabel: 'Cookies', match: (p) => p === '/cookies' },
  { id: 'disclaimer', priority: 90, categoryId: 'legal', categoryLabel: 'Legal', subcategoryId: 'legal_disclaimer', subcategoryLabel: 'Disclaimer', match: (p) => p === '/disclaimer' },
  { id: 'property_detail', priority: 80, categoryId: 'property', categoryLabel: 'Property', subcategoryId: 'property_detail', subcategoryLabel: 'Detail', match: (p) => /^\/property\//.test(p) },
  { id: 'blog_listing', priority: 90, categoryId: 'blog', categoryLabel: 'Blog', subcategoryId: 'blog_listing', subcategoryLabel: 'Listing', match: (p) => p === '/blog' },
  { id: 'blog_article', priority: 80, categoryId: 'blog', categoryLabel: 'Blog', subcategoryId: 'blog_article', subcategoryLabel: 'Article', match: (p) => /^\/blog\//.test(p) },
  { id: 'global_search', priority: 90, categoryId: 'search', categoryLabel: 'Search', subcategoryId: 'search_results', subcategoryLabel: 'Results', match: (p) => p === '/search' },
  { id: 'property_listing', priority: 90, categoryId: 'property', categoryLabel: 'Property', subcategoryId: 'property_listing', subcategoryLabel: 'Listing', match: (p) => p === '/properties' },
  { id: 'client_login', priority: 90, categoryId: 'account', categoryLabel: 'Account', subcategoryId: 'account_login', subcategoryLabel: 'Login', match: (p) => p === '/client-login' },
  { id: 'admin_root', priority: 90, categoryId: 'admin', categoryLabel: 'Admin', subcategoryId: 'admin_dashboard', subcategoryLabel: 'Dashboard', match: (p) => p === '/admin' || p.startsWith('/admin/') },
  { id: 'faq', priority: 85, categoryId: 'marketing', categoryLabel: 'Marketing', subcategoryId: 'marketing_faq', subcategoryLabel: 'FAQs', match: (p) => p === '/faq' },
  { id: 'register', priority: 85, categoryId: 'account', categoryLabel: 'Account', subcategoryId: 'account_register', subcategoryLabel: 'Register', match: (p) => p === '/register' },
];

export function classifyUrl(fullUrl: string): ClassificationMatch {
  let path: string;
  try {
    path = new URL(fullUrl).pathname;
  } catch {
    path = fullUrl.startsWith('/') ? fullUrl : `/${fullUrl}`;
  }
  if (path.endsWith('/') && path.length > 1) path = path.slice(0, -1);
  if (!path) path = '/';

  const sorted = [...RULES].sort((a, b) => b.priority - a.priority);
  for (const rule of sorted) {
    if (rule.match(path)) {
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

export function getCategoryLabel(id: string): string {
  const map: Record<string, string> = {
    marketing: 'Marketing',
    property: 'Property',
    blog: 'Blog',
    legal: 'Legal',
    search: 'Search',
    account: 'Account',
    admin: 'Admin',
    system: 'System',
    page: 'Page',
  };
  return map[id] || id;
}

export function addRule(rule: typeof RULES[0]): void {
  RULES.push(rule);
}

export function getRules(): typeof RULES {
  return [...RULES];
}
