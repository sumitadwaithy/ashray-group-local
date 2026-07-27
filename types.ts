export type ApprovalAuthority = 'NMRDA' | 'NIT' | 'RL' | 'Gram Panchayat' | 'Collector Sanctioned'| 'Non Sanctioned [NULL]';
export type PlotType = 'Residential Plot' | 'Commercial Plot' | 'Layout' | 'Industrial Plot' | 'Farmhouse Land';
export type NagpurLocality = 'Besa' | 'Hingna' | 'Wardha Road' | 'Manish Nagar' | 'Mihan' | 'Jamtha' | 'Godhani' | 'Koradi' | 'Kamptee Road' | 'Umred Road';

export type AgentStatus = 'Active' | 'Under Review' | 'Suspended' | 'On Leave' | 'Terminated';
export type AgentRole = 'Field Agent' | 'Referral Agent' | 'Channel Partner' | 'Senior Agent' | 'Manager' | 'Admin';

export type Permission =
  | 'page_dashboard'
  | 'page_leads'
  | 'view_all_leads'
  | 'view_own_leads'
  | 'assign_leads'

  | 'page_properties'
  | 'manage_properties'
  | 'delete_properties'
  | 'manage_inventory'

  | 'page_agents'
  | 'manage_agents'

  | 'page_applications'

  | 'page_clients'
  | 'view_clients'
  | 'manage_clients'

  | 'page_blogs'
  | 'manage_content'

  | 'page_seo'
  | 'manage_seo'

  | 'page_settings'
  | 'manage_settings'
  | 'view_financials'
  | 'view_security_logs'

export type LeadStatus = 'New Enquiry' | 'Contacted' | 'Site Visit Scheduled' | 'Negotiation' | 'Closed' | 'Lost';
export type PropertyStatus = 'Available' | 'Reserved' | 'Token Paid' | 'Sold' | 'Blocked';
export type ContentStatus = 'Draft' | 'Published' | 'Scheduled' | 'Archived';

export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  action: string;
  entity: string;
  entityId: string;
  timestamp: string;
  ipAddress?: string;
}

export interface MediaItem {
  id: string;
  url: string;
  thumbnailUrl?: string;
  name: string;
  size: number;
  type: string;
  dimensions?: string;
  alt: string;
  folder: string;
  uploadedBy: string;
  uploadedAt: string;
}

export interface SEOData {
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string[];
  canonical?: string;
  ogTitle?: string;
  ogDescription?: string;

  score?: number;
  issues?: string[];
  lastAnalyzed?: string;
}

export interface SeoMetadata {
  slug?: string;
  metaTitle: string;
  metaDescription: string;
  canonicalUrl: string;
  robots: string;
  focusKeywords: string[];
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  twitterCard: string;
  twitterTitle: string;
  twitterDescription: string;
  twitterImage: string;
  structuredData: string;
  noIndex?: boolean;
  noFollow?: boolean;
  seoValidation?: PersistedSeoValidation;
  validationReport?: PersistedValidationReport;
}

export type PageCategory = 'PAGE' | 'PROPERTY' | 'BLOG' | 'LEGAL' | 'SYSTEM';

export type CrawlStatus =
  | 'Healthy'
  | 'Missing Meta Description'
  | 'Missing H1'
  | 'Duplicate Title'
  | '404'
  | 'Canonical Missing'
  | 'Noindex';

export interface CrawlMetrics {
  httpStatus: number;
  responseTimeMs: number;
  canonicalUrl: string;
  robotsMeta: string;
  ogTags: Record<string, string>;
  twitterCard: string;
  jsonLdTypes: string[];
  headings: { tag: string; text: string }[];
  imageAltCoverage: { total: number; withAlt: number; withoutAlt: number };
  internalLinks: string[];
  externalLinks: string[];
  brokenLinks: string[];
  wordCount: number;
}

export enum PublishStatus {
  DRAFT = 'Draft',
  PUBLISHED = 'Published',
  SCHEDULED = 'Scheduled',
  PRIVATE = 'Private'
}

export interface BlogArticle {
  title: string;
  content: string;
  featuredImage: string | null;
  status: PublishStatus;
  publishDate: string;

