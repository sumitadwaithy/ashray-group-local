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

  seo: {
    metaTitle?: string;
    metaDescription?: string;
    ogTitle?: string;
    ogDescription?: string;
    keywords?: string[];
    canonical?: string;
  };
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

export interface SeoMetadata {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  canonicalUrl: string;
  keywords: string[];
  ogImage: string;
  schema: string;
  lastUpdated: string;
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

export interface LighthouseScores {
  performance: number;
  seo: number;
  accessibility: number;
  bestPractices: number;
}

export interface ContentItem {
  id: string;
  type: 'Property' | 'Blog';
  title: string;
  url: string;
  seoHealth: number; // 0-100
  lastFetched: string;
  status: 'Optimized' | 'Needs Review' | 'Pending';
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

  lastAnalyzed: string;
}

export interface SEOEngineState {
  pages: SEOPageSnapshot[];
  keywords: SEOKeyword[];
  lastSync?: string;
}
