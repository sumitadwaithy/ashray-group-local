
import React, { useState, useMemo, useEffect, useRef } from 'react';
/* Added ChevronDown to the lucide-react import list */
import { LayoutDashboard, Home, Users, Settings as SettingsIcon, Plus, X, LogOut, Trash2, Search, Pencil, Check, XCircle, Menu, Lock, User, FileText, Bell, Phone, Mail, TrendingUp, MapPin, Briefcase, UserCheck, MessageCircle, Globe, Calendar, ArrowRightCircle, Eye, EyeOff, BarChart, Grid, UserPlus, Sparkles, Compass, Ruler, IndianRupee, Navigation, FileCheck, Database, RefreshCcw, Layers, PlusCircle, MinusCircle, ChevronDown, Image, Plug } from 'lucide-react';
import { Property, Agent, AgentApplication, NagpurLocality, ApprovalAuthority, PlotType, AgentStatus, AgentRole, Lead, LeadStatus, PropertyStatus, PlotUnit, PlaceType, PropertyDocument, Client, AdminProfile, SeoMetadata } from '../types';
import { useData } from '../contexts/DataContext';
/* Added DEFAULT_ROLE_PERMISSIONS to imports from constants */
import { NAGPUR_LOCALITIES, APPROVAL_AUTHORITIES, PLOT_TYPES, DEFAULT_ROLE_PERMISSIONS, PERMISSION_DEFINITIONS, PERMISSION_GROUPS } from '../constants';
import LeafletMap from '../components/LeafletMap';
import { BlogArticle, BlogPost, PublishStatus, Post, Permission  } from '../types';
import { fetchWebsiteSettings, saveWebsiteSettings } from '../services/websiteCms';
import AdminDashboard from "./AdminDashboard";
import SEOManager from '../seo-manager/SEOManager';
import { runSeoAudit } from '../utils/seoAudit';
import { generateMetadata } from '../utils/metadataGenerator';
import { calculateAdvancedScore } from '../utils/scoreEngine';
import BlogManager from '../editor/BlogManager';
import TrashManager from '../editor/TrashManager';
import CMSBlogEditor from '../editor/CMSBlogEditor';
import Settings from '../system-settings/Settings';
import LegalPagesManager from '../editor/LegalPagesManager';

// Lifecycle Stages Config
const LEAD_STAGES: LeadStatus[] = ['New Enquiry', 'Contacted', 'Site Visit Scheduled', 'Negotiation', 'Closed', 'Lost'];
const PROPERTY_STATUSES: PropertyStatus[] = ['Available', 'Reserved', 'Token Paid', 'Sold', 'Blocked'];

// Approximate coordinates for localities to auto-center the map
const LOCALITY_COORDS: Record<string, { lat: number; lng: number }> = {
  'Besa': { lat: 21.1098, lng: 79.0685 },
  'Hingna': { lat: 21.1070, lng: 78.9910 },
  'Wardha Road': { lat: 21.0543, lng: 79.0417 },
  'Manish Nagar': { lat: 21.1167, lng: 79.0667 },
  'Mihan': { lat: 21.0343, lng: 79.0617 },
  'Jamtha': { lat: 21.0178, lng: 79.0263 },
  'Godhani': { lat: 21.2036, lng: 79.0433 },
  'Koradi': { lat: 21.2333, lng: 79.0833 },
  'Kamptee Road': { lat: 21.1789, lng: 79.1122 },
  'Umred Road': { lat: 21.1120, lng: 79.1230 }
};

const DEFAULT_COORDS = { lat: 21.1458, lng: 79.0882 }; // Nagpur Center

const AVAILABLE_AMENITIES = [
  'Tar Road', 'Electricity', 'Water', 'Sewage', 'Garden',
  'Security', 'Gated Community', 'Corner Plot', 'Clubhouse', 
  'Gym', 'Swimming Pool', 'Play Area', 'Street Lights', 'Vastu Compliant'
];

const DEFAULT_ADMIN_USERNAME = 'admin';
const DEFAULT_ADMIN_PASSWORD = 'ashray123';

interface AdminLoginProps {
  username: string;
  password: string;
  showPassword: boolean;
  showResetModal: boolean;
  newAdminPassword: string;
  loginError: string;
  onUsernameChange: (value: string) => void;
  onPasswordChange: (value: string) => void;
  onTogglePassword: () => void;
  onForgotPassword: () => void;
  onNewPasswordChange: (value: string) => void;
  onCloseReset: () => void;
  onResetPassword: () => void;
  onSubmit: (event: React.FormEvent) => void;
}

const AdminLogin: React.FC<AdminLoginProps> = ({
  username,
  password,
  showPassword,
  showResetModal,
  newAdminPassword,
  loginError,
  onUsernameChange,
  onPasswordChange,
  onTogglePassword,
  onForgotPassword,
  onNewPasswordChange,
  onCloseReset,
  onResetPassword,
  onSubmit,
}) => (
  <div className="min-h-screen bg-gray-50 font-sans">
    <div className="h-2 bg-red-700" />
    <header className="bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto h-20 px-5 sm:px-8 flex items-center justify-between">
        <a href="/" className="flex items-center gap-3 group" aria-label="Back to Ashray Group website">
          <img src="/logo.png" alt="Ashray Group" className="h-11 w-auto object-contain" />
          <span className="font-playfair text-2xl font-black tracking-tight text-gray-900">
            Ashray <span className="text-red-600">Group</span>
          </span>
        </a>
        <a href="/" className="text-sm font-bold text-gray-500 hover:text-red-600 transition-colors">
          Back to Website
        </a>
      </div>
    </header>

    <main className="max-w-6xl mx-auto px-5 py-10 sm:px-8 lg:py-16">
      <div className="grid overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-xl shadow-gray-200/50 lg:grid-cols-[1.05fr_0.95fr]">
        <section className="relative overflow-hidden bg-red-700 px-8 py-12 text-white sm:px-12 lg:py-16">
          <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-yellow-400/20" />
          <div className="absolute -bottom-28 -left-20 h-72 w-72 rounded-full border-[28px] border-white/10" />
          <div className="relative flex h-full flex-col justify-between gap-16">
            <div>
              <span className="inline-flex items-center rounded-full bg-yellow-400 px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-red-900">
                Admin Portal
              </span>
              <h1 className="mt-7 max-w-md font-playfair text-4xl font-black leading-tight sm:text-5xl">
                Manage Ashray Group with confidence.
              </h1>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-red-100 sm:text-base">
                Access properties, leads, agents, and the tools that keep your real-estate business moving.
              </p>
            </div>
            <div className="flex items-center gap-3 text-sm font-semibold text-red-100">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 border border-white/20">
                <Lock size={18} />
              </span>
              Secure workspace access
            </div>
          </div>
        </section>

        <section className="px-8 py-12 sm:px-12 lg:py-16">
          <div className="mx-auto max-w-sm">
            <p className="text-[11px] font-black uppercase tracking-[0.2em] text-red-600">Welcome back</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-gray-900">Sign in to your account</h2>
            <p className="mt-3 text-sm leading-relaxed text-gray-500">Use your admin or team credentials to continue.</p>

            {loginError && (
              <div className="mt-7 flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                <XCircle className="mt-0.5 shrink-0" size={18} />
                <span>{loginError}</span>
              </div>
            )}

            <form onSubmit={onSubmit} className="mt-8 space-y-5">
              <div>
                <label htmlFor="admin-username" className="mb-2 block text-xs font-black uppercase tracking-wider text-gray-600">Username</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    id="admin-username"
                    type="text"
                    autoComplete="username"
                    value={username}
                    onChange={(event) => onUsernameChange(event.target.value)}
                    placeholder="Enter your username"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-11 pr-4 text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-red-500 focus:bg-white focus:ring-4 focus:ring-red-500/10"
                  />
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between gap-4">
                  <label htmlFor="admin-password" className="block text-xs font-black uppercase tracking-wider text-gray-600">Password</label>
                  <button type="button" onClick={onForgotPassword} className="text-xs font-bold text-red-600 hover:text-red-700 hover:underline">Forgot password?</button>
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    id="admin-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={password}
                    onChange={(event) => onPasswordChange(event.target.value)}
                    placeholder="Enter your password"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-11 pr-12 text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-red-500 focus:bg-white focus:ring-4 focus:ring-red-500/10"
                  />
                  <button type="button" onClick={onTogglePassword} aria-label={showPassword ? 'Hide password' : 'Show password'} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-red-600 transition-colors">
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-4 text-sm font-black uppercase tracking-widest text-white shadow-lg shadow-red-600/25 transition-all hover:bg-red-700 hover:shadow-red-600/35 active:scale-[0.98]">
                Sign in to workspace <ArrowRightCircle size={18} />
              </button>
            </form>
          </div>
        </section>
      </div>
    </main>

    {showResetModal && (
      <div className="fixed inset-0 z-[6000] flex items-center justify-center bg-gray-900/50 p-5 backdrop-blur-sm">
        <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-7 shadow-2xl sm:p-9">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[11px] font-black uppercase tracking-[0.2em] text-red-600">Security</p>
              <h3 className="mt-2 text-2xl font-black text-gray-900">Reset password</h3>
              <p className="mt-2 text-sm text-gray-500">Choose a new password for the administrator account.</p>
            </div>
            <button type="button" onClick={onCloseReset} className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-700" aria-label="Close reset password dialog">
              <X size={20} />
            </button>
          </div>
          <input
            type="password"
            autoFocus
            value={newAdminPassword}
            onChange={(event) => onNewPasswordChange(event.target.value)}
            placeholder="New password"
            className="mt-7 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-red-500 focus:bg-white focus:ring-4 focus:ring-red-500/10"
          />
          <div className="mt-6 flex justify-end gap-3">
            <button type="button" onClick={onCloseReset} className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-bold text-gray-600 hover:bg-gray-50">Cancel</button>
            <button type="button" onClick={onResetPassword} className="rounded-xl bg-red-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-red-700">Reset password</button>
          </div>
        </div>
      </div>
    )}
  </div>
);

const Admin: React.FC = () => {
  const { 
    properties, addProperty, updateProperty, deleteProperty,
    agents, addAgent, updateAgent, deleteAgent,
    applications, removeApplication, updateApplicationStatus, addApplication,
    leads, updateLead, deleteLead,
    clients, addClient, updateClient, deleteClient, assignPlotToClient,
    blogs, addBlog, updateBlog,
    staff
  } = useData();

  // Auth & State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [blogSaveHandler, setBlogSaveHandler] = useState<(() => void) | null>(null);
  const [quickEditId, setQuickEditId] = useState<string | null>(null);
  const [editorMode, setEditorMode] = useState<'full' | 'quick'>('full');
  const [previewId, setPreviewId] = useState<string | null>(null);
  const [currentUser, setCurrentUser] = useState<{id: string; name: string; role: string; permissions: Permission[]} | null>(null);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [showResetModal, setShowResetModal] = useState(false);
  const [newAdminPassword, setNewAdminPassword] = useState('');
  const [cmsAdmin, setCmsAdmin] = useState<{ username: string; password: string; profile: AdminProfile | null }>({
    username: DEFAULT_ADMIN_USERNAME,
    password: DEFAULT_ADMIN_PASSWORD,
    profile: null,
  });

  useEffect(() => {
    fetchWebsiteSettings().then((settings) => {
      if (settings?.admin) {
        setCmsAdmin({
          username: settings.admin.username || DEFAULT_ADMIN_USERNAME,
          password: settings.admin.password || DEFAULT_ADMIN_PASSWORD,
          profile: (settings.admin.profile as AdminProfile) || null,
        });
      }
    });
  }, []);

  const [activeTab, setActiveTab] = useState<
    | 'dashboard'
    | 'properties'
    | 'agents'
    | 'applications'
    | 'leads'
    | 'my-leads'
    | 'seo'
    | 'blogs'
    | 'settings'
  >('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  useEffect(() => {
    setIsSidebarOpen(false);
  }, [activeTab]);

  // Fix: Adding missing state for SEO management
  const [selectedPage, setSelectedPage] = useState('Home');
  const [seoForm, setSeoForm] = useState({
    metaTitle: '',
    metaDescription: '',
    focusKeyword: '',
    ogTitle: '',
    ogDescription: '',
  });

  // Property Modal
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [propertyImages, setPropertyImages] = useState<string[]>([]);
  const [propertyForm, setPropertyForm] = useState<Partial<Property>>({
    title: '', price: 0, plotSize: 0, type: 'Residential Plot', approval: 'NMRDA', locality: 'Besa', city: 'Nagpur', dimensions: '', description: '', coordinates: LOCALITY_COORDS['Besa'], status: 'Available', amenities: [], nearbyPlaces: [], documents: []
  });

  // State for new place input
  const [newPlace, setNewPlace] = useState<{name: string, distance: string, type: PlaceType}>({
    name: '', distance: '', type: 'School'
  });

  // State for new document input
  const [newDoc, setNewDoc] = useState<{title: string, category: 'Legal' | 'Map' | 'Sanction' | 'Other'}>({
    title: '', category: 'Sanction'
  });
  
  // Inventory Management State
  const [editingPlot, setEditingPlot] = useState<PlotUnit | null>(null);
  const [genParams, setGenParams] = useState({ count: 50, start: 1 });

  // Agent Modal
  const [isAgentModalOpen, setIsAgentModalOpen] = useState(false);
  const [editingAgentId, setEditingAgentId] = useState<string | null>(null);
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});
  const [editingPermissions, setEditingPermissions] = useState<Permission[]>([]);
  const [permSearch, setPermSearch] = useState('');

    const togglePermission = (perm: Permission) => {
    if (editingPermissions.includes(perm)) {
      setEditingPermissions(editingPermissions.filter(p => p !== perm));
    } else {
      setEditingPermissions([...editingPermissions, perm]);
    }
  };

  const toggleGroup = (group: Permission[], enabled: boolean) => {
    if (enabled) {
      const merged = Array.from(new Set([...editingPermissions, ...group]));
      setEditingPermissions(merged);
    } else {
      setEditingPermissions(editingPermissions.filter(p => !group.includes(p)));
    }
  };

  const [agentForm, setAgentForm] = useState<Partial<Agent>>({
    name: '', email: '', phone: '', experience: '', role: 'Field Agent', status: 'Active', territory: '', username: '', password: '', photo: '', permissions: [], performance: { leadsHandled: 0, siteVisits: 0, closures: 0, rating: 5 }
  });

  const togglePage = (
  group: (typeof PERMISSION_GROUPS)[number],
  enabled: boolean
) => {
  setEditingPermissions(prev => {
    const next = new Set(prev);

    if (enabled) {
      next.add(group.page);
      group.children.forEach(p => next.add(p));
    } else {
      next.delete(group.page);
      group.children.forEach(p => next.delete(p));
    }

    return Array.from(next);
  });
};

