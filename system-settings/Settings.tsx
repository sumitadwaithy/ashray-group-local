
import React, { useState, useEffect } from 'react';
import { 
  Palette, 
  Building2, 
  Settings as SettingsIcon,
  Save, 
  ExternalLink,
  CheckCircle2,
  LayoutDashboard,
  ChevronRight,
  ShieldAlert,
  RotateCcw,
  Globe,
  Lock,
  BarChart3,
} from 'lucide-react';
import { SettingsState } from '../types';
import BrandingSection from './settings/BrandingSection';
import ContactSection from './settings/ContactSection';
import SystemSection from './settings/SystemSection';
import AdminSettingsSection from './settings/AdminSettingsSection';
import CloudRelaySection from './settings/CloudRelaySection';
import SeoSettingsSection from './settings/SeoSettingsSection';
import { useBranding } from '../BrandingContext';


const INITIAL_STATE: SettingsState = {
  branding: {
    siteTitle: 'Ashray Group',
    primaryColor: '#2563eb',
    secondaryColor: '#1e293b',
    primaryLogoLight: '/logo.png',
    primaryLogoDark: '/logo.png',
    favicon: '/logo.png',
    footerDescription: '',
  },
  contact: {
  companyName: '',
  address: '',
  phone: '',
  whatsapp: '',
  email: '',
  facebook: '',
  instagram: '',
  linkedin: '',
  twitter: '',
},
  system: {
    maintenanceMode: false,
    googleMapsApiKey: '',
    emailTemplateId: 'default-inquiry',
  },
  seo: {
    googleAnalyticsId: '',
    googleAnalyticsPropertyId: '',
    googleSearchConsoleProperty: '',
  },
};

const Settings: React.FC = () => {
const { branding, contact, seo, updateBranding, updateContact, updateSeoSettings } = useBranding();
  const [settings, setSettings] = useState<SettingsState>({
  ...INITIAL_STATE,
  branding: {
    ...INITIAL_STATE.branding,
    ...branding
  },
  contact: {
    ...INITIAL_STATE.contact,
    ...contact
  },
  seo: {
    ...INITIAL_STATE.seo,
    ...seo
  }
});
  const [isSaving, setIsSaving] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [activeSection, setActiveSection] = useState('branding');

  useEffect(() => {
  setSettings(prev => ({
    ...prev,
    branding: {
      ...prev.branding,
      ...branding
    },
    contact: {
      ...prev.contact,
      ...contact
    },
    seo: {
      ...prev.seo,
      ...seo
    }
  }));
}, [branding, contact, seo]);

  // Intersection Observer to handle active section highlighting
  useEffect(() => {
  const sections = document.querySelectorAll("section[id]");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    },
    {
      root: null,
      rootMargin: "0px 0px -50% 0px",
      threshold: 0.2,
    }
  );

  sections.forEach((section) => observer.observe(section));

  return () => observer.disconnect();
}, []);


  const handleSave = () => {
    try {
      console.log("SAVE CLICKED");

      setIsSaving(true);
      updateBranding(settings.branding);
      updateContact(settings.contact);
      updateSeoSettings(settings.seo);

      setTimeout(() => {
        setIsSaving(false);
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
     }, 500);

    } catch (err) {
      console.error("SAVE ERROR:", err);
      setIsSaving(false);
    }
  };

  const updateSection = React.useCallback(
  <K extends keyof SettingsState>(
    section: K,
    data: Partial<SettingsState[K]>
  ) => {
    setSettings(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        ...data
      }
    }));
  },
  []
);