  category: {
    id: string;
    name: string;
    slug: string;
  };

  visibility: {
    showOnBlogPage: boolean;
    showOnHome: boolean;
    featuredOnHome: boolean;
  };

  blocks?: any[];
  seo: SEOData;
}

/* ================= DATABASE BLOG MODEL (MERGED) ================= */
export interface SubHeading {
  id: string;
  text: string;
}

export type LegalPageType =
  | 'privacy'
  | 'terms'
  | 'refund'
  | 'cookies'
  | 'disclaimer'
  | 'about';

export interface BlogPost {
  id: string;
  title: string;
  slug: string;

  excerpt: string;
  content: string;
  blocks?: any[];  // CMS block editor compatibility
  quote?: string;

  featuredImage?: string | null;
  image: string;
  readTime: string;
  authorBio?: string;
  authorImage?: string;
  subheadings?: SubHeading[];


  seoScore?: number;
  author: string;
  tags?: string[];

  status: PublishStatus;
  publishDate?: string;

  categories: string[];
  pageType?: LegalPageType;

  visibility?: {
  showOnBlogPage: boolean;
  showOnHome: boolean;
  featuredOnHome: boolean;
};

  views?: number;
  ctr?: number;

  createdAt: string;
  updatedAt: string;
  scheduledAt?: string;
  trashedAt?: string | null;
  deleted?: boolean;

  seo: SeoMetadata;
  seoValidation?: PersistedSeoValidation;
  validationReport?: PersistedValidationReport;

  publicUrl?: string;
  pageCategory?: PageCategory;
}


export interface SiteSettings {
  branding: {
    logoUrl: string;
    faviconUrl: string;
    primaryColor: string;
    secondaryColor: string;
    fonts: { primary: string; secondary: string };
  };
  contact: {
    email: string;
    phone: string;
    address: string;
    whatsapp: string;
  };
  social: {
    facebook: string;
    twitter: string;
    instagram: string;
    linkedin: string;
  };
  integrations: {
    googleAnalyticsId: string;
    smtpHost: string;
    webhookUrl: string;
  };
}

export interface Redirect {
  id: string;
  fromPath: string;
  toPath: string;
  type: 301 | 302;
  hits: number;
  lastHit?: string;
}

export interface FormConfig {
  id: string;
  name: string;
  fields: {
    id: string;
    label: string;
    type: 'text' | 'email' | 'tel' | 'select' | 'textarea';
    required: boolean;
    options?: string[];
  }[];
  submitAction: 'email' | 'webhook' | 'none';
  successMessage: string;
}

export interface Referral {
  id: string;
  referrerClientId: string;
  refereeName: string;
  refereePhone: string;
  propertyId?: string;
  status: ReferralStatus;
  bonusAmount: number;
  date: string;
  notes?: string;
}

export interface NearbyPlace {
  name: string;
  distance: string;
  type: PlaceType;
}

export interface PropertyDocument {
  id: string;
  title: string;
  type: 'pdf' | 'jpg' | 'doc';
  category: 'Legal' | 'Map' | 'Sanction' | 'Other';
  url: string;
  dateUploaded?: string;
}

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email?: string;

  interest?: string;
  source: string;
  status: LeadStatus;
  date: string;

  /* Property linkage */
  propertyId?: string;
  propertySlug?: string;
  propertyTitle?: string;
  locality?: string;

  /* Plot linkage */
  plotId?: string;
  plotNumber?: string;

  /* Assignment */
  assignedAgentId?: string;

  /* Notes */
  notes?: string;

  /* CRM */
  nextFollowUp?: string;

  /* Pipeline intelligence */
  createdAt?: string;
  updatedAt?: string;
  lastAgentAction?: string | null;

  activity?: {
    id: string;
    date: string;
    type: "created" | "assignment" | "status_change" | "note" | "update";
    payload: Partial<Lead>;
  }[];
}

export interface Agent {
  id: string;
  name: string;
  photo: string;
  email: string;
  phone: string;
  experience: string;
  listings: string[];
  role: AgentRole;
  status: AgentStatus;
  username?: string;
  password?: string;
  whatsapp?: string;
  territory?: string;
  about?: string;
  dateJoined?: string;
  permissions: Permission[];
  performance: {
    leadsHandled: number;
    siteVisits: number;
    closures: number;
    rating: number;
  }
}