const toggleChild = (perm: Permission, enabled: boolean) => {
  setEditingPermissions(prev => {
    const next = new Set(prev);
    if (enabled) next.add(perm);
    else next.delete(perm);
    return Array.from(next);
  });
};

const toggleGroupOpen = (id: string) => {
  setOpenGroups(prev => ({ ...prev, [id]: !prev[id] }));
};

const filteredGroups = useMemo(() => {
  if (!permSearch) return PERMISSION_GROUPS;

  const q = permSearch.toLowerCase();

  return PERMISSION_GROUPS.map(g => ({
    ...g,
    children: g.children.filter(c =>
      c.toLowerCase().includes(q) ||
      g.title.toLowerCase().includes(q)
    )
  }));
}, [permSearch]);

  // Lead State
  const [leadFilter, setLeadFilter] = useState<'all' | 'unassigned'>('all');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    const isEmergencyLogin = username === 'admin' && password === 'ashray123';
    const isSettingsLogin = username === cmsAdmin.username && password === cmsAdmin.password;

    if (isEmergencyLogin || isSettingsLogin) {
    setIsAuthenticated(true);

    setCurrentUser({
      id: 'admin',
      name: cmsAdmin.profile?.name || 'Super Admin',
      role: 'Admin',
      permissions: [] as Permission[]
    });
    return;
  }

    const agent = agents.find(a => (a.username === username || a.email === username) && a.password === password);
    if (agent) {
      if (agent.status !== 'Active') {
        setLoginError('Your account is currently ' + agent.status + '. Please contact Admin.');
        return;
      }
      setIsAuthenticated(true);
      setCurrentUser({ id: agent.id, name: agent.name, role: agent.role || 'Agent', permissions: agent.permissions || [] });
      return;
    }

    const staffMember = staff.find(s => s.username === username && s.password === password);
    if (staffMember) {
      if (staffMember.status !== 'ACTIVE') {
        setLoginError('Your account is currently inactive. Please contact Admin.');
        return;
      }
      setIsAuthenticated(true);
      setCurrentUser({ id: staffMember.id, name: staffMember.name, role: staffMember.role || 'Staff', permissions: [] as Permission[] });
      return;
    }
    setLoginError('Invalid credentials. Please check your username/password.');
  };

  const handleAdminPasswordReset = async () => {
  if (!newAdminPassword || newAdminPassword.length < 4) {
    alert('Password must be at least 4 characters.');
    return;
  }

    const settings = await fetchWebsiteSettings();
    const currentAdmin = settings?.admin || {};
    const ok = await saveWebsiteSettings({
      branding: settings?.branding || {} as any,
      contact: settings?.contact || {} as any,
      seo: settings?.seo || {} as any,
      admin: {
        ...currentAdmin,
        username: cmsAdmin.username,
        password: newAdminPassword,
        profile: cmsAdmin.profile,
      },
    });
    if (ok) {
      setCmsAdmin(prev => ({ ...prev, password: newAdminPassword }));
      alert('Admin password updated successfully.');
    } else {
      alert('Failed to save password to CMS.');
    }

    setNewAdminPassword('');
    setShowResetModal(false);
};

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    setUsername('');
    setPassword('');

    window.location.href = "/";
  };

  const myLeads = useMemo(() => leads.filter(l => l.assignedAgentId === currentUser?.id), [leads, currentUser]);
  const unassignedLeads = useMemo(() => leads.filter(l => !l.assignedAgentId), [leads]);
  const displayLeads = leadFilter === 'unassigned' ? unassignedLeads : leads;

  const hasPermission = (perm: Permission) => {
    if (!currentUser) return false;

    // ✅ SUPER ADMIN BYPASS
    if (currentUser.id === 'admin') return true;

    return currentUser.permissions.includes(perm);
  };

  // --- Handlers for Forms ---
  const handlePropertyImagesUpload = (files: FileList | null) => {
    if (!files) return;

    const readers = Array.from(files).map(file => {
      return new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string);
        reader.readAsDataURL(file);
      });
    });

    Promise.all(readers).then(images => {
      setPropertyImages(prev => [...prev, ...images]);
    });
  };

  const resetPropertyForm = () => {
    setPropertyForm({ title: '', price: 0, plotSize: 0, type: 'Residential Plot', approval: 'NMRDA', locality: 'Besa', city: 'Nagpur', dimensions: '', description: '', coordinates: LOCALITY_COORDS['Besa'], status: 'Available', amenities: [], nearbyPlaces: [], documents: [] });
    setPropertyImages([]); 
    setEditingId(null);
    setEditingPlot(null);
    setNewPlace({ name: '', distance: '', type: 'School' });
    setNewDoc({ title: '', category: 'Sanction' });
  };

  const handleLocalityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newLocality = e.target.value as NagpurLocality;
    const newCoords = LOCALITY_COORDS[newLocality] || DEFAULT_COORDS;
    setPropertyForm({ 
      ...propertyForm, 
      locality: newLocality,
      coordinates: newCoords 
    });
  };

  const handleMapPin = (lat: number, lng: number) => {
    setPropertyForm({ ...propertyForm, coordinates: { lat, lng } });
  };

  const toggleAmenity = (amenity: string) => {
    const current = propertyForm.amenities || [];
    const updated = current.includes(amenity)
        ? current.filter(a => a !== amenity)
        : [...current, amenity];
    setPropertyForm({ ...propertyForm, amenities: updated });
  };

  const handleAddPlace = () => {
    if (newPlace.name && newPlace.distance) {
      setPropertyForm(prev => ({
        ...prev,
        nearbyPlaces: [...(prev.nearbyPlaces || []), { ...newPlace, distance: `${newPlace.distance} km` }]
      }));
      setNewPlace({ name: '', distance: '', type: 'School' });
    }
  };

  const handleRemovePlace = (index: number) => {
     setPropertyForm(prev => ({
        ...prev,
        nearbyPlaces: prev.nearbyPlaces?.filter((_, i) => i !== index)
     }));
  };

  const handleAddDocument = () => {
    if (newDoc.title) {
        const doc: PropertyDocument = {
            id: `doc_${Date.now()}`,
            title: newDoc.title,
            category: newDoc.category,
            type: 'pdf',
            url: '#' // Mock URL
        };
        setPropertyForm(prev => ({
            ...prev,
            documents: [...(prev.documents || []), doc]
        }));
        setNewDoc({ title: '', category: 'Sanction' });
    }
  };

  const handleRemoveDocument = (index: number) => {
      setPropertyForm(prev => ({
          ...prev,
          documents: prev.documents?.filter((_, i) => i !== index)
      }));
  };

  const handleSaveProperty = (e: React.FormEvent) => {
  e.preventDefault();

  const slug =
    propertyForm.seo?.slug ||
    propertyForm.title
      ?.toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-");

  const finalProperty: Property = {
    ...(propertyForm as Property),

    id: editingId || `prop_${Date.now()}`,

    images: propertyImages.length
      ? propertyImages
      : ['https://picsum.photos/800/600?random=' + Date.now()],

    imageAlts: [],
    amenities: propertyForm.amenities || [],
    nearbyPlaces: propertyForm.nearbyPlaces || [],
    documents: propertyForm.documents || [],
    inventory: propertyForm.inventory || [],

    agentId: propertyForm.agentId || 'a1',
    dateAdded: propertyForm.dateAdded || new Date().toISOString(),

    // ⭐ CRITICAL — ALWAYS GUARANTEE SEO OBJECT
    seo: {
  slug: slug ?? propertyForm.title ?? `property-${Date.now()}`,

  metaTitle:
    propertyForm.seo?.metaTitle ??
    propertyForm.title ??
    "Property",

  metaDescription:
    propertyForm.seo?.metaDescription ??
    (propertyForm.description
      ? propertyForm.description.slice(0, 160)
      : ""),

  canonicalUrl: "",

  focusKeywords: propertyForm.seo?.focusKeywords ?? [],

  ogImage:
    propertyImages[0] ??
    propertyForm.images?.[0] ??
    "",

  structuredData: propertyForm.seo?.structuredData ?? "",
  robots: propertyForm.seo?.robots ?? "index,follow",
  ogTitle: propertyForm.seo?.ogTitle ?? propertyForm.title ?? "",
  ogDescription: propertyForm.seo?.ogDescription ?? propertyForm.seo?.metaDescription ?? "",
  twitterCard: propertyForm.seo?.twitterCard ?? "summary_large_image",
  twitterTitle: propertyForm.seo?.twitterTitle ?? propertyForm.seo?.ogTitle ?? propertyForm.title ?? "",
  twitterDescription: propertyForm.seo?.twitterDescription ?? propertyForm.seo?.ogDescription ?? propertyForm.seo?.metaDescription ?? "",
  twitterImage: propertyForm.seo?.twitterImage ?? propertyImages[0] ?? ""
}
    };

  if (editingId) {
    updateProperty(editingId, finalProperty);
  } else {
    addProperty(finalProperty);
  }

  setIsAddModalOpen(false);
  resetPropertyForm();
};

  const handleEditProperty = (p: Property) => {
    setEditingId(p.id);
    setPropertyForm(p);
    setPropertyImages(p.images || []);
    setIsAddModalOpen(true);
  };
  const handleSaveAgent = (e: React.FormEvent) => {
    e.preventDefault();

    const payload: Agent = {
      ...(agentForm as Agent),
      id: editingAgentId || `agent_${Date.now()}`,
      photo:
        agentForm.photo ||
        `https://ui-avatars.com/api/?name=${agentForm.name}&background=random`,
      listings: agentForm.listings || [],
      whatsapp: agentForm.phone?.replace(/[^0-9]/g, '') || '',
      username:
        agentForm.username ||
        agentForm.email?.split('@')[0] ||
        'agent',
      password: agentForm.password || 'password123',
      performance:
        agentForm.performance || {
          leadsHandled: 0,
          siteVisits: 0,
          closures: 0,
          rating: 5
        },

      // 🔴 CRITICAL — real duty assignment
      permissions: editingPermissions.length
        ? editingPermissions
        : DEFAULT_ROLE_PERMISSIONS[(agentForm.role || 'Field Agent') as AgentRole]
    };

    if (editingAgentId) updateAgent(editingAgentId, payload);
    else addAgent(payload);

    setIsAgentModalOpen(false);
    setEditingAgentId(null);
    setEditingPermissions([]);

    setAgentForm({
      name: '',
      email: '',
      phone: '',
      experience: '',
      role: 'Field Agent',
      status: 'Active',
      territory: '',
      username: '',
      password: '',
      photo: '',
      permissions: [],
      performance: { leadsHandled: 0, siteVisits: 0, closures: 0, rating: 5 }
    });
  };
  const handleEditAgent = (a: Agent) => {
    setEditingAgentId(a.id);
    setAgentForm(a);

    // 🔴 load permissions correctly
    setEditingPermissions(
      a.permissions?.length
        ? a.permissions
        : DEFAULT_ROLE_PERMISSIONS[a.role || 'Field Agent']
    );

    setIsAgentModalOpen(true);
  };

  

  // Fix: handleApproveApplication was assigning a string 'admin' to permissions which is not a valid type.
  const handleApproveApplication = (app: AgentApplication) => {
    updateApplicationStatus(app.id, 'approved');

    // preload agent form from application
    setAgentForm({
      name: app.name,
      email: app.email,
      phone: app.phone,
      experience: app.experience,
      role: app.preferredRole || 'Field Agent',
      status: 'Active',
      territory: app.preferredTerritory || 'Nagpur General',
      username: app.email.split('@')[0],
      password: '',
      photo: '',
      permissions: [],
      performance: { leadsHandled: 0, siteVisits: 0, closures: 0, rating: 5 }
    });

    // preload permissions based on role
    const role = app.preferredRole || 'Field Agent';
    setEditingPermissions(DEFAULT_ROLE_PERMISSIONS[role]);

    // IMPORTANT → ensure new agent (not edit)
    setEditingAgentId(null);

    // open modal
    setIsAgentModalOpen(true);

  };
  const handleRejectApplication = (app: AgentApplication) => { if (window.confirm(`Reject?`)) updateApplicationStatus(app.id, 'rejected'); };
  
  // Property Status Change Handler
  const handlePropertyStatusChange = (id: string, status: PropertyStatus) => {
    updateProperty(id, { status });
  };

  // Lead Handlers
  const handleAssignLead = (leadId: string, agentId: string) => {
    updateLead(leadId, { assignedAgentId: agentId });
  };

  const handleLeadStatusChange = (leadId: string, status: LeadStatus) => {
    updateLead(leadId, { status });
  };

  // Inventory Handlers
  const handleGenerateInventory = () => {
    const newInventory: PlotUnit[] = Array.from({ length: genParams.count }, (_, i) => ({
      id: `plot_${Date.now()}_${i}`,
      plotNumber: `${genParams.start + i}`,
      size: propertyForm.plotSize || 1500,
      status: 'Available',
      dimensions: propertyForm.dimensions
    }));
    setPropertyForm({ ...propertyForm, inventory: newInventory });
  };

  const handleUpdatePlot = (plot: PlotUnit) => {
      // 1. Update LOCAL UI state immediately so the grid refreshes in modal
      if (propertyForm.inventory) {
          const updatedInventory = propertyForm.inventory.map(p => p.id === plot.id ? plot : p);
          setPropertyForm({...propertyForm, inventory: updatedInventory});
      }

      // 2. Determine if we need to sync with Client Database
      const isAssignment = ['Sold', 'Reserved', 'Token Paid'].includes(plot.status);
      
      // 3. Save to Global State
      if (editingId && isAssignment && plot.buyerName && plot.buyerPhone) {
          // This calls the Smart Sync function
          assignPlotToClient(editingId, plot.id, {
              name: plot.buyerName,
              phone: plot.buyerPhone,
              amount: plot.price || propertyForm.price, // Fallback to property base price
              status: plot.status
          });
      } else if (editingId) {
          // Standard Update without Client Sync (e.g. changing dimensions or making available)
          if (propertyForm.inventory) {
             const cleanPlot = { ...plot };
             if (cleanPlot.status === 'Available') {
                 delete cleanPlot.buyerName;
                 delete cleanPlot.buyerPhone;
             }
             const updatedInventory = propertyForm.inventory.map(p => p.id === plot.id ? cleanPlot : p);
             updateProperty(editingId, { inventory: updatedInventory });
          }
      }
      
      setEditingPlot(null);
  };

  const getStatusColorAdmin = (status: string) => {
    switch(status) {
        case 'Available': return 'bg-green-500 text-white border-green-600';
        case 'Reserved': return 'bg-yellow-400 text-yellow-900 border-yellow-500';
        case 'Token Paid': return 'bg-yellow-500 text-yellow-950 border-yellow-600';
        case 'Sold': return 'bg-red-600 text-white border-red-700';
        case 'Blocked': return 'bg-gray-500 text-white border-gray-600';
        default: return 'bg-red-600 text-white';
    }
  };

  const handleQuickEdit = (id: string) => {
  setQuickEditId(id);
};

