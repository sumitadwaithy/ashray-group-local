import { Property, Agent, Testimonial, Client, NagpurLocality, ApprovalAuthority, PlotType, Lead, PropertyStatus, PlotUnit, NearbyPlace, PropertyDocument, ClientPayment, ClientDocument, MarketUpdate, Permission, AgentRole } from './types';
import { generateMetadata } from './utils/metadataGenerator';
import React from 'react';


import { BlogPost, PublishStatus } from './types';

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'Top 5 Investment Corridors in Nagpur for 2025',
    slug: 'top-5-investment-corridors-nagpur-2025',

    excerpt: 'Nagpur is witnessing unprecedented growth...',
    content: 'Full content here...',

    featuredImage: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?q=80&w=2000&auto=format&fit=crop',
    image: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?q=80&w=2000&auto=format&fit=crop',

    readTime: '5 min read',

    author: 'Admin',
    authorBio: 'Lead Real Estate Analyst at Ashray Group...',
    authorImage: 'https://i.pravatar.cc/150?u=admin',

    categories: ['Market Trends'],

    tags: ['Nagpur', 'Investment', 'Real Estate'],

    status: PublishStatus.PUBLISHED,

    subheadings: [
      { id: 'intro', text: 'Introduction to Growth' }
    ],

    createdAt: '2024-02-15',
    updatedAt: '2024-02-15',

    seo: {
      metaTitle: 'Top 5 Investment Corridors in Nagpur 2025',
      metaDescription: 'Discover the best areas to invest...',
      keywords: ['Nagpur Investment', 'MIHAN'],
      ogTitle: 'Top 5 Investment Corridors',
      ogDescription: 'Best investment zones',
      canonical: '/blog/top-5-investment-corridors-nagpur-2025'
    }
  }
];

export interface BlogCategory {
  id: string;
  name: string;
  slug: string;
}

export const BLOG_CATEGORIES: BlogCategory[] = [
  { id: '1', name: 'Market Trends', slug: 'market-trends' },
  { id: '2', name: 'Legal Guide', slug: 'legal-guide' },
  { id: '3', name: 'Commercial', slug: 'commercial' },
  { id: '4', name: 'Investment', slug: 'investment' },
  { id: '5', name: 'Lifestyle', slug: 'lifestyle' }
];

export const DEFAULT_VISIBILITY = {
  showOnBlogPage: true,
  showOnHome: false,
  featuredOnHome: false
};

export const COLORS = {
  primary: '#dc2626', // red-600
  primaryHover: '#b91c1c', // red-700
  white: '#ffffff',
  border: '#e2e8f0', // slate-200
  textMain: '#1e293b', // slate-800
  textMuted: '#64748b', // slate-500
};

export const ICONS = {
  Dashboard: (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
  ),
  Posts: (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
  ),
  Media: (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
  ),
  Links: (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>
  ),
  Pages: (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>
  ),
  Comments: (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
  ),
  Settings: (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
  ),
  Search: (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
  ),
  Plus: (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
  ),
  CommentIcon: (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-slate-400"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
  )
};

export const NAGPUR_LOCALITIES: NagpurLocality[] = [
  'Besa', 'Hingna', 'Wardha Road', 'Manish Nagar', 'Mihan', 'Jamtha', 'Godhani', 'Koradi', 'Kamptee Road'
];

export const APPROVAL_AUTHORITIES: ApprovalAuthority[] = [
  'NMRDA', 'NIT', 'RL', 'Gram Panchayat', 'Collector Sanctioned', 'Non Sanctioned [NULL]'
];

export const PLOT_TYPES: PlotType[] = [
  'Residential Plot', 'Commercial Plot', 'Layout', 'Industrial Plot', 'Farmhouse Land'
];

// ================= ROLE MANAGEMENT =================