export interface AgentApplication {
  id: string;
  name: string;
  email: string;
  phone: string;
  experience: string;
  about: string;
  preferredTerritory: string;
  preferredRole: AgentRole;
  status: 'pending' | 'approved' | 'rejected';
  dateApplied: string;
}

export interface Staff {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  photo?: string;
  bio?: string;
  designation?: string;
  status?: string;
  username?: string;
  password?: string;
  permissions?: string[];
  createdAt?: string;
}

export interface MarketUpdate {
  id: string;
  title: string;
  date: string;
  description: string;
  imageUrl: string;
  source: string;
}

export interface ClientInvestment {
  propertyId: string;
  plotId?: string;
  purchaseDate: string;
  amount: number;
  status?: string;
  nextDueDate?: string;
}

export interface ClientPayment {
  id: string;
  date: string;
  amount: number;
  type: 'Credit' | 'Debit';
  description: string;
  reference?: string;
  paymentMode?: string;
  receiptUrl?: string;
  propertyId?: string;
  whatsappSent?: boolean;
}

export interface ClientDocument {
  id: string;
  name: string;
  type: string;
  category: string;
  status: string;
  url: string;
  dateUploaded: string;
  propertyId?: string;
}

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  username: string;
  password: string;
  propertyId?: string;
  plotId?: string;
  purchaseDate?: string;
  totalAmount: number;
  investments: ClientInvestment[];
  documents: ClientDocument[];
  payments: ClientPayment[];
}

export interface Property {
  id: string;
  title: string;
  price: number;
  ratePerSqft: number;
  currentMarketRate?: number;
  locality: NagpurLocality;
  city?: string;
  type: PlotType;
  approval: ApprovalAuthority;
  plotSize: number;
  dimensions?: string;
  facing?: string;
  description: string;
  images: string[];
  imageAlts: string[];
  amenities: string[];
  status: PropertyStatus;
  dateAdded: string;
  agentId: string;
  featured?: boolean;
  coordinates: { lat: number, lng: number };
  stats: { views: number, enquiries: number };
  priceHistory?: { price: number; date: string; note: string; }[];
  seo: SeoMetadata;
  seoValidation?: PersistedSeoValidation;
  validationReport?: PersistedValidationReport;
  seoScore?: number;
  inventory?: PlotUnit[];
  nearbyPlaces?: NearbyPlace[];
  documents?: PropertyDocument[];
  marketUpdates?: MarketUpdate[];
  insights?: {
    areaDemand: string;
    appreciationTrend: string;
    connectivityRating: number;
    description: string;
  };
  publicUrl?: string;
  pageCategory?: PageCategory;
}

export interface PlotUnit {
  id: string;
  plotNumber: string;
  size: number;
  dimensions?: string;
  facing?: string;
  status: PropertyStatus;
  buyerName?: string;
  buyerPhone?: string;
  price?: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
}

export type PostStatus = 'all' | 'mine' | 'published' | 'drafts' | 'private' | 'cornerstone' | 'trash';

export interface Post {
  id: string;
  title: string;
  author: string;
  categories: string[];
  tags: string[];
  commentCount: number;
  date: string;
  seoScore: 'green' | 'orange' | 'red';
  readabilityScore: 'green' | 'orange' | 'red';
  status: PostStatus;
}

export interface SEOStats {
  rankings: number;
  rankingChange: number;
  sessions: number;
  goalCompletions: number;
  citations: number;
  impressions: string;
}

export interface ContentItem {
  id: string;
  title: string;
  url: string;
  seoHealth?: number;
  lastFetched: string;
  status: CrawlStatus | 'Pending';
  categoryId: string;
  categoryLabel: string;
  subcategoryId?: string;
  subcategoryLabel?: string;
  source: DiscoverySource;
  httpStatus?: number;
  responseTimeMs?: number;
  canonicalUrl?: string;
  seoMetaTitle?: string;
  seoMetaDescription?: string;
  keywords?: string[];
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  twitterCard?: string;
  robotsMeta?: string;
  schemaType?: string;
  wordCount?: number;
  readabilityScore?: number;
  keywordDensity?: number;
  lastPublished?: string;
  lastCrawlDate?: string;
  slug?: string;
  validation?: SeoValidationResult;
  seoValidation?: PersistedSeoValidation;
  validationReport?: PersistedValidationReport;
  weightedScore?: WeightedScoreResult;
  issues?: SeoIssueDetail[];
  contentId?: string;
  contentType?: 'blog' | 'legal' | 'property';
}