const handleTrash = (ids: string[]) => {
  ids.forEach(id => {
    const blog = blogs.find(b => b.id === id);
    if (!blog) return;

    updateBlog(id, {
      trashedAt: new Date().toISOString()
    });
  });
};

const handlePreview = (id: string) => {
  setPreviewId(id);
};



  // Fix: autoGenerateSeo was using undefined names 'selectedPage' and 'setSeoForm'
  const autoGenerateSeo = () => {
    const siteName = "Ashray Group";
    const page = selectedPage || "Home";

    setSeoForm({
      metaTitle: `${page} | ${siteName} – Premium Plots in Nagpur`,
      metaDescription: `Explore ${page} at ${siteName}. Verified residential and commercial plots in Nagpur with best pricing and legal approvals.`,
      focusKeyword: `${page} property Nagpur`,
      ogTitle: `${page} – ${siteName}`,
      ogDescription: `Buy verified plots and properties in Nagpur with ${siteName}.`,
    });
  };

  // SEO Preview Calculation
  const seoPreview = propertyForm.title ? generateMetadata({
    title: propertyForm.title,
    locality: propertyForm.locality as NagpurLocality || 'Besa',
    type: propertyForm.type || 'Residential Plot',
    size: propertyForm.plotSize || 0,
    approval: propertyForm.approval as ApprovalAuthority || 'NMRDA',
    id: editingId || 'new-property',
    price: propertyForm.price || 0
  }) : null;

  if (!isAuthenticated) return (
    <AdminLogin
      username={username}
      password={password}
      showPassword={showPassword}
      showResetModal={showResetModal}
      newAdminPassword={newAdminPassword}
      loginError={loginError}
      onUsernameChange={setUsername}
      onPasswordChange={setPassword}
      onTogglePassword={() => setShowPassword(!showPassword)}
      onForgotPassword={() => setShowResetModal(true)}
      onNewPasswordChange={setNewAdminPassword}
      onCloseReset={() => setShowResetModal(false)}
      onResetPassword={handleAdminPasswordReset}
      onSubmit={handleLogin}
    />
  );

  // Legacy login markup is kept inactive while the authenticated admin UI is migrated separately.
  if (false) return (
  <div
    className="min-h-screen flex relative overflow-hidden"
    style={{ background: '#ffffff', fontFamily: 'sans-serif' }}
  >
    {/* ── Architectural grid background ── */}
    <div
      className="absolute inset-0 z-0 pointer-events-none"
      style={{
        backgroundImage: `
          linear-gradient(rgba(220,38,38,0.045) 1px, transparent 1px),
          linear-gradient(90deg, rgba(220,38,38,0.045) 1px, transparent 1px)
        `,
        backgroundSize: '80px 80px',
      }}
    />
 
    {/* ── Brand glow — top-left ── */}
    <div
      className="absolute pointer-events-none"
      style={{
        top: '-200px',
        left: '-200px',
        width: '600px',
        height: '600px',
        background: 'radial-gradient(circle, rgba(220,38,38,0.07) 0%, transparent 70%)',
        zIndex: 0,
      }}
    />
 
    {/* ════════════════════════════════════════
        LEFT BRAND PANEL
    ════════════════════════════════════════ */}
    <div
      className="hidden lg:flex lg:w-1/2 relative z-10 flex-col justify-between"
      style={{ padding: '56px 64px', borderRight: '1px solid rgba(220,38,38,0.12)' }}
    >
      {/* Top-left corner bracket */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
        <div
          style={{
            width: '52px',
            height: '52px',
            borderTop: '1px solid rgba(220,38,38,0.4)',
            borderLeft: '1px solid rgba(220,38,38,0.4)',
            marginBottom: '48px',
          }}
        />
 
        {/* Ghost AG watermark */}
        <div
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: '168px',
            fontWeight: 300,
            lineHeight: 0.9,
            color: 'rgba(220,38,38,0.07)',
            letterSpacing: '-6px',
            userSelect: 'none',
            marginLeft: '-8px',
          }}
        >
          AG
        </div>
 
        {/* Brand rule */}
        <div
          style={{
            height: '1px',
            width: '260px',
            background: 'linear-gradient(90deg, rgba(220,38,38,0.55), transparent)',
            marginTop: '-8px',
            marginBottom: '28px',
          }}
        />
 
        <h1
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: '44px',
            fontWeight: 500,
            color: '#111827',
            lineHeight: 1.15,
            letterSpacing: '0.02em',
            margin: 0,
          }}
        >
          Ashray Group
        </h1>
 
        <p
          style={{
            color: '#6b7280',
            fontSize: '11px',
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            marginTop: '14px',
            fontWeight: 400,
          }}
        >
          Real Estate &amp; Private Lending
        </p>
 
        {/* Architectural lines decoration */}
        <svg
          width="220"
          height="120"
          viewBox="0 0 220 120"
          fill="none"
          style={{ marginTop: '64px', opacity: 0.18 }}
        >
          {/* Building silhouette */}
          <rect x="0"  y="60" width="30" height="60" stroke="#dc2626" strokeWidth="0.8" />
          <rect x="35" y="40" width="40" height="80" stroke="#dc2626" strokeWidth="0.8" />
          <rect x="80" y="20" width="50" height="100" stroke="#dc2626" strokeWidth="0.8" />
          <rect x="135" y="50" width="35" height="70" stroke="#dc2626" strokeWidth="0.8" />
          <rect x="175" y="70" width="45" height="50" stroke="#dc2626" strokeWidth="0.8" />
          {/* Windows */}
          <rect x="6"   y="68" width="7" height="7" stroke="#dc2626" strokeWidth="0.5" />
          <rect x="17"  y="68" width="7" height="7" stroke="#dc2626" strokeWidth="0.5" />
          <rect x="42"  y="50" width="7" height="7" stroke="#dc2626" strokeWidth="0.5" />
          <rect x="57"  y="50" width="7" height="7" stroke="#dc2626" strokeWidth="0.5" />
          <rect x="88"  y="30" width="8" height="8" stroke="#dc2626" strokeWidth="0.5" />
          <rect x="105" y="30" width="8" height="8" stroke="#dc2626" strokeWidth="0.5" />
          <rect x="88"  y="46" width="8" height="8" stroke="#dc2626" strokeWidth="0.5" />
          <rect x="105" y="46" width="8" height="8" stroke="#dc2626" strokeWidth="0.5" />
          {/* Ground line */}
          <line x1="0" y1="119.5" x2="220" y2="119.5" stroke="#dc2626" strokeWidth="0.8" />
        </svg>
      </div>
 
      {/* Bottom-right corner bracket */}
      <div
        style={{
          width: '52px',
          height: '52px',
          borderBottom: '1px solid rgba(220,38,38,0.4)',
          borderRight: '1px solid rgba(220,38,38,0.4)',
          alignSelf: 'flex-end',
        }}
      />
    </div>
 
    {/* ════════════════════════════════════════
        RIGHT FORM PANEL
    ════════════════════════════════════════ */}
    <div
      className="w-full lg:w-1/2 flex flex-col justify-center items-center relative z-10"
      style={{ padding: '48px 32px' }}
    >
      {/* Mobile brand header */}
      <div className="lg:hidden mb-12 text-center">
        <h1
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: '38px',
            fontWeight: 500,
            color: '#111827',
            margin: 0,
          }}
        >
          Ashray Group
        </h1>
        <div
          style={{
            height: '1px',
            width: '72px',
            background: 'rgba(220,38,38,0.45)',
            margin: '14px auto 0',
          }}
        />
      </div>
 
      <div style={{ width: '100%', maxWidth: '400px' }}>
 
        {/* ── Form header ── */}
        <div style={{ marginBottom: '44px' }}>
          <p
            style={{
              color: '#dc2626',
              fontSize: '10px',
              letterSpacing: '0.28em',
              textTransform: 'uppercase',
              fontWeight: 600,
              marginBottom: '10px',
            }}
          >
            Admin Portal
          </p>
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '34px',
              fontWeight: 400,
              color: '#111827',
              lineHeight: 1.2,
              margin: 0,
            }}
          >
            Sign in to your workspace
          </h2>
        </div>
 
        {/* ── Error banner ── */}
        {loginError && (
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '12px',
              padding: '14px 16px',
              marginBottom: '28px',
              background: 'rgba(220,38,38,0.07)',
              border: '1px solid rgba(220,38,38,0.18)',
              borderRadius: '3px',
            }}
          >
            <XCircle style={{ width: '16px', height: '16px', color: '#EF4444', flexShrink: 0, marginTop: '1px' }} />
            <p style={{ color: '#b91c1c', fontSize: '13px', margin: 0 }}>{loginError}</p>
          </div>
        )}
 
        {/* ── Form ── */}
        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '36px' }}>
 
          {/* Username field */}
          <div>
            <label
              style={{
                display: 'block',
                fontSize: '10px',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#4b5563',
                fontWeight: 600,
                marginBottom: '12px',
              }}
            >
              Username
            </label>
            <div style={{ position: 'relative' }}>
              <User
                style={{
                  position: 'absolute',
                  left: 0,
                  bottom: '12px',
                  width: '15px',
                  height: '15px',
                  color: '#dc2626',
                }}
              />
              <input
                style={{
                  display: 'block',
                  width: '100%',
                  background: 'transparent',
                  border: 'none',
                  borderBottom: '1px solid #d1d5db',
                  paddingLeft: '26px',
                  paddingBottom: '12px',
                  paddingTop: '4px',
                  color: '#111827',
                  fontSize: '15px',
                  outline: 'none',
                  caretColor: '#dc2626',
                  transition: 'border-color 0.25s',
                  boxSizing: 'border-box',
                }}
                placeholder="admin"
                value={username}
                onChange={e => setUsername(e.target.value)}
                onFocus={e => (e.target.style.borderBottomColor = '#dc2626')}
                onBlur={e => (e.target.style.borderBottomColor = '#d1d5db')}
              />
            </div>
          </div>
 
          {/* Password field */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
              <label
                style={{
                  fontSize: '10px',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: '#4b5563',
                  fontWeight: 600,
                }}
              >
                Password
              </label>
              <button
                type="button"
                onClick={() => setShowResetModal(true)}
                style={{
                  fontSize: '11px',
                  color: '#dc2626',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: 0,
                  letterSpacing: '0.05em',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={e => (e.currentTarget.style.color = '#b91c1c')}
                onMouseLeave={e => (e.currentTarget.style.color = '#dc2626')}
              >
                Forgot password?
              </button>
            </div>
            <div style={{ position: 'relative' }}>
              <Lock
                style={{
                  position: 'absolute',
                  left: 0,
                  bottom: '12px',
                  width: '15px',
                  height: '15px',
                  color: '#dc2626',
                }}
              />
              <input
                type={showPassword ? "text" : "password"}
                style={{
                  display: 'block',
                  width: '100%',
                  background: 'transparent',
                  border: 'none',
                  borderBottom: '1px solid #d1d5db',
                  paddingLeft: '26px',
                  paddingRight: '36px',
                  paddingBottom: '12px',
                  paddingTop: '4px',
                  color: '#111827',
                  fontSize: '15px',
                  outline: 'none',
                  caretColor: '#dc2626',
                  transition: 'border-color 0.25s',
                  boxSizing: 'border-box',
                }}
                placeholder="••••••••"
                value={password}
                onChange={e => setPassword(e.target.value)}
                onFocus={e => (e.target.style.borderBottomColor = '#dc2626')}
                onBlur={e => (e.target.style.borderBottomColor = '#d1d5db')}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: '8px',
                  bottom: '12px',
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  cursor: 'pointer',
                  color: '#dc2626',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {showPassword ? (
                  <EyeOff style={{ width: '15px', height: '15px' }} />
                ) : (
                  <Eye style={{ width: '15px', height: '15px' }} />
                )}
              </button>
            </div>
          </div>
 
          {/* Submit button */}
          <button
            type="submit"
            style={{
              width: '100%',
              padding: '15px',
              background: 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)',
              color: '#ffffff',
              border: 'none',
              borderRadius: '2px',
              fontSize: '11px',
              fontWeight: 700,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              transition: 'opacity 0.2s, transform 0.15s',
              marginTop: '8px',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.opacity = '0.88';
              e.currentTarget.style.transform = 'translateY(-1px)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.opacity = '1';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
            onMouseDown={e => (e.currentTarget.style.transform = 'translateY(0px)')}
          >
            Sign in to workspace
          </button>
        </form>
 
        {/* ── Footer links ── */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: '40px',
            paddingTop: '24px',
            borderTop: '1px solid #e5e7eb',
          }}
        >
          <a
            href="https://ashraygroup.in/"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              color: '#6b7280',
              fontSize: '12px',
              textDecoration: 'none',
              letterSpacing: '0.04em',
              transition: 'color 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = '#dc2626')}
            onMouseLeave={e => (e.currentTarget.style.color = '#6b7280')}
          >
            <ArrowRightCircle style={{ width: '14px', height: '14px', transform: 'rotate(180deg)' }} />
            Back to Website
          </a>
 
          <div
            style={{
              fontSize: '10px',
              color: '#9ca3af',
              fontFamily: 'monospace',
              letterSpacing: '0.04em',
            }}
          >
            adm: admin &nbsp;|&nbsp; agt: sarah
          </div>
        </div>
      </div>
    </div>
 
    {/* ════════════════════════════════════════
        RESET PASSWORD MODAL
    ════════════════════════════════════════ */}
    {showResetModal && (
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 6000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '16px',
          background: 'rgba(17,24,39,0.45)',
          backdropFilter: 'blur(10px)',
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: '380px',
            background: '#ffffff',
            border: '1px solid rgba(220,38,38,0.22)',
            borderRadius: '4px',
            padding: '40px',
            position: 'relative',
          }}
        >
          {/* Corner brackets */}
          <div style={{ position: 'absolute', top: 0,    left: 0,  width: '32px', height: '32px', borderTop: '1px solid rgba(220,38,38,0.5)', borderLeft: '1px solid rgba(220,38,38,0.5)' }} />
          <div style={{ position: 'absolute', bottom: 0, right: 0, width: '32px', height: '32px', borderBottom: '1px solid rgba(220,38,38,0.5)', borderRight: '1px solid rgba(220,38,38,0.5)' }} />
 
          <p style={{ color: '#dc2626', fontSize: '10px', letterSpacing: '0.22em', textTransform: 'uppercase', fontWeight: 600, marginBottom: '8px' }}>
            Security
          </p>
          <h3
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '26px',
              fontWeight: 400,
              color: '#111827',
              margin: '0 0 8px',
            }}
          >
            Reset Password
          </h3>
          <p style={{ color: '#6b7280', fontSize: '13px', margin: '0 0 32px' }}>
            Enter a new password for the admin account.
          </p>
 
          <input
            type="password"
            placeholder="New password"
            value={newAdminPassword}
            onChange={e => setNewAdminPassword(e.target.value)}
            style={{
              display: 'block',
              width: '100%',
              background: 'transparent',
              border: 'none',
              borderBottom: '1px solid #d1d5db',
              padding: '8px 0 14px',
              color: '#111827',
              fontSize: '15px',
              outline: 'none',
              caretColor: '#dc2626',
              marginBottom: '36px',
              boxSizing: 'border-box',
              transition: 'border-color 0.25s',
            }}
            onFocus={e => (e.target.style.borderBottomColor = '#dc2626')}
            onBlur={e => (e.target.style.borderBottomColor = '#d1d5db')}
          />
 
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
            <button
              onClick={() => setShowResetModal(false)}
              style={{
                padding: '10px 22px',
                fontSize: '11px',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: '#6b7280',
                background: 'transparent',
                border: '1px solid #d1d5db',
                borderRadius: '2px',
                cursor: 'pointer',
                fontWeight: 500,
                transition: 'border-color 0.2s, color 0.2s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = '#9ca3af';
                e.currentTarget.style.color = '#111827';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = '#d1d5db';
                e.currentTarget.style.color = '#6b7280';
              }}
            >
              Cancel
            </button>
            <button
              onClick={handleAdminPasswordReset}
              style={{
                padding: '10px 22px',
                fontSize: '11px',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: '#ffffff',
                background: '#dc2626',
                border: 'none',
                borderRadius: '2px',
                cursor: 'pointer',
                fontWeight: 700,
                transition: 'opacity 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
              onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
            >
              Reset
            </button>
          </div>
        </div>
      </div>
    )}
 
    {/* Placeholder styles for inputs */}
    <style>{`
      input::placeholder { color: #9ca3af !important; }
      input:-webkit-autofill,
      input:-webkit-autofill:hover,
      input:-webkit-autofill:focus {
        -webkit-text-fill-color: #111827 !important;
        -webkit-box-shadow: 0 0 0px 1000px #ffffff inset !important;
        transition: background-color 5000s ease-in-out 0s;
      }
    `}</style>
  </div>
);
  return (
    <div className="min-h-screen bg-gray-50 flex relative max-sm:overflow-x-hidden">
      {/* Sidebar - Changed from Dark to White Theme */}
      <aside className={`fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-gray-200 text-gray-800 flex flex-col ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 transition-transform duration-300`}>
        <div className="p-6 border-b border-gray-200"><h2 className="text-2xl font-bold font-playfair flex items-center gap-2"><span className="w-2 h-8 bg-red-600 rounded-full"></span>Ashray Group</h2></div>
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <SidebarLink icon={<LayoutDashboard size={20} />} label="Dashboard" active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} />
          {hasPermission('page_leads') && (<>
            <SidebarLink icon={<Users size={20} />} label="Lead Assignment" active={activeTab === 'leads'} onClick={() => setActiveTab('leads')} badge={unassignedLeads.length} />
            <SidebarLink icon={<Home size={20} />} label="Properties" active={activeTab === 'properties'} onClick={() => setActiveTab('properties')} />
            <SidebarLink icon={<Briefcase size={20} />} label="Agents Team" active={activeTab === 'agents'} onClick={() => setActiveTab('agents')} />
            <SidebarLink icon={<FileText size={20} />} label="Applications" active={activeTab === 'applications'} onClick={() => setActiveTab('applications')} badge={applications.filter(a => a.status === 'pending').length} />
          </>)}
          {!hasPermission('page_leads') && (<SidebarLink icon={<UserCheck size={20} />} label="Pipeline Board" active={activeTab === 'my-leads'} onClick={() => setActiveTab('my-leads')} badge={myLeads.filter(l => l.nextFollowUp === new Date().toISOString().split('T')[0]).length} />)}
            {hasPermission('page_seo') && (
            <SidebarLink
              icon={<Globe size={20} />}
              label="SEO Manager"
              active={activeTab === 'seo'}
              onClick={() => setActiveTab('seo')}
            />
          )}

          {hasPermission('page_blogs') && (
            <SidebarLink
              icon={<FileText size={20} />}
              label="Blog Manager"
              active={activeTab === 'blogs'}
              onClick={() => setActiveTab('blogs')}
            />
          )}

          {hasPermission('page_settings') && (
            <SidebarLink
              icon={<SettingsIcon size={20} />}
              label="Settings"
              active={activeTab === 'settings'}
              onClick={() => setActiveTab('settings')}
            />
          )}
          </nav>
           <div className="p-4 border-t border-gray-200">
          <div className="flex items-center gap-3 px-3 py-3 mb-2 bg-gray-50 border border-gray-100 rounded-lg">

          {/* Avatar */}
          <div className="w-8 h-8 rounded-full overflow-hidden bg-gray-200 flex items-center justify-center text-sm font-bold text-white">
            {currentUser?.id === 'admin' && cmsAdmin.profile?.photo ? (
              <img
                src={cmsAdmin.profile.photo}
                alt="Admin"
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="w-full h-full flex items-center justify-center bg-red-600">
                {currentUser?.name ? currentUser.name.charAt(0).toUpperCase() : "A"}
              </span>
            )}
          </div>

          {/* Name + Role */}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate text-gray-900">
              {currentUser?.id === 'admin'
                ? (cmsAdmin.profile?.name || 'Super Admin')
                : currentUser?.name}
            </p>

            <p className="text-xs text-gray-500 truncate">
              {currentUser?.role || "Admin"}
            </p>
          </div>

        </div>
      </div>
      </aside>
      {isSidebarOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-black/30 lg:hidden"
        />
      )}

      {/* Main Content */}
      <main className="flex-1 lg:ml-64 flex flex-col h-screen overflow-hidden max-sm:min-w-0">
        <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-8 z-30 max-sm:px-4 max-sm:gap-3">
          <div className="flex items-center gap-4 max-sm:min-w-0 max-sm:gap-3"><button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="lg:hidden p-2 hover:bg-gray-100 rounded-lg max-sm:shrink-0"><Menu size={20} /></button><h2 className="text-xl font-bold text-gray-800 capitalize max-sm:text-base max-sm:truncate">
            {{
              dashboard: 'Dashboard',
              leads: 'Lead Assignment',
              'my-leads': 'My Lead Pipeline',
              properties: 'Properties',
              agents: 'Agents',
              applications: 'Applications',            
              seo: 'SEO Manager',
              blogs: 'Blog Manager',
              settings: 'System Settings'
            }[activeTab]}
          </h2>
       </div>
          <div className="flex items-center gap-4 relative max-sm:gap-2 max-sm:shrink-0">
            <button 
              onClick={() => setIsNotificationsOpen(!isNotificationsOpen)} 
              className={`p-2 rounded-full relative transition-colors ${isNotificationsOpen ? 'bg-red-50 text-red-600' : 'text-gray-400 hover:bg-gray-100'}`}
            >
              <Bell size={20} />
              {leads.filter(l => l.status === 'New Enquiry').length > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
              )}
            </button>
            
            {/* Notification Dropdown */}
            {isNotificationsOpen && (
              <div className="absolute top-12 right-0 w-80 bg-white rounded-xl shadow-xl border border-gray-100 z-50 overflow-hidden animate-fade-in origin-top-right max-sm:w-[calc(100vw-2rem)]">
                <div className="p-3 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
                  <h3 className="font-bold text-gray-800 text-sm">Notifications</h3>
                  <button onClick={() => setIsNotificationsOpen(false)} className="text-gray-400 hover:text-gray-600"><X size={14}/></button>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {leads.filter(l => l.status === 'New Enquiry').length === 0 && (
                    <div className="p-8 text-center text-gray-400 text-xs">No new notifications</div>
                  )}
                  {leads.filter(l => l.status === 'New Enquiry').map(lead => (
                     <div key={lead.id} className="p-3 border-b border-gray-50 hover:bg-gray-50 cursor-pointer transition-colors group" onClick={() => { setActiveTab(hasPermission('page_leads') ? 'leads' : 'my-leads'); setIsNotificationsOpen(false); }}>
                        <div className="flex justify-between items-start">
                          <p className="text-sm font-bold text-gray-800 group-hover:text-red-600 transition-colors">New Lead: {lead.name}</p>
                          <span className="text-[10px] text-gray-400 whitespace-nowrap ml-2">{lead.date}</span>
                        </div>
                        <p className="text-xs text-gray-500 line-clamp-1">{lead.interest}</p>
                     </div>
                  ))}
                </div>
                <div className="p-2 bg-gray-50 text-center border-t border-gray-100">
                  <button 
                    onClick={() => { setActiveTab(hasPermission('page_leads') ? 'leads' : 'my-leads'); setIsNotificationsOpen(false); }}
                    className="text-xs font-bold text-red-600 hover:underline"
                  >
                    View All Leads
                  </button>
                </div>
              </div>
            )}

            <div className="h-8 w-px bg-gray-200 max-sm:hidden"></div>
            {activeTab === 'blogs' && blogSaveHandler && (
              <button
                onClick={blogSaveHandler}
                className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg font-semibold shadow"
              >
                Publish
              </button>
             )}
            <button onClick={handleLogout} className="flex items-center gap-2 text-gray-600 hover:text-red-600 font-medium transition-colors"><LogOut size={18} /><span className="hidden sm:inline">Logout</span></button>
          </div>
        </header>

      <div className="flex-1 overflow-y-auto overflow-x-visible p-8 max-sm:overflow-x-hidden max-sm:p-4">

        {activeTab === "dashboard" && (
          <AdminDashboard
            properties={properties}
            leads={leads}
            agents={agents}
            applications={applications}
            currentUser={currentUser ?? undefined}
            setActiveTab={setActiveTab}
          />
       )}     

         {/* ================= ADMIN : LEAD ASSIGNMENT ================= */}
         {activeTab === 'leads' && hasPermission('page_leads') && (
           <div className="space-y-6">

             {/* FILTERS */}
             <div className="flex gap-2 max-sm:grid max-sm:grid-cols-2">
               <button
                 onClick={() => setLeadFilter('all')}
                 className={`px-4 py-2 rounded-lg text-sm font-medium ${
                   leadFilter === 'all'
                     ? 'bg-red-600 text-white'
                     : 'bg-white text-gray-600 border border-gray-200'
                 }`}
               >
                 All Leads
               </button>

               <button
                 onClick={() => setLeadFilter('unassigned')}
                 className={`px-4 py-2 rounded-lg text-sm font-medium ${
                   leadFilter === 'unassigned'
                     ? 'bg-red-600 text-white'
                     : 'bg-white text-gray-600 border border-gray-200'
                 }`}
               >
                 Unassigned Only
               </button>
             </div>

             {/* TABLE */}
             <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
               <table className="w-full text-left text-sm">
                 <thead className="bg-gray-50 uppercase text-gray-500 font-semibold border-b border-gray-100 max-sm:hidden">
                   <tr>
                     <th className="p-4">Customer</th>
                     <th className="p-4">Contact</th>
                     <th className="p-4">Property / Plot</th>
                     <th className="p-4">Source</th>
                     <th className="p-4">Status</th>
                      <th className="p-4 text-right">Assigned Agent</th>
                      <th className="p-4 text-right">Action</th>
                   </tr>
                 </thead>

                 <tbody className="divide-y divide-gray-100">
                   {displayLeads.map(lead => (
                     <React.Fragment key={lead.id}>
                     <tr className="hover:bg-gray-50 max-sm:block max-sm:p-4 max-sm:border-b max-sm:border-gray-100">

                     {/* CUSTOMER */}
                      <td className="p-4 font-bold text-gray-900 max-sm:block max-sm:p-0">
                        {lead.name}
                      </td>

                      {/* CONTACT */}
                       <td className="p-4 text-sm space-y-1 max-sm:block max-sm:p-0 max-sm:mt-3">
                       <a href={`tel:${lead.phone}`} className="flex items-center gap-2 text-red-600 hover:underline">
                          <Phone size={14}/> {lead.phone}
                       </a>
                         {lead.email && (
                          <a href={`mailto:${lead.email}`} className="flex items-center gap-2 text-green-600 hover:underline">
                            <Mail size={14}/> {lead.email}
                          </a>
                         )}
                       </td>

                       {/* PROPERTY */}
                        <td className="p-4 text-sm max-sm:block max-sm:p-0 max-sm:mt-3">
                         {lead.propertyTitle ? (
                         <>
                            <div className="font-semibold text-red-600">
                              {lead.propertyTitle}
                            </div>

                           {lead.plotNumber && (
                             <div className="text-xs font-semibold text-yellow-700">
                             Plot #{lead.plotNumber}
                             </div>
                           )}

                           {lead.locality && (
                             <div className="text-xs text-gray-400">
                                {lead.locality}
                             </div>
                           )}
                         </>
                        ) : (
                         <span className="text-gray-400 italic">General Enquiry</span>
                        )}
                      </td>

                      {/* SOURCE */}
                     <td className="p-4 flex items-center gap-2 text-gray-600 max-sm:p-0 max-sm:mt-3">
                        <SourceIcon source={lead.source}/>
                       {lead.source}
                     </td>

                      {/* STATUS */}
                      <td className="p-4 max-sm:block max-sm:p-0 max-sm:mt-3">
                       <span
                          className={`px-2 py-1 rounded-full text-xs font-bold ${
                           lead.status === 'New Enquiry'
                             ? 'bg-red-100 text-red-700'
                             : lead.status === 'Contacted'
                             ? 'bg-yellow-100 text-yellow-800'
                             : lead.status === 'Site Visit Scheduled'
                             ? 'bg-red-50 text-red-700'
                             : lead.status === 'Negotiation'
                             ? 'bg-yellow-100 text-yellow-800'
                             : lead.status === 'Closed'
                             ? 'bg-green-100 text-green-700'
                             : lead.status === 'Lost'
                             ? 'bg-red-100 text-red-700'
                             : 'bg-gray-100 text-gray-700'
                          }`}
                       >
                          {lead.status}
                       </span>
                      </td>

                      {/* ASSIGN */}
                      <td className="p-4 text-right max-sm:block max-sm:p-0 max-sm:mt-3 max-sm:text-left">
                       <select
                          className="w-full p-2 rounded border text-sm"
                          value={lead.assignedAgentId || ''}
                          onChange={(e)=>handleAssignLead(lead.id, e.target.value)}
                       >
                         <option value="">-- Assign Agent --</option>
                         {agents.filter(a=>a.status==='Active').map(agent=>(
                           <option key={agent.id} value={agent.id}>{agent.name}</option>
                         ))}
                       </select>
                      </td>

                      {/* DELETE */}
                      <td className="p-4 text-right max-sm:block max-sm:p-0 max-sm:mt-3">
                        <button
                          onClick={() => deleteLead(lead.id)}
                          className="bg-gray-100 hover:bg-red-50 text-gray-600 hover:text-red-600 p-2 rounded-lg transition-colors max-sm:inline-flex max-sm:items-center max-sm:gap-2"
                          title="Delete Lead"
                        >
                          <Trash2 size={16}/>
                        </button>
                      </td>

                    </tr>

                    {/* 🔴 ACTIVITY PANEL */}
                    <tr className="bg-gray-50 max-sm:block max-sm:border-b max-sm:border-gray-100">
                      <td colSpan={6} className="px-6 pb-4 max-sm:block max-sm:px-4 max-sm:py-3">

                        {!lead.activity?.length && (
                          <div className="text-xs text-gray-400 italic">
                           No activity yet
                         </div>
                       )}

                       {lead.activity?.slice(0,5).map(a=>{

                      const status = a.payload?.status;

                     const statusClass =
                        status === 'New Enquiry'
                         ? 'bg-red-100 text-red-700'
                         : status === 'Contacted'
                         ? 'bg-yellow-100 text-yellow-800'
                         : status === 'Site Visit Scheduled'
                         ? 'bg-red-50 text-red-700'
                         : status === 'Negotiation'
                         ? 'bg-yellow-100 text-yellow-800'
                         : status === 'Closed'
                         ? 'bg-green-100 text-green-700'
                         : status === 'Lost'
                         ? 'bg-red-100 text-red-700'
                         : 'bg-gray-100 text-gray-700';

                      return (
                       <div key={a.id} className="text-xs flex items-center gap-3 py-1 max-sm:flex-wrap max-sm:gap-2">

                         <span className="font-semibold text-gray-500 whitespace-nowrap max-sm:whitespace-normal">
                            {new Date(a.date).toLocaleString()}
                          </span>

                         <span className="uppercase text-gray-400 text-[10px]">
                           {a.type}
                         </span>

                          {a.type === "status_change" && (
                           <span className={`px-2 py-1 rounded-full text-xs font-bold ${statusClass}`}>
                              {status}
                            </span>
                         )}

                          {a.type === "assignment" && (
                           <span className="px-2 py-1 rounded-full text-xs font-bold bg-gray-100 text-gray-700">
                             Assigned
                           </span>
                          )}

                           {a.type === "note" && (
                             <span className="px-2 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700">
                             {a.payload.notes}
                            </span>
                         )}

                       </div>
                     );
                    })}

                      </td>
                    </tr>

                    </React.Fragment>

                   ))}
                 </tbody>
              </table>
             </div>

           </div>
         )}

        {/* ================= AGENT : MY LEADS KANBAN ================= */}
        {activeTab === 'my-leads' && !hasPermission('page_leads') && (
          <div className="h-[calc(100vh-140px)] flex flex-col">
            <div className="flex gap-4 overflow-x-auto pb-4 h-full">

              {LEAD_STAGES.map(stage => {
                const stageLeads = myLeads.filter(l => l.status === stage);

                return (
                  <div
                    key={stage}
                    className="min-w-[300px] w-[300px] flex flex-col bg-gray-50 rounded-xl border border-gray-200 max-h-full"
                  >
                    <div className="p-4 border-b border-gray-200 rounded-t-xl font-bold flex justify-between items-center bg-gray-100 text-gray-700">
                      <span>{stage}</span>
                      <span className="bg-white px-2 py-0.5 rounded-full text-xs border border-gray-200">
                        {stageLeads.length}
                      </span>
                    </div>

                    <div className="p-3 flex-1 overflow-y-auto space-y-3">
                      {stageLeads.map(lead => (
                        <div
                          key={lead.id}
                          className="bg-white p-4 rounded-lg shadow-sm border border-gray-200"
                        >
                          <h4 className="font-bold text-gray-900">{lead.name}</h4>
                          <p className="text-xs text-gray-500 mt-1">{lead.source}</p>

                          <div className="flex justify-between items-center mt-3 pt-3 border-t border-gray-50">
                            <a
                              href={`tel:${lead.phone}`}
                              className="text-green-600 text-xs"
                            >
                              Call
                            </a>

                            {stage !== 'Closed' && stage !== 'Lost' && (
                              <select
                                className="text-xs border border-gray-200 rounded px-2 py-1"
                                defaultValue=""
                                onChange={(e) =>
                                  handleLeadStatusChange(
                                    lead.id,
                                    e.target.value as LeadStatus
                                  )
                                }
                              >
                                <option value="" disabled>
                                  Move to...
                                </option>

                                {LEAD_STAGES.filter(s => s !== stage).map(s => (
                                  <option key={s} value={s}>
                                    {s}
                                  </option>
                                ))}
                              </select>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}

            </div>
          </div>
        )}

          {activeTab === 'properties' && hasPermission('manage_properties') && (
            <div className="space-y-6">
              <div className="flex justify-between items-center max-sm:flex-col max-sm:items-stretch max-sm:gap-3">
                 <h2 className="text-lg font-bold text-gray-800">Inventory Intelligence</h2>
                 <button onClick={() => { resetPropertyForm(); setIsAddModalOpen(true); }} className="bg-red-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm"><Plus size={16}/> Add Plot</button>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <table className="w-full text-left text-sm">
                  <thead className="bg-gray-50 uppercase text-gray-500 font-semibold border-b border-gray-100 max-sm:hidden">
                    <tr>
                      <th className="p-4">Property</th>
                      <th className="p-4">Inventory Status</th>
                      <th className="p-4">Demand Level</th>
                      <th className="p-4">Price</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {properties.map(p => (
                      <tr key={p.id} className="hover:bg-gray-50 max-sm:block max-sm:p-4 max-sm:border-b max-sm:border-gray-100">
                        <td className="p-4 flex items-center gap-3 max-sm:p-0">
                          <img src={p.images[0]} className="w-10 h-10 rounded object-cover" alt=""/>
                          <div>
                              <div className="font-bold text-gray-900">{p.title}</div>
                              <div className="text-xs text-gray-500">{p.locality}</div>
                          </div>
                        </td>
                        <td className="p-4 max-sm:block max-sm:p-0 max-sm:mt-4">
                            <span className="hidden max-sm:block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-2">Inventory Status</span>
                            {p.inventory && p.inventory.length > 0 ? (
                                <div className="text-xs space-y-1">
                                    <div className="flex items-center gap-2">
                                        <span className="w-2 h-2 rounded-full bg-green-500"></span>
                                        <span className="font-semibold text-gray-700">{p.inventory.filter(i => i.status === 'Available').length} Available</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="w-2 h-2 rounded-full bg-red-500"></span>
                                        <span className="text-gray-500">{p.inventory.filter(i => i.status === 'Sold').length} Sold</span>
                                    </div>
                                </div>
                            ) : (
                                <span className={`px-2 py-1 rounded text-xs font-bold ${p.status === 'Available' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                    {p.status}
                                </span>
                            )}
                        </td>
                        <td className="p-4 max-sm:block max-sm:p-0 max-sm:mt-4">
                            <span className="hidden max-sm:block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-2">Demand Level</span>
                            <div className="flex gap-4">
                                <div className="flex items-center gap-1 text-gray-600" title="Views">
                                    <Eye size={14} className="text-red-500"/>
                                    <span className="font-medium">{p.stats?.views || 0}</span>
                                </div>
                                <div className="flex items-center gap-1 text-gray-600" title="Enquiries">
                                    <MessageCircle size={14} className="text-green-500"/>
                                    <span className="font-medium">{p.stats?.enquiries || 0}</span>
                                </div>
                            </div>
                        </td>
                        <td className="p-4 font-bold max-sm:block max-sm:p-0 max-sm:mt-4">
                          <span className="hidden max-sm:block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-1">Price</span>
                          ₹{(p.price/100000).toFixed(1)}L
                        </td>
                        <td className="p-4 text-right max-sm:block max-sm:p-0 max-sm:mt-4">
                          <div className="flex justify-end gap-2 max-sm:justify-start">
                            <button 
                              onClick={() => handleEditProperty(p)} 
                              className="bg-gray-100 hover:bg-red-50 text-gray-600 hover:text-red-600 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors flex items-center gap-2 max-sm:px-2"
                            >
                              <SettingsIcon size={14}/> Manage
                            </button>
                            <button 
                              onClick={() => deleteProperty(p.id)} 
                              className="bg-gray-100 hover:bg-red-50 text-gray-600 hover:text-red-600 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors flex items-center gap-2 max-sm:px-2"
                            >
                              <Trash2 size={14}/> Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
          
          {activeTab === 'agents' && hasPermission('manage_agents') && (
             <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"><table className="w-full text-left text-sm"><thead className="bg-gray-50 uppercase text-gray-500 font-semibold border-b border-gray-100 max-sm:hidden"><tr><th className="p-4">Agent</th><th className="p-4">Role</th><th className="p-4">Performance</th><th className="p-4 text-right">Actions</th></tr></thead><tbody className="divide-y divide-gray-100">{agents.map(a => (<tr key={a.id} className="max-sm:block max-sm:p-4"><td className="p-4 flex items-center gap-2 max-sm:p-0"><img src={a.photo} className="w-8 h-8 rounded-full" alt=""/>{a.name}</td><td className="p-4 max-sm:block max-sm:p-0 max-sm:mt-3"><span className="hidden max-sm:inline text-[10px] uppercase tracking-widest font-bold text-gray-400 mr-2">Role</span>{a.role}</td><td className="p-4 max-sm:block max-sm:p-0 max-sm:mt-2"><span className="hidden max-sm:inline text-[10px] uppercase tracking-widest font-bold text-gray-400 mr-2">Performance</span>{a.performance.leadsHandled} Leads</td><td className="p-4 text-right max-sm:block max-sm:p-0 max-sm:mt-3 max-sm:text-left"><div className="flex justify-end gap-2 max-sm:justify-start"><button onClick={() => handleEditAgent(a)} className="max-sm:p-2 max-sm:rounded-lg max-sm:bg-gray-50 max-sm:text-gray-600"><Pencil size={16}/></button><button onClick={() => deleteAgent(a.id)} className="max-sm:p-2 max-sm:rounded-lg max-sm:bg-red-50 max-sm:text-red-600"><Trash2 size={16}/></button></div></td></tr>))}</tbody></table><div className="p-4"><button onClick={() => { setAgentForm({ name: '', email: '', phone: '', experience: '', role: 'Field Agent', status: 'Active', territory: '', username: '', password: '', photo: '', permissions: [], performance: { leadsHandled: 0, siteVisits: 0, closures: 0, rating: 5 } }); setIsAgentModalOpen(true); }} className="bg-red-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm max-sm:w-full max-sm:justify-center"><Plus size={16}/> Add Agent</button></div></div>
          )}
          {activeTab === 'applications' && hasPermission('page_applications') && (
             <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <table className="w-full text-left text-sm">
  <thead className="bg-gray-50 text-gray-500 uppercase font-bold border-b border-gray-100 max-sm:hidden">
    <tr>
      <th className="p-4">Name</th>
      <th className="p-4">Contact</th>
      <th className="p-4">Status</th>
      <th className="p-4 text-right">Action</th>
    </tr>
  </thead>

  <tbody className="divide-y divide-gray-100">
    {applications.map(app => (
      <tr key={app.id} className="hover:bg-gray-50 max-sm:block max-sm:p-4 max-sm:border-b max-sm:border-gray-100">

        {/* NAME */}
        <td className="p-4 font-bold text-gray-900 max-sm:block max-sm:p-0">
          {app.name}
        </td>

        {/* CONTACT — EMAIL + PHONE + EXPERIENCE */}
        <td className="p-4 text-sm space-y-1 max-sm:block max-sm:p-0 max-sm:mt-3">

          <div className="flex items-center gap-2 text-red-600">
            <Mail size={14} />
            {app.email}
          </div>

          {app.phone && (
            <div className="flex items-center gap-2 text-green-600">
              <Phone size={14} />
              {app.phone}
            </div>
          )}

          {app.experience && (
            <div className="text-xs text-gray-500">
              Experience: {app.experience}
            </div>
          )}

        </td>

        {/* STATUS ONLY STATUS */}
        <td className="p-4 max-sm:block max-sm:p-0 max-sm:mt-3">
          <span
            className={`px-2 py-1 rounded text-xs font-bold uppercase ${
              app.status === 'pending'
                ? 'bg-yellow-100 text-yellow-700'
                : app.status === 'approved'
                ? 'bg-green-100 text-green-700'
                : 'bg-red-100 text-red-700'
            }`}
          >
            {app.status}
          </span>
        </td>

        {/* ACTION */}
        <td className="p-4 text-right max-sm:block max-sm:p-0 max-sm:mt-3 max-sm:text-left">
          {app.status === 'pending' && (
            <div className="flex justify-end gap-2 max-sm:justify-start">
              <button
                onClick={() => handleApproveApplication(app)}
                className="text-green-600 font-bold text-xs border border-green-200 px-2 py-1 rounded"
              >
                Approve
              </button>

              <button
                onClick={() => handleRejectApplication(app)}
                className="text-red-600 font-bold text-xs border border-red-200 px-2 py-1 rounded"
              >
                Reject
              </button>
            </div>
          )}
        </td>

      </tr>
    ))}
  </tbody>
</table>
</div> )}

          {activeTab === 'seo' && hasPermission('page_seo') && (
            <div className="p-0">
              <SEOManager />
            </div>
          )}
               
         {activeTab === 'blogs' && hasPermission('page_blogs') && (
           <BlogAdminManager
             registerSaveHandler={(fn) => setBlogSaveHandler(() => fn)}
             quickEditId={quickEditId}
           />
         )}

         {activeTab === 'settings' && hasPermission('page_settings') && (
         <div className="p-0">
           <Settings />
         </div>
        )}
        </div>
      </main>
      {/* ================= AGENT MODAL ================= */}
      {isAgentModalOpen && hasPermission('manage_agents') && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm max-sm:items-end max-sm:p-0">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl h-[85vh] flex flex-col overflow-hidden max-sm:h-[92vh] max-sm:rounded-t-2xl max-sm:rounded-b-none">

            <div className="flex justify-between items-center p-4 border-b bg-gray-50">
              <h3 className="font-bold text-gray-900">
                {editingAgentId ? 'Edit Agent' : 'Add Agent'}
              </h3>
              <button onClick={() => setIsAgentModalOpen(false)}>
                <X />
              </button>
            </div>

            <form onSubmit={handleSaveAgent} className="p-6 space-y-4 overflow-y-auto flex-1 max-sm:p-4">

              <input
                required
                placeholder="Name"
                className="w-full p-2 border rounded"
                value={agentForm.name || ''}
                onChange={(e)=>setAgentForm({...agentForm,name:e.target.value})}
              />

              <input
                required
                placeholder="Email"
                className="w-full p-2 border rounded"
                value={agentForm.email || ''}
                onChange={(e)=>setAgentForm({...agentForm,email:e.target.value})}
              />

              <input
                placeholder="Phone"
                className="w-full p-2 border rounded"
                value={agentForm.phone || ''}
                onChange={(e)=>setAgentForm({...agentForm,phone:e.target.value})}
              />

              <input
                placeholder="Username (login id)"
                className="w-full p-2 border rounded"
                value={agentForm.username || ''}
                onChange={(e)=>setAgentForm({...agentForm,username:e.target.value})}
              />

              <input
                placeholder="Password"
                type="text"
                className="w-full p-2 border rounded"
                value={agentForm.password || ''}
                onChange={(e)=>setAgentForm({...agentForm,password:e.target.value})}
              />

               <button
                 type="button"
                className="text-xs text-red-600"
                 onClick={()=>{
                   const pwd = Math.random().toString(36).slice(-8);
                   setAgentForm({...agentForm,password:pwd});
                 }}
               >
               Generate Password
               </button>

               <select
                 className="w-full p-2 border rounded"
                 value={agentForm.role || ''}
                 onChange={(e)=>{
                   const role = e.target.value;
                    setAgentForm({...agentForm, role: role as AgentRole});
                   setEditingPermissions([]);
                 }}
               >
                 <option value="">Select Role</option>
                 <option value="Office Supervisor">Office Supervisor</option>
                 <option value="Office Computer Operator">Office Computer Operator</option>
                 <option value="Site Supervisor">Site Supervisor</option>
                 <option value="Driver">Driver</option>
                 <option value="Accountant">Accountant</option>
                 <option value="MTS">MTS</option>
                 <option value="Head of Digital Operations">Head of Digital Operations</option>
                 <option value="Online Business Manager">Online Business Manager</option>
                 <option value="Digital Growth Manager">Digital Growth Manager</option>
               </select>

              <div>
                <label className="text-xs font-bold text-gray-500">Permissions</label>

                 <div className="space-y-3 max-h-[420px] overflow-auto pr-2">

                   <input
                     placeholder="Search permission…"
                     value={permSearch}
                     onChange={e => setPermSearch(e.target.value)}
                     className="w-full px-3 py-2 border rounded-lg text-sm"
                   />

                   {filteredGroups.map(group => {
                     const pageEnabled = editingPermissions.includes(group.page);

                     return (
                       <div key={group.title} className="border rounded-xl p-3 bg-gray-50">

                         <div className="flex items-center justify-between">
                           <label className="flex items-center gap-2 font-semibold">
                            <input
                               type="checkbox"
                                checked={pageEnabled}
                                 onChange={e => togglePage(group, e.target.checked)}
                            />
                             {group.title}
                           </label>

                           {group.children.length > 0 && (
                             <button
                               type="button"
                               onClick={() => toggleGroupOpen(group.title)}
                               className="text-xs text-gray-500"
                             >
                               {openGroups[group.title] ? 'Hide' : 'Show'}
                             </button>
                           )}
                         </div>

                         {openGroups[group.title] && group.children.length > 0 && (
                           <div className={`grid grid-cols-2 gap-2 mt-2 max-sm:grid-cols-1 ${!pageEnabled ? 'opacity-40 pointer-events-none' : ''}`}>
                             {group.children.map(child => (
                               <label key={child} className="flex items-center gap-2 text-sm">
                                   <input
                                     type="checkbox"
                                     checked={editingPermissions.includes(child)}
                                     onChange={e => toggleChild(child, e.target.checked)}
                                   />
                                   {child.replace(/_/g, ' ')}
                               </label>
                             ))}
                           </div>
                          )}

                       </div>
                    );
                   })}
                 </div>
               </div>

               <div className="sticky bottom-0 bg-white pt-3 border-t">
                 <button
                       type="submit"
                     className="w-full bg-red-600 text-white py-2 rounded font-bold"
                    >
                   Save Agent
                 </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* PROPERTY / LAYOUT MANAGER MODAL */}
      {isAddModalOpen && hasPermission('manage_properties') && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm max-sm:items-end max-sm:p-0">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-6xl h-[90vh] flex flex-col overflow-hidden max-sm:h-[96vh] max-sm:rounded-t-2xl max-sm:rounded-b-none">
            <div className="p-4 border-b flex justify-between items-center bg-gray-50">
                <div className="flex items-center gap-3 max-sm:min-w-0">
                    <div className="bg-red-600 text-white p-2 rounded-lg"><Grid size={20}/></div>
                    <div className="max-sm:min-w-0">
                        <h2 className="text-xl font-bold text-gray-900 max-sm:text-lg max-sm:truncate">{editingId ? 'Layout Manager' : 'Add New Property'}</h2>
                        <p className="text-xs text-gray-500">{propertyForm.title || 'New Property'}</p>
                    </div>
                </div>
                <button onClick={() => setIsAddModalOpen(false)} className="text-gray-400 hover:text-gray-600"><X /></button>
            </div>
            
            <div className="flex-1 flex flex-col md:flex-row overflow-hidden max-sm:overflow-y-auto">
                <div className="w-full md:w-1/3 border-r border-gray-200 overflow-y-auto p-6 bg-white max-sm:border-r-0 max-sm:overflow-y-visible max-sm:p-4">
                    <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2"><Home size={16}/> Property Details</h3>
                    <form onSubmit={handleSaveProperty} className="space-y-4 pb-20">
                        <div><label className="block text-xs font-bold mb-1 text-gray-500 uppercase">Title</label><input required className="w-full p-2 bg-white border border-gray-200 rounded text-sm text-gray-900" value={propertyForm.title} onChange={e => setPropertyForm({...propertyForm, title: e.target.value})} /></div>
                        
                        <div className="grid grid-cols-2 gap-2 max-sm:grid-cols-1">
                            <div><label className="block text-xs font-bold mb-1 text-gray-500 uppercase">Price (₹)</label><input type="number" className="w-full p-2 bg-white border border-gray-200 rounded text-sm text-gray-900" value={propertyForm.price} onChange={e => setPropertyForm({...propertyForm, price: Number(e.target.value)})} /></div>
                            <div><label className="block text-xs font-bold mb-1 text-gray-500 uppercase">Size (sqft)</label><input type="number" className="w-full p-2 bg-white border border-gray-200 rounded text-sm text-gray-900" value={propertyForm.plotSize} onChange={e => setPropertyForm({...propertyForm, plotSize: Number(e.target.value)})} /></div>
                        </div>

                        <div className="grid grid-cols-2 gap-2 max-sm:grid-cols-1">
                            <div>
                              <label className="block text-xs font-bold mb-1 text-gray-500 uppercase">Locality</label>
                              <select className="w-full p-2 bg-white border border-gray-200 rounded text-sm text-gray-900" value={propertyForm.locality} onChange={handleLocalityChange}>
                                {NAGPUR_LOCALITIES.map(l => <option key={l} value={l}>{l}</option>)}
                              </select>
                            </div>
                            <div><label className="block text-xs font-bold mb-1 text-gray-500 uppercase">Type</label><select className="w-full p-2 bg-white border border-gray-200 rounded text-sm text-gray-900" value={propertyForm.type} onChange={e => setPropertyForm({...propertyForm, type: e.target.value as any})}>{PLOT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}</select></div>
                        </div>

                        <div className="grid grid-cols-2 gap-2 max-sm:grid-cols-1">
                           <div><label className="block text-xs font-bold mb-1 text-gray-500 uppercase">Authority</label><select className="w-full p-2 bg-white border border-gray-200 rounded text-sm text-gray-900" value={propertyForm.approval} onChange={e => setPropertyForm({...propertyForm, approval: e.target.value as any})}>{APPROVAL_AUTHORITIES.map(a => <option key={a} value={a}>{a}</option>)}</select></div>
                           <div><label className="block text-xs font-bold mb-1 text-gray-500 uppercase">Status</label><select className="w-full p-2 bg-white border border-gray-200 rounded text-sm text-gray-900" value={propertyForm.status} onChange={e => setPropertyForm({...propertyForm, status: e.target.value as any})}>{PROPERTY_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}</select></div>
                        </div>

                        {/* PROPERTY PHOTOS */}
                        <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                          <label className="block text-xs font-bold mb-2 text-gray-500 uppercase flex items-center gap-1">
                            <Image size={12}/> Property Photos
                          </label>

                          <input
                            type="file"
                            multiple
                            accept="image/*"
                            onChange={(e) => handlePropertyImagesUpload(e.target.files)}
                            className="w-full text-xs"
                          />

                          {propertyImages.length > 0 && (
                            <div className="grid grid-cols-3 gap-3 mt-4 max-sm:grid-cols-2">
                              {propertyImages.map((img, i) => (
                                <div key={i} className="relative group">
                                  <img
                                    src={img}
                                    className="h-24 w-full object-cover rounded border"
                                  />

                                  <button
                                    type="button"
                                    onClick={() =>
                                      setPropertyImages(propertyImages.filter((_, idx) => idx !== i))
                                    }
                                    className="absolute top-1 right-1 bg-black/70 text-white p-1 rounded opacity-0 group-hover:opacity-100"
                                  >
                                    <X size={12} />
                                  </button>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Property Description */}
                        <div>
                          <label className="block text-xs font-bold mb-1 text-gray-500 uppercase">Property Description</label>
                          <textarea 
                            required 
                            rows={3} 
                            className="w-full p-2 bg-white border border-gray-200 rounded text-sm text-gray-900 focus:border-red-500 outline-none" 
                            value={propertyForm.description} 
                            onChange={e => setPropertyForm({...propertyForm, description: e.target.value})} 
                            placeholder="Enter detailed property highlights, highlights of the locality, and unique selling points..."
                          />
                        </div>

                        {/* Amenities Selection */}
                        <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                            <label className="block text-xs font-bold mb-3 text-gray-500 uppercase flex items-center gap-1"><Sparkles size={12}/> Project Amenities</label>
                            <div className="grid grid-cols-2 gap-2 max-sm:grid-cols-1">
                                {AVAILABLE_AMENITIES.map(amenity => (
                                    <label key={amenity} className="flex items-center gap-2 text-[10px] font-medium text-gray-700 cursor-pointer hover:bg-white p-1 rounded transition-colors">
                                        <input 
                                          type="checkbox" 
                                          checked={propertyForm.amenities?.includes(amenity)} 
                                          onChange={() => toggleAmenity(amenity)} 
                                          className="rounded text-red-600 focus:ring-red-500 w-3 h-3"
                                        />
                                        {amenity}
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Nearby Landmarks */}
                        <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                            <label className="block text-xs font-bold mb-3 text-gray-500 uppercase flex items-center gap-1"><Navigation size={12}/> Nearby Landmarks</label>
                            <div className="space-y-2 mb-4">
                                <input placeholder="Landmark Name" className="w-full p-2 text-xs border border-gray-200 rounded bg-white text-gray-900" value={newPlace.name} onChange={e => setNewPlace({...newPlace, name: e.target.value})} />
                                <div className="grid grid-cols-2 gap-2">
                                    <input placeholder="Dist (km)" className="p-2 text-xs border border-gray-200 rounded bg-white text-gray-900" value={newPlace.distance} onChange={e => setNewPlace({...newPlace, distance: e.target.value})} />
                                    <select className="p-2 text-xs border border-gray-200 rounded bg-white text-gray-900" value={newPlace.type} onChange={e => setNewPlace({...newPlace, type: e.target.value as any})}>
                                        <option value="School">School</option>
                                        <option value="Hospital">Hospital</option>
                                        <option value="Mall">Mall</option>
                                        <option value="Airport">Airport</option>
                                        <option value="Metro">Metro</option>
                                        <option value="Highway">Highway</option>
                                        <option value="Station">Station</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                                <button type="button" onClick={handleAddPlace} className="w-full py-1.5 bg-gray-200 text-gray-700 rounded text-xs font-bold flex items-center justify-center gap-1 hover:bg-gray-300">
                                    <PlusCircle size={12}/> Add Landmark
                                </button>
                            </div>
                            {propertyForm.nearbyPlaces && propertyForm.nearbyPlaces.length > 0 && (
                                <div className="space-y-1">
                                    {propertyForm.nearbyPlaces.map((place, idx) => (
                                        <div key={idx} className="flex items-center justify-between text-[10px] bg-white border border-gray-100 p-2 rounded shadow-sm">
                                            <span className="font-bold text-gray-700">{place.name} <span className="text-gray-400 font-normal">({place.distance})</span></span>
                                            <button type="button" onClick={() => handleRemovePlace(idx)} className="text-red-500 hover:text-red-700"><Trash2 size={12}/></button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                        
                        <div className="mt-6 mb-4">
                          <label className="block text-xs font-bold mb-2 text-gray-500 uppercase flex items-center gap-1"><MapPin size={12}/> Property Location</label>
                          <div className="mb-2">
                             <div className="h-48 rounded-lg overflow-hidden border border-gray-200 relative shadow-inner">
                                {propertyForm.coordinates && <LeafletMap coordinates={propertyForm.coordinates} zoom={14} height="100%" interactive={true} onLocationSelect={handleMapPin} label="Pin Location"/>}
                             </div>
                          </div>
                        </div>

                        {/* SEO PREVIEW SECTION */}
                        <div className="mt-6 p-4 bg-red-50/50 rounded-xl border border-red-100">
                            <label className="block text-xs font-bold mb-3 text-red-600 uppercase flex items-center gap-2"><Globe size={12}/> Google Search Preview</label>
                            {seoPreview ? (
                              <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 font-sans">
                                  <div className="text-[#1a0dab] text-lg hover:underline cursor-pointer truncate mb-1">{seoPreview.metaTitle}</div>
                                  <div className="text-[#006621] text-sm flex items-center gap-1 truncate mb-1">
                                      <span>https://ashraygroup.in › property › {seoPreview.slug}</span>
                                      <ChevronDown size={12}/>
                                  </div>
                                  <div className="text-[#545454] text-xs line-clamp-2 leading-relaxed">
                                      {seoPreview.metaDescription}
                                  </div>
                              </div>
                            ) : (
                              <p className="text-[10px] text-gray-400 italic">Start typing a title to generate SEO preview...</p>
                            )}
                            <p className="text-[9px] text-gray-400 mt-2">SEO is automatically generated based on Property Title, Locality, and Plot Type for maximum search ranking.</p>
                        </div>

                        <div className="pt-4 border-t border-gray-100 sticky bottom-0 bg-white pb-4 z-10">
                            <button type="submit" className="w-full bg-red-600 text-white py-3 rounded-lg font-bold text-sm hover:bg-red-700 shadow-lg shadow-red-600/20">Save Property & Updates</button>
                        </div>
                    </form>
                </div>

                <div className="flex-1 bg-gray-50 p-6 overflow-y-auto relative max-sm:overflow-y-visible max-sm:p-4">
                    <h3 className="font-bold text-gray-800 mb-2 flex items-center gap-2"><Grid size={16}/> Plot Inventory</h3>
                    <p className="text-sm text-gray-500 mb-4">Click on any plot to update status and assign buyers.</p>
                    
                    <div className="flex gap-4 mb-6 text-xs font-medium max-sm:flex-wrap max-sm:gap-3">
                        <span className="flex items-center gap-1"><span className="w-3 h-3 bg-green-500 rounded border border-green-600 shadow-sm"></span> Available</span>
                        <span className="flex items-center gap-1"><span className="w-3 h-3 bg-red-600 rounded border border-red-700 shadow-sm"></span> Sold</span>
                        <span className="flex items-center gap-1"><span className="w-3 h-3 bg-yellow-400 rounded border border-yellow-500 shadow-sm"></span> Reserved</span>
                    </div>

                    {propertyForm.inventory && propertyForm.inventory.length > 0 ? (
                        <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-3">
                            {propertyForm.inventory.map(plot => (
                                <button
                                    key={plot.id}
                                    onClick={() => setEditingPlot(plot)}
                                    className={`
                                        h-14 rounded-lg flex flex-col items-center justify-center text-xs relative transition-all hover:scale-105 shadow-sm border
                                        ${getStatusColorAdmin(plot.status)}
                                    `}
                                >
                                    <span className="font-bold text-sm">{plot.plotNumber}</span>
                                    {(plot.status === 'Sold' || plot.status === 'Reserved') && (
                                        <User size={10} className="absolute top-1 right-1 opacity-80" />
                                    )}
                                    {plot.facing && <Compass size={8} className="absolute bottom-1 right-1 opacity-50" />}
                                </button>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20 text-gray-400 border-2 border-dashed border-gray-200 rounded-xl bg-white/50">
                            <p className="mb-4">No inventory map created.</p>
                            <div className="flex items-center justify-center gap-2 max-sm:flex-col max-sm:px-4">
                                <input type="number" className="w-20 p-2 border border-gray-300 rounded text-sm text-center bg-white text-gray-900" value={genParams.count} onChange={(e) => setGenParams({...genParams, count: Number(e.target.value)})} placeholder="Qty"/>
                                <button onClick={handleGenerateInventory} className="px-4 py-2 bg-red-600 text-white text-sm font-bold rounded-lg hover:bg-red-700 flex items-center gap-2"><Grid size={14}/> Generate Grid</button>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {editingPlot && (
                <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-[1px] max-sm:items-end">
                    <div className="bg-white p-6 rounded-xl shadow-2xl border border-gray-200 w-96 animate-fade-in max-sm:w-full max-sm:max-h-[90vh] max-sm:overflow-y-auto max-sm:rounded-t-2xl max-sm:rounded-b-none max-sm:p-4">
                        <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-3">
                            <h4 className="font-bold text-lg text-gray-900">Edit Plot {editingPlot.plotNumber}</h4>
                            <button onClick={() => setEditingPlot(null)} className="text-gray-400 hover:text-gray-600"><X size={18}/></button>
                        </div>
                        
                        <div className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Status</label>
                                <select 
                                    className="w-full p-2.5 rounded border border-gray-300 bg-white text-gray-900"
                                    value={editingPlot.status}
                                    onChange={(e) => setEditingPlot({...editingPlot, status: e.target.value as PropertyStatus})}
                                >
                                    {PROPERTY_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                                </select>
                            </div>

                            {(editingPlot.status === 'Sold' || editingPlot.status === 'Reserved' || editingPlot.status === 'Token Paid') && (
                                <div className="animate-fade-in bg-red-50 p-3 rounded-lg border border-red-100">
                                    <p className="text-[10px] text-red-600 mb-2 font-bold uppercase tracking-wider flex items-center gap-1">
                                        <Database size={10}/> Links to Client Database
                                    </p>
                                    <div className="space-y-2">
                                        <div>
                                            <label className="block text-xs font-bold text-red-800 uppercase mb-1 flex items-center gap-1">
                                                <User size={12}/> Buyer / Client Name
                                            </label>
                                            <input 
                                                autoFocus
                                                className="w-full p-2 rounded border border-red-200 text-sm bg-white text-gray-900"
                                                value={editingPlot.buyerName || ''}
                                                onChange={(e) => setEditingPlot({...editingPlot, buyerName: e.target.value})}
                                                placeholder="Enter Name..."
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold text-red-800 uppercase mb-1 flex items-center gap-1">
                                                <Phone size={12}/> Buyer Phone (Required)
                                            </label>
                                            <input 
                                                type="tel"
                                                className="w-full p-2 rounded border border-red-200 text-sm bg-white text-gray-900"
                                                value={editingPlot.buyerPhone || ''}
                                                onChange={(e) => setEditingPlot({...editingPlot, buyerPhone: e.target.value})}
                                                placeholder="Unique Phone Number"
                                            />
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div className="grid grid-cols-2 gap-3 max-sm:grid-cols-1">
                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1 flex items-center gap-1"><Ruler size={10} /> Size (sqft)</label>
                                    <input type="number" className="w-full p-2 rounded border border-gray-300 text-sm bg-white text-gray-900" value={editingPlot.size} onChange={(e) => setEditingPlot({...editingPlot, size: Number(e.target.value)})} />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Dimensions</label>
                                    <input type="text" className="w-full p-2 rounded border border-gray-300 text-sm bg-white text-gray-900" placeholder="e.g. 30x50" value={editingPlot.dimensions || ''} onChange={(e) => setEditingPlot({...editingPlot, dimensions: e.target.value})} />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3 max-sm:grid-cols-1">
                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1 flex items-center gap-1"><Compass size={10}/> Facing</label>
                                    <select className="w-full p-2 rounded border border-gray-300 text-sm bg-white text-gray-900" value={editingPlot.facing || ''} onChange={(e) => setEditingPlot({...editingPlot, facing: e.target.value as any})}>
                                        <option value="">Select</option>
                                        <option value="East">East</option>
                                        <option value="West">West</option>
                                        <option value="North">North</option>
                                        <option value="South">South</option>
                                        <option value="Corner">Corner</option>
                                        <option value="Main Road">Main Road</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1 flex items-center gap-1"><IndianRupee size={10}/> Override Price</label>
                                    <input type="number" className="w-full p-2 rounded border border-gray-300 text-sm bg-white text-gray-900" placeholder="Optional" value={editingPlot.price || ''} onChange={(e) => setEditingPlot({...editingPlot, price: Number(e.target.value)})} />
                                </div>
                            </div>

                            <button 
                                onClick={() => handleUpdatePlot(editingPlot)}
                                className="w-full bg-green-600 hover:bg-green-700 text-white py-2.5 rounded-lg font-bold shadow-lg shadow-green-600/20 mt-4 flex items-center justify-center gap-2"
                            >
                                {(editingPlot.status !== 'Available' && editingPlot.buyerPhone) ? <><Database size={14}/> Save & Sync Client</> : 'Save Changes'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

const SidebarLink: React.FC<{
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
  badge?: number;
}> = ({ icon, label, active, onClick, badge }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-colors group
      ${active
        ? 'bg-red-50 text-red-600 font-bold'
        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
      }`}
  >
    <div className="flex items-center gap-3">
      <div className={`${active ? 'text-red-600' : 'text-gray-400 group-hover:text-gray-600'}`}>
        {icon}
      </div>
      <span>{label}</span>
    </div>

    {badge !== undefined && badge > 0 && (
      <span className="bg-red-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
        {badge}
      </span>
    )}
  </button>
);

const StatCard: React.FC<{ title: string; value: number; icon: React.ReactNode; color: string }> = ({ title, value, icon, color }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
    <div className={`p-4 rounded-full ${color}`}>{icon}</div>
    <div>
      <p className="text-sm text-gray-500 font-medium">{title}</p>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
    </div>
  </div>
);

const PagePreviewCard: React.FC<{
  title: string;
  description: string;
  onOpen: () => void;
}> = ({ title, description, onOpen }) => (
  <button
    onClick={onOpen}
    className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition text-left group"
  >
    <div className="flex items-center justify-between mb-3">
      <h3 className="font-bold text-gray-900 group-hover:text-red-600 transition">
        {title}
      </h3>
      <ArrowRightCircle className="text-gray-300 group-hover:text-red-600 transition" size={18} />
    </div>

    <p className="text-sm text-gray-500">
      {description}
    </p>

    <div className="mt-4 h-24 rounded-lg bg-gray-100 border border-gray-200 flex items-center justify-center text-xs text-gray-400">
      Preview
    </div>
  </button>
);

const SourceIcon: React.FC<{ source: string }> = ({ source }) => {
  if (source.includes('Website')) return <Globe size={14} className="text-red-500"/>;
  if (source.includes('Walk-in')) return <User size={14} className="text-yellow-600"/>;
  if (source.includes('Referral')) return <Users size={14} className="text-green-500"/>;
  if (source.includes('Facebook')) return <MessageCircle size={14} className="text-red-500"/>;
  return <LayoutDashboard size={14} className="text-gray-400"/>;
};


const BlogAdminManager: React.FC<{
  registerSaveHandler: (fn: () => void) => void;
  quickEditId: string | null;
}> = ({ registerSaveHandler, quickEditId }) => {
  const { blogs, addBlog, updateBlog } = useData();

  const [view, setView] = useState<'manager' | 'editor'>('manager');
  const [editorType, setEditorType] = useState<'blog' | 'legal'>('blog');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [section, setSection] = useState<'blog' | 'trash' | 'legal' | 'legal-trash'>('blog');
  const blogTrashCount = blogs.filter(b => b.trashedAt && !b.deleted && !b.pageType).length;
  const legalTrashCount = blogs.filter(b => b.trashedAt && !b.deleted && b.pageType).length;
  const [editorMode, setEditorMode] = useState<'full' | 'quick'>('full');

  /* ---------------------------------------
     EMPTY FORM
  ----------------------------------------*/
  const emptyForm: BlogPost = {
  id: '',
  title: '',
  slug: '',
  excerpt: '',
  content: '',

  image: '',
  readTime: '5 min read',
  author: 'Admin',

  featuredImage: null as any,

  categories: [],

  visibility: {
    showOnBlogPage: true,
    showOnHome: false,
    featuredOnHome: false
  },

  status: PublishStatus.DRAFT,

  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),

  seo: {
    metaTitle: '',
    metaDescription: '',
    canonicalUrl: '',
    robots: 'index,follow',
    focusKeywords: [],
    ogTitle: '',
    ogDescription: '',
    ogImage: '',
    twitterCard: 'summary_large_image',
    twitterTitle: '',
    twitterDescription: '',
    twitterImage: '',
    structuredData: '',
  } as SeoMetadata,

  trashedAt: undefined,
  deleted: false
};

  const [form, setForm] = useState<BlogPost>(emptyForm);

  const resetForm = () => {
    setEditingId(null);
    setForm(emptyForm);
  };

  /* ---------------------------------------
     POSTS TABLE DATA
  ----------------------------------------*/
  const posts: Post[] = useMemo(() => {
    return blogs
      .filter(b => !b.deleted && !b.trashedAt && !b.pageType)
      .map(b => {
        const audit = runSeoAudit({
          title: b.title,
          description: b.seo.metaDescription || '',
          content: b.content,
          keywords: b.seo.focusKeywords || []
        });

        const scoreObj = calculateAdvancedScore(audit);
        const scoreVal = scoreObj.total;

        const seoColor =
          scoreVal > 80 ? 'green'
          : scoreVal > 60 ? 'orange'
          : 'red';

        return {
          id: b.id,
          title: b.title,
          author: b.author,
          categories: b.categories || [],
          tags: [],
          commentCount: 0,
          date: new Date(b.createdAt).toLocaleString(),
          seoScore: seoColor,
          readabilityScore: seoColor,
          status:
            b.status === PublishStatus.PUBLISHED
              ? 'published'
              : b.status === PublishStatus.PRIVATE
              ? 'private'
              : b.status === PublishStatus.SCHEDULED
              ? 'cornerstone'
              : 'drafts'
        };
      });
  }, [blogs]);

  const legalPages: Post[] = useMemo(() => {
  return blogs
    .filter(b => !b.deleted && !b.trashedAt && b.pageType)
    .map(b => {
      const audit = runSeoAudit({
        title: b.title,
        description: b.seo.metaDescription || '',
        content: b.content,
        keywords: b.seo.focusKeywords || []
      });

      const scoreObj = calculateAdvancedScore(audit);
      const scoreVal = scoreObj.total;

      const seoColor =
        scoreVal > 80 ? 'green'
        : scoreVal > 60 ? 'orange'
        : 'red';

      const legalTitles: Record<string, string> = {
        privacy: "Privacy Policy",
        terms: "Terms & Conditions",
        refund: "Refund Policy",
        cookies: "Cookie Policy",
        disclaimer: "Disclaimer",
        about: "About Us"
      };

      return {
        id: b.id,
        title: b.title && b.title.trim() ? b.title : (b.pageType ? legalTitles[b.pageType] || 'Legal Page' : 'Legal Page'),
        author: b.author,
        categories: ['Legal Page'],
        tags: [],
        commentCount: 0,
        date: new Date(b.createdAt).toLocaleString(),
        seoScore: seoColor,
        readabilityScore: seoColor,
        status:
          b.status === PublishStatus.PUBLISHED
            ? 'published'
            : b.status === PublishStatus.PRIVATE
            ? 'private'
            : 'drafts'
      };
    });
}, [blogs]);

  /* ---------------------------------------
     SAVE BLOG
  ----------------------------------------*/
  const saveBlog = () => {
    if (!form.title.trim() && !form.content.trim()) return;

    const slug = form.title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-');

    const blogData: BlogPost = {
      ...form,
      pageType: editorType === 'legal' ? form.pageType || 'privacy' : undefined,
      id:
      editingId ??
      (editorType === 'legal'
      ? `legal_${form.pageType || 'custom'}_${Date.now()}`
      : `blog_${Date.now()}`),
      slug,
      excerpt: form.content.replace(/<[^>]*>/g, '').slice(0, 150),
      image: form.featuredImage || 'https://picsum.photos/800/600',
      featuredImage: form.featuredImage || 'https://picsum.photos/800/600',
      readTime: '5 min read',
      author: 'Admin',
      categories: form.categories ?? [],
      createdAt: editingId
        ? blogs.find(b => b.id === editingId)?.createdAt || new Date().toISOString()
        : new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      seo: {
        metaTitle: form.seo?.metaTitle || '',
        metaDescription: form.seo?.metaDescription || '',
        canonicalUrl: form.seo?.canonicalUrl || `${window.location.origin}/blog/${slug}`,
        robots: form.seo?.robots || 'index,follow',
        focusKeywords: form.seo?.focusKeywords || [],
        ogTitle: form.seo?.ogTitle || form.seo?.metaTitle || '',
        ogDescription: form.seo?.ogDescription || form.seo?.metaDescription || '',
        ogImage: form.seo?.ogImage || form.featuredImage || '',
        twitterCard: form.seo?.twitterCard || 'summary_large_image',
        twitterTitle: form.seo?.twitterTitle || form.seo?.ogTitle || form.seo?.metaTitle || '',
        twitterDescription: form.seo?.twitterDescription || form.seo?.ogDescription || form.seo?.metaDescription || '',
        twitterImage: form.seo?.twitterImage || form.seo?.ogImage || form.featuredImage || '',
        structuredData: form.seo?.structuredData || '',
      } as SeoMetadata
    };

    const audit = runSeoAudit({
      title: blogData.title,
      description: blogData.seo.metaDescription || '',
      content: blogData.content,
      keywords: blogData.seo.focusKeywords || []
    });

    const scoreObj = calculateAdvancedScore(audit);
    blogData.seoScore = scoreObj.total;

    if (editingId) updateBlog(editingId, blogData);
    else addBlog(blogData);

    resetForm();
    setView('manager');
  };

  /* REGISTER GLOBAL SAVE */
  useEffect(() => {
    registerSaveHandler(saveBlog);
  }, [form, editingId]);

  /* ---------------------------------------
     HANDLERS
  ----------------------------------------*/
  const handleCreate = () => {
    resetForm();
    setEditorType('blog');
    setView('editor');
  };

  const handleEdit = (id: string) => {
  const blog = blogs.find(b => b.id === id);
  if (!blog) return;

  setEditingId(id);
  setForm(blog);
  setEditorType(blog.pageType || id.startsWith('legal_') ? 'legal' : 'blog');
  setEditorMode('full');
  setView('editor');
};

  const handleQuickEdit = (id: string) => {
  const blog = blogs.find(b => b.id === id);
  if (!blog) return;

  setEditingId(id);
  setForm(blog);   // ⭐⭐⭐ REQUIRED
  setEditorType(blog.pageType ? 'legal' : 'blog');
  setEditorMode('quick');
  setView('editor');

  setTimeout(() => {
    document
      .getElementById('publishing-panel')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 60);
};


  const handleTrash = (id: string) => {
    updateBlog(id, { trashedAt: new Date().toISOString() });
  };
  const handleTrashMany = (ids: string[]) => {
  ids.forEach(id => handleTrash(id));
};

  const handlePreview = (id: string) => {
  const blog = blogs.find(b => b.id === id);
  if (!blog) return;

  window.open(`/blog/preview/${id}`, '_blank');
};

const handleCreateLegal = () => {
  resetForm();

  setForm({
  ...emptyForm,
  categories: [],
  pageType: 'privacy'
});

  setEditorType('legal');
  setView('editor');
};

  /* ---------------------------------------
     AUTO DELETE AFTER 30 DAYS
  ----------------------------------------*/
  useEffect(() => {
    const THIRTY_DAYS = 1000 * 60 * 60 * 24 * 30;

    blogs.forEach(blog => {
      if (!blog.trashedAt || blog.deleted) return;

      const trashedTime = new Date(blog.trashedAt).getTime();
      const now = Date.now();

      if (now - trashedTime > THIRTY_DAYS) {
        updateBlog(blog.id, { deleted: true });
      }
    });
  }, [blogs]);

  /* ---------------------------------------
     RENDER
  ----------------------------------------*/
  if (view === 'editor' && !quickEditId) {
    return (
      <div className="w-full">
        <div className="flex justify-between items-center mb-4">
          <button
            onClick={() => {
              resetForm();
              setView('manager');
            }}
            className="text-sm text-gray-500 hover:text-red-600"
          >
            {editorType === 'legal'
              ? '← Back to Legal Page Manager'
              : '← Back to Blog Manager'}
          </button>
        </div>

        <CMSBlogEditor
          article={form}
          setArticle={setForm}
          onSave={saveBlog}
          mode={editorMode}
          editorType={editorType}
        />
      </div>
    );
  }

  if (section === 'trash') {
  return (
    <TrashManager
      mode="blog"
      onEdit={handleEdit}
      onView={handlePreview}
      onBack={() => setSection('blog')}
    />
  );
}

if (section === 'legal-trash') {
  return (
    <TrashManager
      mode="legal"
      onEdit={handleEdit}
      onView={handlePreview}
      onBack={() => setSection('legal')}
    />
  );
}

if (section === 'legal') {
  return (
    <LegalPagesManager
      pages={legalPages}
      onCreate={handleCreateLegal}
      onEdit={handleEdit}
      onQuickEdit={handleQuickEdit}
      onTrash={handleTrashMany}
      onView={handlePreview}
      onBack={() => setSection('blog')}
      onOpenTrash={() => setSection('legal-trash')}
      trashCount={legalTrashCount}
    />
  );
}

return (
  <BlogManager
    posts={posts}
    trashCount={blogTrashCount}
    onCreate={handleCreate}
    onEdit={handleEdit}
    onQuickEdit={handleQuickEdit}
    onTrash={handleTrashMany}
    onView={handlePreview}
    onOpenTrash={() => setSection('trash')}
    onOpenLegal={() => setSection('legal')}
  />

  

 );
};

export default Admin;