export const PERMISSION_DEFINITIONS: {
  id: Permission;
  label: string;
  description: string;
}[] = [
  { id: 'page_dashboard', label: 'Dashboard Access', description: 'Access to dashboard UI and stats' },

  { id: 'page_leads', label: 'Leads Page', description: 'Access Lead Assignment page' },
  { id: 'view_all_leads', label: 'View All Leads', description: 'Can see every lead in the system' },
  { id: 'assign_leads', label: 'Assign Leads', description: 'Can assign leads to other agents' },
  { id: 'view_own_leads', label: 'View Own Leads', description: 'Only see leads assigned to them' },

  { id: 'page_properties', label: 'Properties Page', description: 'Access properties module UI' },
  { id: 'manage_properties', label: 'Manage Properties', description: 'Add and edit property details' },
  { id: 'delete_properties', label: 'Delete Properties', description: 'Remove properties from database' },
  { id: 'manage_inventory', label: 'Manage Inventory', description: 'Edit layout / plot units' },

  { id: 'page_agents', label: 'Agents Page', description: 'Access team management UI' },
  { id: 'manage_agents', label: 'Manage Agents', description: 'Create / edit agent accounts' },

  { id: 'page_applications', label: 'Applications Page', description: 'Review agent applications' },

  { id: 'view_clients', label: 'View Clients', description: 'Access client database' },
  { id: 'manage_clients', label: 'Manage Clients', description: 'Edit client records' },

  { id: 'page_blogs', label: 'Blog Manager', description: 'Access CMS blog manager' },
  { id: 'manage_content', label: 'Manage Content', description: 'Create and edit content' },

  { id: 'page_seo', label: 'SEO Manager', description: 'Access SEO module' },
  { id: 'manage_seo', label: 'Manage SEO', description: 'Edit SEO metadata' },

  { id: 'page_settings', label: 'System Settings', description: 'Access system settings UI' },
  { id: 'manage_settings', label: 'Manage Settings', description: 'Edit system configuration' },

  { id: 'view_financials', label: 'View Financials', description: 'See transactions and revenue data' },
  { id: 'view_security_logs', label: 'Security Logs', description: 'Access audit logs' }
];

export type PermissionGroup = {
  id: string;
  title: string;
  page: Permission;
  children: Permission[];
};

export const PERMISSION_GROUPS: PermissionGroup[] = [
  {
    id: 'dashboard',
    title: 'Dashboard',
    page: 'page_dashboard',
    children: []
  },
  {
    id: 'leads',
    title: 'Leads',
    page: 'page_leads',
    children: [
      'view_all_leads',
      'view_own_leads',
      'assign_leads'
    ]
  },
  {
    id: 'properties',
    title: 'Properties',
    page: 'page_properties',
    children: [
      'manage_properties',
      'delete_properties',
      'manage_inventory'
    ]
  },
  {
    id: 'agents',
    title: 'Agents',
    page: 'page_agents',
    children: ['manage_agents']
  },
  {
    id: 'clients',
    title: 'Clients',
    page: 'page_clients',
    children: ['view_clients', 'manage_clients']
  },
  {
    id: 'content',
    title: 'Content / Blog',
    page: 'page_blogs',
    children: ['manage_content']
  },
  {
    id: 'seo',
    title: 'SEO',
    page: 'page_seo',
    children: ['manage_seo']
  },
  {
    id: 'settings',
    title: 'Settings',
    page: 'page_settings',
    children: [
      'manage_settings',
      'view_financials',
      'view_security_logs'
    ]
  }
];

export const DEFAULT_ROLE_PERMISSIONS: Record<AgentRole, Permission[]> = {
  Admin: [
    'page_dashboard',

    'page_leads',
    'view_all_leads',
    'assign_leads',
    'view_own_leads',

    'page_properties',
    'manage_properties',
    'delete_properties',
    'manage_inventory',

    'page_agents',
    'manage_agents',

    'page_clients',
    'view_clients',
    'manage_clients',

    'page_blogs',
    'manage_content',

    'page_seo',
    'manage_seo',

    'page_settings',
    'manage_settings',
    'view_financials',
    'view_security_logs',

    'page_applications'
  ],

  Manager: [
    'page_dashboard',

    'page_leads',
    'view_all_leads',
    'assign_leads',
    'view_own_leads',

    'page_properties',
    'manage_properties',
    'manage_inventory',

    'page_agents',
    'manage_agents',

    'page_clients',
    'view_clients',
    'manage_clients',

    'page_blogs',
    'manage_content',

    'page_seo',
    'manage_seo',

    'view_financials',

    'page_applications'
  ],

  'Senior Agent': [
    'page_dashboard',
    'page_properties',
    'manage_properties',
    'view_own_leads',
    'page_clients',
    'view_clients'
  ],

  'Field Agent': [
    'page_dashboard',
    'page_leads',
    'view_own_leads'
  ],

  'Referral Agent': [
    'page_dashboard',
    'page_leads',
    'view_own_leads'
  ],

  'Channel Partner': [
    'page_dashboard',
    'page_properties',
    'view_own_leads'
  ]
};