export interface AutomationLog {
  id: string;
  timestamp: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
}


export type Section = 'branding' | 'contact' | 'system' | 'performance';

export interface SettingsState {
  branding: {
    siteTitle: string;
    primaryColor: string;
    secondaryColor: string;
    primaryLogoLight: string | null;
    primaryLogoDark: string | null;
    favicon: string | null;
    footerDescription: string;
  };
  contact: {
    companyName: string;
    address: string;
    phone: string;
    whatsapp: string;
    email: string;
    facebook: string;
    instagram: string;
    linkedin: string;
    twitter: string;
  };
  system: {
    maintenanceMode: boolean;
    googleMapsApiKey: string;
    emailTemplateId: string;
  };
  seo: {
    googleAnalyticsId: string;
    googleAnalyticsPropertyId: string;
    googleSearchConsoleProperty: string;
  };
}

export interface AdminProfile {
  id?: string;
  name: string;
  email: string;
  phone?: string;
  photo: string;
  role?: string;
  permissions?: string[];
}

export type ReferralStatus = 'Pending' | 'Site Visit' | 'Converted' | 'Bonus Paid' | 'Bonus Paid (Cash)' | 'Bonus Paid (Credit)' | 'Rejected';

export type PlaceType = 'School' | 'Hospital' | 'Mall' | 'Airport' | 'Metro' | 'Highway' | 'Station' | 'Other';

/* =========================================================
   SEO ENGINE — CORE TYPES (NEW — REQUIRED FOR REAL PIPELINE)
   ========================================================= */

export type SEOPageType =
  | 'home'
  | 'property'
  | 'blog'
  | 'legal'
  | 'search'
  | "global"
  | 'system';

export interface SEOKeyword {
  keyword: string;
  intent?: 'informational' | 'commercial' | 'transactional' | 'navigational';
  difficulty?: number;
  volume?: number;
  position?: number;
  url?: string;
  lastUpdated?: string;
}

export interface SEORankingSnapshot {
  keyword: string;
  position: number;
  previousPosition?: number;
  change?: number;
  url: string;
  timestamp: string;
}

export interface SEOPageSnapshot {
  id: string;
  pageType: SEOPageType;
  pageCategory?: PageCategory;
  url: string;
  title: string;
  description?: string;

  content?: string;
  textContent?: string;

  meta?: {
    description?: string;
    canonical?: string;
  };

  canonical?: string;

  headings?: string[];

  wordCount?: number;

  images?: string[];

  schemaTypes?: string[];

  links?: {
    internal?: string[];
    external?: string[];
  };

  seoScore?: number;
  health?: number;

  keywords: SEOKeyword[];
  rankings?: SEORankingSnapshot[];

  impressions?: number;
  clicks?: number;
  ctr?: number;
  sessions?: number;

  crawlStatus?: CrawlStatus;
  crawlMetrics?: CrawlMetrics;

  lastAnalyzed: string;
}

export interface SEOEngineState {
  pages: SEOPageSnapshot[];
  keywords: SEOKeyword[];
  inventory?: SiteInventory;
  lastSync?: string;
}

/* =========================================================
   SITE DISCOVERY — PAGE INVENTORY & TAXONOMY
   ========================================================= */

export type DiscoverySource =
  | 'router'
  | 'sitemap'
  | 'cms_property'
  | 'cms_blog'
  | 'cms_legal'
  | 'navigation'
  | 'footer'
  | 'internal_link'
  | 'manual';

export interface TaxonomyNode {
  id: string;
  label: string;
  parentId: string | null;
  children?: TaxonomyNode[];
}