const handleContactChange = React.useCallback(
  (data: Partial<SettingsState["contact"]>) => {
    updateSection("contact", data);
  },
  [updateSection]
);


  return (
    <div className="pb-1 transition-all duration-300 bg-slate-50">
      
      {/* Toast Notification */}
      <div className={`fixed top-8 right-8 z-[60] transform transition-all duration-500 ease-out ${showToast ? 'translate-x-0 opacity-100 scale-100' : 'translate-x-12 opacity-0 scale-95'}`}>
        <div className="bg-slate-900 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center space-x-4 border border-slate-700">
          <div className="bg-emerald-500 p-1.5 rounded-full">
            <CheckCircle2 className="w-4 h-4 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-sm">System Updated</span>
            <span className="text-xs text-slate-400">Your agency settings are now live.</span>
          </div>
        </div>
      </div>

      <div className="max-w-screen-2xl mx-auto">
        <div className="px-8 pt-6 pb-16">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-12">
            
            {/* LEFT COLUMN: THE SETTINGS FORM */}
            <div className="xl:col-span-8 space-y-12 max-w-4xl mx-auto xl:mx-0">
              <section id="branding" className="scroll-mt-10">
                 <SectionTitle icon={Palette} title="Brand & Visual Identity" />
                 <BrandingSection data={settings.branding} onChange={(data) => updateSection('branding', data)} />
              </section>

              <section id="contact" className="scroll-mt-10">
                 <SectionTitle icon={Building2} title="Agency Communications" />
                 <ContactSection data={settings.contact} onChange={(data) => updateSection('contact', data)} />
              </section>

              <section id="system" className="scroll-mt-10">
                 <SectionTitle icon={SettingsIcon} title="System Core" />
                 <SystemSection data={settings.system} onChange={(data) => updateSection('system', data)} />
              </section>
             
              <section id="cloud-relay" className="scroll-mt-10">
                 <SectionTitle icon={Globe} title="Cloud Relay & VPS Sync" />
                 <CloudRelaySection />
              </section>

              <section id="admin" className="scroll-mt-10">
                <SectionTitle icon={Lock} title="Admin Settings" />
                <AdminSettingsSection />
              </section>

              <section id="seo-integrations" className="scroll-mt-10">
                 <SectionTitle icon={BarChart3} title="SEO & Analytics Integrations" />
                 <SeoSettingsSection data={settings.seo} onChange={(data) => updateSection('seo', data)} />
              </section>
            </div>

            {/* RIGHT COLUMN: NAVIGATION SIDEBAR */}
            <div className="xl:col-span-4 relative">
              <div className="sticky top-8 space-y-8 max-w-lg mx-auto xl:mx-0">
                <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-200">
                  <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6">Jump to Section</h4>
                  <div className="space-y-2">
                    <NavPill target="branding" icon={Palette} label="Branding & Identity" active={activeSection === 'branding'} />
                    <NavPill target="contact" icon={Building2} label="Agency Communications" active={activeSection === 'contact'} />
                    <NavPill target="system" icon={SettingsIcon} label="System Management" active={activeSection === 'system'} />
                    <NavPill target="cloud-relay" icon={Globe} label="Cloud Relay & VPS Sync" active={activeSection === 'cloud-relay'} />
                    <NavPill target="admin" icon={Lock} label="Admin Settings" active={activeSection === 'admin'} />
                    <NavPill target="seo-integrations" icon={BarChart3} label="SEO Integrations" active={activeSection === 'seo-integrations'} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* FULL WIDTH ACTION BAR */}
          <div className="mt-8">
            <div className="relative group overflow-hidden">
              <div className="absolute inset-0 bg-blue-500/5 blur-3xl rounded-[2.5rem] -z-10 group-hover:bg-blue-500/10 transition-colors duration-700"></div>
              
              <div className="bg-white border border-slate-200 rounded-[2rem] p-8 md:p-10 shadow-sm flex flex-col md:flex-row items-center justify-between gap-10 transition-all duration-500 hover:shadow-2xl hover:shadow-slate-200/50 hover:border-blue-100">
                <div className="flex items-center space-x-8">
                  <div className="hidden sm:flex w-16 h-16 rounded-2xl bg-emerald-50 items-center justify-center border border-emerald-100/50">
                    <CheckCircle2 className="w-8 h-8 text-emerald-600" />
                  </div>
                  <div className="space-y-2 text-center md:text-left">
                    <h4 className="text-xl font-black text-slate-900 tracking-tight">
                      Review & Deploy Updates
                    </h4>
                    <p className="text-sm text-slate-500 font-medium max-w-md leading-relaxed">
                      Push all current modifications to your production environment and force refresh global edge cache.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-6 w-full md:w-auto">
                  <button 
                    className="w-full sm:w-auto flex items-center justify-center space-x-3 px-8 py-4 text-slate-500 font-bold text-sm hover:text-slate-900 transition-all bg-slate-50 hover:bg-slate-100 rounded-xl active:scale-95"
                    onClick={() => setSettings(INITIAL_STATE)}
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Reset All</span>
                  </button>
                  
                  <button
                    onClick={handleSave}
                    disabled={isSaving}
                    className={`
                      relative w-full sm:w-auto flex items-center justify-center space-x-6 bg-slate-900 hover:bg-black text-white px-10 py-5 rounded-2xl font-black text-sm shadow-xl transition-all active:scale-[0.98] overflow-hidden group/btn
                      ${isSaving ? 'cursor-not-allowed opacity-80' : 'cursor-pointer'}
                    `}
                  >
                    <div className="absolute inset-0 translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
                    {isSaving && (
                      <div className="absolute inset-0 bg-white/20 animate-[pulse_1.5s_infinite]"></div>
                    )}
                    <Save className={`w-5 h-5 ${isSaving ? 'animate-bounce' : ''}`} />
                    <span className="tracking-widest uppercase">{isSaving ? 'DEPLOYING TO LIVE...' : 'SAVE & DEPLOY NOW'}</span>
                  </button>
                </div>
              </div>
            </div>
            
            <div className="mt-6 flex items-center justify-center space-x-6 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">
              <div className="flex items-center space-x-2">
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>Encrypted Transactional Protocol</span>
              </div>
              <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
              <span>v4.2.0 Deployment Edge</span>
              <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
              <div className="flex items-center space-x-2">
                <Globe className="w-3.5 h-3.5" />
                <span>Global Multi-Region Sync</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const SectionTitle = ({ icon: Icon, title, step }: { icon: any; title: string; step?: string }) => (
  <div className="flex items-center space-x-6 mb-6">
    <div className="relative">
      <div className="w-16 h-16 bg-white rounded-[1.5rem] flex items-center justify-center text-slate-900 shadow-xl shadow-slate-200 border border-slate-100 z-10 relative">
        <Icon className="w-7 h-7" />
      </div>
      {step && (
        <div className="absolute -top-4 -left-4 text-7xl font-black text-slate-200/40 select-none z-0 tracking-tighter">
          {step}
        </div>
      )}
    </div>
    <div>
      <h3 className="text-3xl font-black text-slate-900 tracking-tight">
        {title}
      </h3>
      <div className="w-16 h-1.5 bg-blue-600 rounded-full mt-3"></div>
    </div>
  </div>
);