// Helper to generate mock plots with rich details
const generateMockPlots = (count: number): PlotUnit[] => {
  return Array.from({ length: count }, (_, i) => {
    const num = i + 1;
    let status: PropertyStatus = 'Available';
    let buyerName = undefined;
    let buyerPhone = undefined;

    // Randomize statuses for demo
    if (num % 5 === 0) { status = 'Sold'; buyerName = 'Private Investor'; buyerPhone = '9876543210'; }
    else if (num % 7 === 0) { status = 'Reserved'; buyerName = 'Pending Approval'; }
    else if (num % 12 === 0) { status = 'Token Paid'; buyerName = 'Mr. Sharma'; }

    // Randomize Facing and Dimensions
    const facings: PlotUnit['facing'][] = ['East', 'West', 'North', 'South', 'Corner', 'Main Road'];
    const facing = facings[Math.floor(Math.random() * facings.length)];
    const size = 1500 + (num % 3) * 100;
    const width = 30 + (num % 5);
    const length = Math.floor(size / width);

    return {
      id: `plot_${num}`,
      plotNumber: `${num}`,
      size: size, 
      dimensions: `${width}x${length}`,
      facing: facing,
      status,
      buyerName,
      buyerPhone,
      price: num % 10 === 0 ? size * 2500 : undefined // Some plots have specific pricing
    };
  });
};

// Helper to create mock properties with SEO
const createMockProperty = (
  id: string,
  title: string,
  price: number,
  size: number,
  locality: NagpurLocality,
  approval: ApprovalAuthority,
  type: PlotType,
  lat: number,
  lng: number,
  images: string[],
  status: PropertyStatus = 'Available',
  views: number = 0,
  enquiries: number = 0,
  hasInventory: boolean = false
): Property => {
  const date = '2023-11-01';
  const seo = generateMetadata({
    title, locality, type, size, approval, id, price
  });

  const rate = Math.round(price / size);

  // Default mock nearby places based on locality
  const mockNearbyPlaces: NearbyPlace[] = [
      { name: 'Narayana Vidyalayam', distance: '1.5 km', type: 'School' },
      { name: 'Alexis Hospital', distance: '3.2 km', type: 'Hospital' },
      { name: 'Nagpur Metro Station', distance: '4.0 km', type: 'Metro' },
      { name: 'D-Mart', distance: '1.2 km', type: 'Mall' }
  ];

  // Default mock layout documents (General Documents)
  const mockDocuments: PropertyDocument[] = [
    { id: 'doc1', title: 'Layout Sanction Map (NMRDA)', type: 'pdf', category: 'Map', url: '#', dateUploaded: '2023-01-15' },
    { id: 'doc2', title: '7/12 Extract', type: 'pdf', category: 'Legal', url: '#', dateUploaded: '2023-01-20' },
    { id: 'doc3', title: 'RERA Registration Certificate', type: 'jpg', category: 'Sanction', url: '#', dateUploaded: '2023-02-01' },
    { id: 'doc4', title: 'Title Search Report', type: 'pdf', category: 'Legal', url: '#', dateUploaded: '2023-02-10' },
  ];

  // Default Mock Market Updates (Newspaper cuttings etc.)
  const mockMarketUpdates: MarketUpdate[] = [
      {
          id: 'mu1',
          title: 'Metro Phase 2 Sanctioned',
          date: '2023-11-20',
          description: 'The state government has officially sanctioned the Phase 2 metro line which passes 1.2km from this location, expected to boost rates by 25%.',
          imageUrl: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
          source: 'The Hitavada'
      },
      {
          id: 'mu2',
          title: '60ft DP Road Construction Starts',
          date: '2023-12-05',
          description: 'Construction for the 60ft DP road connecting Wardha Road to Besa Ghogli has commenced. This will improve connectivity significantly.',
          imageUrl: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
          source: 'Dainik Bhaskar'
      }
  ];

  return {
    id,
    title,
    price,
    ratePerSqft: rate,
    currentMarketRate: Math.round(rate * 1.304), // Simulate appreciation
    type,
    approval,
    locality,
    city: 'Nagpur',
    plotSize: size,
    dimensions: '50x60',
    facing: 'East',
    description: `Premium ${type} available for sale in ${locality}, Nagpur. This ${approval} sanctioned plot offers excellent connectivity and is ideal for investment or building your dream home.`,
    images,
    imageAlts: images.map((_, i) => `${type} in ${locality} Nagpur view ${i+1}`),
    amenities: ['Tar Road', 'Electricity', 'Water', 'Sewage', 'Garden'],
    nearbyPlaces: mockNearbyPlaces,
    documents: mockDocuments,
    marketUpdates: hasInventory ? mockMarketUpdates : [], // Only add to layout for demo
    agentId: 'a1',
    featured: true,
    dateAdded: date,
    coordinates: { lat, lng },
    seo,
    status,
    priceHistory: [
        { price: Math.round(price * 0.9), date: '2023-01-01', note: 'Launch Price' },
        { price: price, date: date, note: 'Current Price' }
    ],
    stats: { views, enquiries },
    inventory: hasInventory ? generateMockPlots(48) : undefined,
    insights: {
        areaDemand: 'High',
        appreciationTrend: '+15% since launch',
        connectivityRating: 8.5,
        description: `${locality} is seeing rapid infrastructure growth due to the new metro line phase.`
    }
  };
};