export interface SitePage {
  id: string;
  url: string;
  title: string;
  source: DiscoverySource;
  categoryId: string;
  subcategoryId?: string;
  categoryLabel: string;
  subcategoryLabel?: string;
  discoveredAt: string;
  seoScore?: number;
  crawlStatus?: CrawlStatus | 'Pending';
  crawlMetrics?: CrawlMetrics;
}

export interface SiteInventory {
  pages: SitePage[];
  taxonomy: TaxonomyNode[];
  totalCount: number;
  categoryCounts: Record<string, number>;
  builtAt: string;
}

export interface TaxonomyRule {
  id: string;
  priority: number;
  categoryId: string;
  categoryLabel: string;
  subcategoryId?: string;
  subcategoryLabel?: string;
  match: (url: string) => boolean;
}

/* =========================================================
   ENTERPRISE — DISCOVERY RECORDS (Phase 1)
   ========================================================= */

export interface DiscoveryRecord {
  url: string;
  title: string;
  discoveredFrom: string[];
  discoveredAt: string;
}

export interface SiteInventoryEntry {
  id: string;
  url: string;
  title: string;
  discoveredFrom: string[];
  categoryId: string;
  subcategoryId?: string;
  categoryLabel: string;
  subcategoryLabel?: string;
  source: DiscoverySource;
  discoveredAt: string;
  validatedAt?: string;
  validation?: PageValidation;
  policy?: CrawlPolicy;
}

/* =========================================================
   ENTERPRISE — CRAWL POLICY (Phase 9)
   ========================================================= */

export interface CrawlPolicy {
  isPublic: boolean;
  allowIndex: boolean;
  allowCrawl: boolean;
  includeInSitemap: boolean;
  exclusionReason?: string;
}

/* =========================================================
   ENTERPRISE — URL VALIDATION (Phase 2)
   ========================================================= */

export interface PageValidation {
  httpStatus: number;
  responseTimeMs: number;
  canonicalUrl: string;
  metaRobots: string;
  indexable: boolean;
  redirectTarget?: string;
  contentType: string;
  htmlSize: number;
  validationTimestamp: string;
}

/* =========================================================
   ENTERPRISE — HEALTH ENGINE (Phase 4)
   ========================================================= */

export type HealthFindingSeverity = 'critical' | 'high' | 'medium' | 'low';
export type HealthFindingCategory =
  | 'seo'
  | 'performance'
  | 'accessibility'
  | 'indexability'
  | 'metadata'
  | 'structured_data'
  | 'broken_links'
  | 'images'
  | 'internal_linking'
  | 'security';

export interface HealthFinding {
  id: string;
  title: string;
  description: string;
  severity: HealthFindingSeverity;
  category: HealthFindingCategory;
  affectedPages: string[];
  affectedCount: number;
  recommendation: string;
  detectedAt: string;
  metric?: number;
  threshold?: number;
}

export interface HealthScore {
  score: number;
  label: 'good' | 'needs_improvement' | 'poor';
  findingCount: number;
}

export interface WebsiteHealthReport {
  id: string;
  overall: HealthScore;
  categories: Partial<Record<HealthFindingCategory, HealthScore>>;
  findings: HealthFinding[];
  totalPages: number;
  generatedAt: string;
  inventoryId: string;
}

/* =========================================================
   ENTERPRISE — REPORTING (Phase 8)
   ========================================================= */

export type ReportType =
  | 'seo_report'
  | 'health_report'
  | 'broken_links'
  | 'metadata'
  | 'image_audit'
  | 'structured_data'
  | 'internal_linking';

export interface ReportMeta {
  id: string;
  type: ReportType;
  title: string;
  generatedAt: string;
  pageCount: number;
  findingCount: number;
}

export interface ReportSection {
  title: string;
  summary: string;
  affectedPages: string[];
  recommendations: string[];
  data: Record<string, unknown>;
}

export interface SeoReport {
  meta: ReportMeta;
  sections: ReportSection[];
  health: WebsiteHealthReport;
}

/* =========================================================
   ENTERPRISE — TAXONOMY (Phase 3)
   ========================================================= */