const NavPill = ({ target, icon: Icon, label, active = false }: any) => {
  const handleScroll = () => {
    const element = document.getElementById(target);
    if (!element) return;
    element.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <button
      onClick={handleScroll}
      type="button"
      className={`w-full flex items-center justify-between p-4 rounded-[1.25rem] transition-all duration-300 group ${
        active
          ? "bg-blue-50 border border-blue-100 shadow-sm translate-x-1"
          : "hover:bg-slate-50 border border-transparent hover:translate-x-1"
      }`}
    >
      <div className="flex items-center space-x-4">
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 ${
            active
              ? "bg-blue-600 text-white shadow-lg shadow-blue-200"
              : "bg-slate-100 text-slate-400 group-hover:bg-slate-200 group-hover:text-slate-600"
          }`}
        >
          <Icon className="w-5 h-5" />
        </div>
        <span
          className={`text-sm font-black ${
            active
              ? "text-blue-700"
              : "text-slate-500 group-hover:text-slate-900"
          }`}
        >
          {label}
        </span>
      </div>
      <ChevronRight
        className={`w-4 h-4 transition-all duration-300 ${
          active
            ? "text-blue-300 translate-x-0"
            : "text-slate-300 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0"
        }`}
      />
    </button>
  );
};

export default Settings;