export const PROPERTIES: Property[] = [
  createMockProperty(
    'p1', 'Crystal City Layout', 2500000, 1500, 'Besa', 'NMRDA', 'Layout', 21.1098, 79.0685, 
    ['https://picsum.photos/800/600?random=1', 'https://picsum.photos/800/600?random=2'],
    'Available', 1240, 45,
    true // Has inventory (Plots 1-48)
  ),
  createMockProperty(
    'p2', 'Highway Touch Commercial Land', 8500000, 3000, 'Wardha Road', 'RL', 'Commercial Plot', 21.0543, 79.0417, 
    ['https://picsum.photos/800/600?random=3'],
    'Token Paid', 3500, 120
  ),
  createMockProperty(
    'p3', 'Green Valley Plots', 1200000, 1000, 'Hingna', 'NIT', 'Residential Plot', 21.1070, 78.9910, 
    ['https://picsum.photos/800/600?random=4'],
    'Available', 890, 15
  ),
  createMockProperty(
    'p4', 'Mihan Investment Zone', 3500000, 2000, 'Mihan', 'NMRDA', 'Industrial Plot', 21.0343, 79.0617, 
    ['https://picsum.photos/800/600?random=5'],
    'Reserved', 2100, 60
  ),
  createMockProperty(
    'p5', 'Riverside Farm Land', 5000000, 10000, 'Jamtha', 'Gram Panchayat', 'Farmhouse Land', 21.0178, 79.0263, 
    ['https://picsum.photos/800/600?random=6'],
    'Available', 1500, 30
  )
];

export const AGENTS: Agent[] = [
  {
    id: 'a1',
    name: 'Sarah Jenkins',
    photo: 'https://picsum.photos/200/200?random=20',
    email: 'sarah.j@ashray.com',
    phone: '+91 98765 43210',
    experience: '8 Years',
    listings: ['p1', 'p3'],
    whatsapp: '919876543210',
    role: 'Senior Agent',
    status: 'Active',
    territory: 'South Nagpur (Besa, Beltarodi)',
    performance: {
      leadsHandled: 142,
      siteVisits: 85,
      closures: 12,
      rating: 4.8
    },
    permissions: DEFAULT_ROLE_PERMISSIONS['Senior Agent'],
    username: 'sarah',
    password: 'password'
  },
  {
    id: 'a2',
    name: 'Michael Chen',
    photo: 'https://picsum.photos/200/200?random=21',
    email: 'michael.c@ashray.com',
    phone: '+91 98765 12345',
    experience: '12 Years',
    listings: ['p2', 'p5'],
    whatsapp: '919876512345',
    role: 'Manager',
    status: 'Active',
    territory: 'Wardha Road / Mihan',
    performance: {
      leadsHandled: 210,
      siteVisits: 50,
      closures: 28,
      rating: 4.9
    },
    permissions: DEFAULT_ROLE_PERMISSIONS['Manager'],
    username: 'michael',
    password: 'password'
  }
];