export const TAXONOMY_HIERARCHY = {
  marketing: {
    label: 'Marketing',
    children: ['home', 'about', 'contact', 'faq', 'agents']
  },
  property: {
    label: 'Property',
    children: ['listing', 'detail', 'agent', 'project']
  },
  blog: {
    label: 'Blog',
    children: ['article', 'category', 'tag']
  },
  legal: {
    label: 'Legal',
    children: ['privacy', 'cookie', 'refund', 'terms', 'disclaimer']
  },
  search: {
    label: 'Search',
    children: ['search', 'results']
  },
  account: {
    label: 'Account',
    children: ['login', 'register', 'dashboard']
  },
  admin: {
    label: 'Admin',
    children: ['crm', 'seo', 'settings']
  },
  system: {
    label: 'System',
    children: ['robots', 'sitemap', 'error_404', 'error_500']
  }
} as const;

export type TaxonomyCategory = keyof typeof TAXONOMY_HIERARCHY;
export type TaxonomySubcategory<
  C extends TaxonomyCategory = TaxonomyCategory
> = (typeof TAXONOMY_HIERARCHY)[C]['children'][number];

/* =========================================================
   REFACTORED SEO — COMPARISON, VALIDATION, SCORING
   ========================================================= */

export type ValidationStatus = 'pass' | 'fail' | 'missing' | 'mismatch' | 'not_checked';

export interface FallbackMeta {
  autoGenerated: boolean;
  sourceField: string;
  sourceLabel: string;
  finalValue: string;
}

export interface SeoFieldComparison {
  field: string;
  configured: string | null;
  rendered: string | null;
  status: ValidationStatus;
  difference?: string;
  fallback?: FallbackMeta;
}

export interface ValidationIssue {
  field: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  whyFailed: string;
  expectedHtml: string;
  detectedHtml: string;
  howToFix: string;
}

export interface RuleResult {
  ruleId: string;
  field: string;
  status: ValidationStatus;
  configured: string | null;
  rendered: string | null;
  difference?: string;
}

export interface PersistedValidationReport {
  pageId: string;
  validatedAt: string;
  score: number;
  status: 'Healthy' | 'Good' | 'Needs Attention' | 'Critical' | 'Not Validated';
  passed: number;
  failed: number;
  total: number;
  issues: ValidationIssue[];
  ruleResults: RuleResult[];
  renderedMetadata?: RenderedSeoData;
}

export interface PersistedSeoValidation {
  passedChecks: number;
  failedChecks: number;
  totalChecks: number;
  score: number;
  status: 'Healthy' | 'Good' | 'Needs Attention' | 'Critical' | 'Not Validated';
  failedRules: string[];
  validatedAt: string;
  comparisons?: SeoFieldComparison[];
}

export interface SeoValidationResult {
  url: string;
  comparisons: SeoFieldComparison[];
  passed: number;
  failed: number;
  total: number;
  validatedAt: string;
  score?: number;
  status?: string;
  failedRules?: string[];
  passedChecks?: number;
  failedChecks?: number;
  totalChecks?: number;
}

export interface WeightedScoreCriterion {
  id: string;
  label: string;
  weight: number;
  score: number;
  maxScore: number;
  passed: boolean;
  details?: string;
}

export interface WeightedScoreResult {
  total: number;
  maxTotal: number;
  percentage: number;
  criteria: WeightedScoreCriterion[];
  label: 'poor' | 'needs_improvement' | 'good' | 'excellent';
}

export interface SeoIssueDetail {
  criterionId: string;
  label: string;
  whyFailed: string;
  expectedHtml: string;
  detectedHtml: string;
  howToFix: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
}

export interface SeoDetailEntry {
  field: string;
  configuredValue: string | null;
  renderedValue: string | null;
  validationStatus: ValidationStatus;
  difference: string | null;
}

export interface SeoDetailsPanelData {
  title: SeoDetailEntry;
  metaDescription: SeoDetailEntry;
  canonicalUrl: SeoDetailEntry;
  focusKeywords: SeoDetailEntry;
  robots: SeoDetailEntry;
  ogTitle: SeoDetailEntry;
  ogDescription: SeoDetailEntry;
  ogImage: SeoDetailEntry;
  twitterCard: SeoDetailEntry;
  twitterTitle: SeoDetailEntry;
  twitterDescription: SeoDetailEntry;
  twitterImage: SeoDetailEntry;
  schemaType: SeoDetailEntry;
  h1Tag: SeoDetailEntry;
  headingStructure: SeoDetailEntry;
  wordCount: SeoDetailEntry;
  readability: SeoDetailEntry;
  keywordDensity: SeoDetailEntry;
}