export const LEADS: Lead[] = [
  {
    id: 'l1',
    name: 'Rahul Verma',
    phone: '+91 99887 77665',
    email: 'rahul.v@gmail.com',
    interest: '2000 sqft Plot in Besa',
    status: 'New Enquiry',
    source: 'Website Form',
    date: '2023-12-10',
    notes: 'Looking for immediate purchase.'
  },
  {
    id: 'l2',
    name: 'Priya Sharma',
    phone: '+91 99887 11223',
    interest: 'Investment in Mihan',
    status: 'Contacted',
    assignedAgentId: 'a1', // Assigned to Sarah
    source: 'Facebook Ad',
    date: '2023-12-12',
    nextFollowUp: new Date(Date.now() + 86400000).toISOString().split('T')[0], // Tomorrow
    notes: 'Budget 35 Lacs. Needs loan.'
  },
  {
    id: 'l3',
    name: 'Amitabh Das',
    phone: '+91 88776 66554',
    interest: 'Farmhouse Land',
    status: 'Site Visit Scheduled',
    assignedAgentId: 'a2', // Assigned to Michael
    source: 'Walk-in',
    date: '2023-12-13',
    nextFollowUp: new Date(Date.now()).toISOString().split('T')[0], // Today
    notes: 'Wants river touch property. Visiting this Sunday.'
  },
  {
    id: 'l4',
    name: 'Sonia Mehta',
    phone: '+91 77665 55443',
    interest: 'Commercial Land Wardha Road',
    status: 'New Enquiry',
    source: 'Referral',
    date: '2023-12-14',
    notes: 'Need for showroom space.'
  }
];

// Mock Payments
// 1. Fully Paid Example
const mockPayments1: ClientPayment[] = [
    {
        id: 'pay_1',
        date: '2023-01-10',
        amount: 2500000,
        type: 'Credit',
        description: 'Full Payment via Cheque',
        reference: 'CHQ/112233',
        paymentMode: 'Cheque',
        receiptUrl: '#',
        propertyId: 'p1', // Crystal City
        whatsappSent: true
    }
];

// 2. Partial Payment Example
const mockPayments2: ClientPayment[] = [
    {
        id: 'pay_2',
        date: '2023-12-01',
        amount: 51000,
        type: 'Credit',
        description: 'Booking Amount',
        reference: 'UPI/123456',
        paymentMode: 'UPI',
        receiptUrl: '#',
        propertyId: 'p2', // Highway Touch
        whatsappSent: true
    },
    {
        id: 'pay_3',
        date: '2023-12-10',
        amount: 2500000,
        type: 'Credit',
        description: 'Part Payment (Agreement)',
        reference: 'CHQ/998877',
        paymentMode: 'Cheque',
        receiptUrl: '#',
        propertyId: 'p2',
        whatsappSent: true
    }
];

export const CLIENTS: Client[] = [
  {
    id: 'c1',
    name: 'Rajesh Kumar',
    email: 'rajesh.k@example.com',
    phone: '+91 98989 89898',
    username: 'rajesh',
    password: 'password',
    propertyId: 'p2', 
    purchaseDate: '2023-12-01',
    totalAmount: 11000000, // Total of both properties
    investments: [
        { 
            propertyId: 'p2', 
            plotId: 'plot_1', // Assume mock link
            purchaseDate: '2023-12-01', 
            amount: 8500000, 
            status: 'Dues Pending',
            nextDueDate: '2024-01-15'
        },
        { 
            propertyId: 'p1', 
            plotId: 'plot_2', // Assume mock link
            purchaseDate: '2023-01-01', 
            amount: 2500000, 
            status: 'Fully Paid'
        }
    ],
    documents: [
         {
            id: 'cd_1',
            name: 'Booking Receipt (P2)',
            type: 'pdf',
            category: 'Booking',
            status: 'Final',
            url: '#',
            dateUploaded: '2023-12-01',
            propertyId: 'p2'
        },
        {
            id: 'cd_4',
            name: 'Sale Deed (P1)',
            type: 'pdf',
            category: 'Sale Deed',
            status: 'Final',
            url: '#',
            dateUploaded: '2023-02-01',
            propertyId: 'p1'
        }
    ],
    payments: [...mockPayments1, ...mockPayments2]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Amit Patel',
    role: 'Land Investor',
    content: "Found a clear title RL plot in Besa within 3 days. The legal verification was handled by Ashray team automatically.",
    avatar: 'https://picsum.photos/100/100?random=30'
  },
  {
    id: 't2',
    name: 'Suresh Iyer',
    role: 'Home Builder',
    content: "The layout map feature helped me understand the road width and facing without visiting. Very transparent.",
    avatar: 'https://picsum.photos/100/100?random=31'
  }
];