export interface RenderedSeoData {
  title: string;
  metaDescription: string;
  canonicalUrl: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  twitterCard: string;
  twitterTitle: string;
  twitterDescription: string;
  twitterImage: string;
  robotsMeta: string;
  h1Tag: string;
  schemaTypes: string[];
  keywords: string[];
  focusKeywordsInContent: string[];
}

/* =========================================================
   LIGHTHOUSE — REAL AUDIT TYPES
   ========================================================= */

export interface LighthouseScores {
  performance: number | null;
  accessibility: number | null;
  bestPractices: number | null;
  seo: number | null;
}

export interface LighthouseMetrics {
  fcp: number | null;
  lcp: number | null;
  cls: number | null;
  inp: number | null;
  tbt: number | null;
  speedIndex: number | null;
  tti: number | null;
}

export interface LighthouseDisplayValues {
  fcp: string | null;
  lcp: string | null;
  cls: string | null;
  inp: string | null;
  tbt: string | null;
  speedIndex: string | null;
  tti: string | null;
}

export interface LighthouseOpportunity {
  id: string;
  title: string;
  description: string;
  score: number | null;
  numericValue: number | null;
  displayValue: string | null;
  potentialSavings: string | null;
  metricSavings: {
    lcpMs: number | null;
    fcpMs: number | null;
  };
}

export interface LighthouseDiagnostic {
  id: string;
  title: string;
  description: string;
  score: number | null;
  numericValue: number | null;
  displayValue: string | null;
}

export interface LighthouseResourceSummary {
  totalTransferSize: number;
  totalRequestCount: number;
  imageTransferSize: number;
  imageRequestCount: number;
  scriptTransferSize: number;
  scriptRequestCount: number;
  styleTransferSize: number;
  styleRequestCount: number;
}

export interface LighthouseAuditResult {
  id: string;
  url: string;
  timestamp: string;
  lighthouseVersion: string;
  scores: LighthouseScores;
  metrics: LighthouseMetrics;
  displayValues: LighthouseDisplayValues;
  opportunities: LighthouseOpportunity[];
  diagnostics: LighthouseDiagnostic[];
  resourceSummary: LighthouseResourceSummary;
  largestImage: string | null;
  hasCaching: boolean;
  hasCompression: boolean;
  usesModernFormats: boolean;
  renderBlockingResources: string[];
  lazyLoadingCount: number;
}

export interface LighthouseRunStatus {
  id: string;
  url: string;
  status: 'queued' | 'running' | 'complete' | 'error';
  logs: { timestamp: string; message: string; type: string }[];
  startTime: string;
  endTime: string | null;
  result: LighthouseAuditResult | null;
  error: string | null;
}

export interface LighthouseComparisonDiff {
  scores: Record<string, { before: number | null; after: number | null; delta: number | null }>;
  metrics: Record<string, { before: number | null; after: number | null; delta: number | null }>;
  timestamp: string;
}

export const SEO_SCORING_CRITERIA = [
  { id: 'title', label: 'Title', weight: 12 },
  { id: 'description', label: 'Description', weight: 10 },
  { id: 'canonical', label: 'Canonical', weight: 6 },
  { id: 'h1', label: 'H1', weight: 8 },
  { id: 'heading_structure', label: 'Heading Structure', weight: 6 },
  { id: 'images', label: 'Images', weight: 5 },
  { id: 'alt_text', label: 'Alt Text', weight: 7 },
  { id: 'internal_links', label: 'Internal Links', weight: 6 },
  { id: 'structured_data', label: 'Structured Data', weight: 10 },
  { id: 'open_graph', label: 'Open Graph', weight: 8 },
  { id: 'twitter_card', label: 'Twitter Card', weight: 6 },
  { id: 'robots', label: 'Robots', weight: 5 },
  { id: 'performance', label: 'Performance', weight: 6 },
  { id: 'accessibility', label: 'Accessibility', weight: 5 },
] as const;
