import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Home, Search, Phone, Mail, Globe, UserPlus, CheckCircle, User } from 'lucide-react';
import { useLanguage, Language } from '../contexts/LanguageContext';
import { useData } from '../contexts/DataContext';
import { AgentApplication, AgentRole } from '../types';
import { useBranding } from '../BrandingContext';

const Navbar: React.FC = () => {
  const { branding, contact } = useBranding();
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { t, language, setLanguage } = useLanguage();
  const { addApplication, searchIndex, properties, blogs } = useData();

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };
  
  const handleSearchSubmit = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      navigate(`/search?location=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
      setIsOpen(false);
    }
  };

  const toggleLanguage = (lang: Language) => {
    setLanguage(lang);
    setIsLangOpen(false);
  };

  return (
    <>
      {/* FIXED HEADER FOR ABSOLUTE CLICK PRIORITY */}
      <header className="fixed top-0 left-0 w-full z-[5000] flex flex-col">
        {/* Top Bar */}
        <div className="bg-red-700 text-white text-xs sm:text-sm py-2 shadow-inner">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-8">
            <div className="flex items-center gap-6">
              {contact.phone && (
            <a
              href={`tel:+91${contact.phone.replace(/\D/g, "")}`}
              className="flex items-center gap-2 hover:text-yellow-200 transition-colors"
            >
             <Phone className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">
                +91 {contact.phone.replace(/\D/g, "")}
              </span>
            </a>
           )}
              {contact.email && (
                <a
                  href={`mailto:${contact.email}`}
                  className="hidden lg:flex items-center gap-2 hover:text-yellow-200 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>{contact.email}</span>
               </a>
              )}
            </div>
            <div className="flex items-center gap-4 font-medium">
              <button 
                onClick={() => navigate('/agents?apply=true')}
                className="bg-yellow-400 hover:bg-yellow-300 text-red-900 px-3 py-1 rounded-full text-xs font-extrabold transition-all shadow-sm flex items-center gap-1 active:scale-95"
              >
                 <UserPlus className="w-3 h-3" /> {t('nav_become_agent')}
              </button>
              <div className="hidden sm:block h-3 w-px bg-red-500"></div>
              <Link to="/agents" className="hover:text-yellow-200 transition-colors text-xs font-bold uppercase tracking-tighter">Agents</Link>
              <div className="hidden sm:block h-3 w-px bg-red-500"></div>
              <Link to="/admin" className="hover:text-yellow-200 transition-colors text-xs font-bold uppercase tracking-tighter">Admin</Link>
            </div>
          </div>
        </div>

        {/* Main Nav */}
        <nav className="bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16 items-center">
           <div className="flex items-center flex-shrink-0">
           <Link to="/" className="flex items-center gap-2 group">

        {branding.primaryLogoLight ? (
        <img
          src={branding.primaryLogoLight}
          alt={branding.siteTitle}
          className="h-10 w-auto object-contain"
        />
      ) : (
      <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center shadow-lg shadow-red-600/20">
        <Home className="text-white w-6 h-6" />
      </div>
    )}

    {(() => {
      const parts = branding.siteTitle?.trim().split(" ") || [];

      const first = parts[0] || "";
      const second = parts.slice(1).join(" ");

      return (
        <span className="font-playfair text-xl font-black tracking-tight whitespace-nowrap">
          <span className="text-gray-900">{first}</span>
          {second && (
            <>
              {" "}
              <span className="text-red-600">{second}</span>
            </>
          )}
        </span>
      );
    })()}

      </Link>
    </div>

               {/* Search Bar */}
<div className="hidden md:flex flex-1 max-w-xl mx-8 relative">
  <div className="relative w-full group">
    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
      <Search className="h-4 w-4 text-gray-400 group-focus-within:text-red-600 transition-colors" />
    </div>

    <input
      type="text"
      className="block w-full pl-11 pr-4 py-2.5 border border-gray-200 rounded-full bg-gray-50 placeholder-gray-500 focus:outline-none focus:bg-white focus:ring-2 focus:ring-red-500 focus:border-red-500 text-sm transition-all shadow-sm"
      placeholder="Search properties, blogs, locations..."
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
      onKeyDown={handleSearchSubmit}
      onFocus={() => setIsSearchFocused(true)}
      onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
    />
  </div>

  {isSearchFocused && (
      <div className="absolute top-full left-0 w-[520px] mt-2 bg-white rounded-2xl shadow-[0_18px_50px_rgba(0,0,0,0.14)] border border-gray-100 z-[7000]">
      <div className="max-h-[420px] overflow-y-auto py-4">
      {/* GLOBAL SEARCH */}
      {searchQuery.trim() !== "" && (
        <>
          <div className="px-6 pb-2">
            <h4 className="text-[11px] font-black text-gray-400 uppercase tracking-widest">
              Results
            </h4>
          </div>

          {searchIndex
            .filter(i =>
              (i.title + " " + (i.subtitle || "") + " " + i.keywords.join(" "))
                .toLowerCase()
                .includes(searchQuery.toLowerCase())
            )
            .slice(0, 6)
            .map(item => (
              <button
                key={item.id}
                onClick={() => {
                  navigate(item.url);
                  setIsSearchFocused(false);
                  setSearchQuery("");
                }}
                className="w-full flex items-center gap-4 px-6 py-3 hover:bg-gray-50 text-left"
              >
                <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center text-xs font-black uppercase text-gray-600">
                  {item.type[0]}
                </div>

                <div className="min-w-0">
                  <div className="text-sm font-semibold text-gray-900 truncate">
                    {item.title}
                  </div>
                  {item.subtitle && (
                    <div className="text-xs text-gray-500 truncate">
                      {item.subtitle}
                    </div>
                  )}
                </div>
              </button>
            ))}
        </>
      )}

      {/* LATEST PROPERTIES */}
      <div className="px-6 pt-4 pb-2">
        <h4 className="text-[11px] font-black text-gray-400 uppercase tracking-widest">
          Latest Properties
        </h4>
      </div>

      {properties.slice(0, 5).map(p => (
        <button
          key={p.id}
          onClick={() => {
            navigate(`/property/${p.seo?.slug || p.id}`);
            setIsSearchFocused(false);
            setSearchQuery("");
          }}
          className="w-full flex items-center gap-4 px-6 py-3 hover:bg-gray-50 text-left"
        >
          <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center text-xs font-black text-red-600">
            P
          </div>

          <div className="min-w-0">
            <div className="text-sm font-semibold text-gray-900 truncate">
              {p.title}
            </div>
            <div className="text-xs text-gray-500 truncate">
              {p.locality}
            </div>
          </div>
        </button>
      ))}

      {/* LATEST BLOGS */}
      <div className="px-6 pt-4 pb-2">
        <h4 className="text-[11px] font-black text-gray-400 uppercase tracking-widest">
          Latest Blogs
        </h4>
      </div>

      {blogs
        .filter(b => !b.pageType)
        .slice(0, 5)
        .map(b => (
          <button
            key={b.id}
            onClick={() => {
              navigate(`/blog/${b.slug}`);
              setIsSearchFocused(false);
              setSearchQuery("");
            }}
            className="w-full flex items-center gap-4 px-6 py-3 hover:bg-gray-50 text-left"
          >
            <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-xs font-black text-indigo-600">
              B
            </div>

            <div className="min-w-0">
              <div className="text-sm font-semibold text-gray-900 truncate">
                {b.title}
              </div>
              <div className="text-xs text-gray-500 truncate">
                {b.categories?.join(", ")}
              </div>
            </div>
          </button>
        ))}
    </div>
    </div>
  )}
</div>

              {/* Desktop Nav Links */}
              <div className="hidden lg:flex items-center space-x-8">
                <NavLink to="/" active={isActive('/')}>{t('nav_home')}</NavLink>
                <NavLink to="/search" active={isActive('/search')}>{t('nav_properties')}</NavLink>
                <NavLink to="/blog" active={isActive('/blog')}>Blog</NavLink>
                <NavLink to="/contact" active={isActive('/contact')}>{t('nav_contact')}</NavLink>
                <NavLink to="/client-login" active={isActive('/client-login')}>{t('nav_client_login')}</NavLink>
                
                <Link 
                  to="/contact" 
                  className="bg-red-600 text-white px-6 py-2 rounded-full font-bold hover:bg-red-700 transition-all shadow-lg shadow-red-600/20 text-sm active:scale-95"
                >
                  {t('nav_get_started')}
                </Link>

                {/* Lang Selector */}
                <div className="relative">
                  <button 
                    onClick={() => setIsLangOpen(!isLangOpen)}
                    className="flex items-center gap-1.5 text-gray-700 hover:text-red-600 font-bold transition-colors border border-gray-200 rounded-lg px-2.5 py-1.5 bg-gray-50/50"
                  >
                    <Globe className="w-4 h-4" />
                    <span className="uppercase text-xs">{language}</span>
                  </button>
                  
                  {isLangOpen && (
                    <div className="absolute right-0 mt-2 w-32 bg-white rounded-xl shadow-2xl border border-gray-100 py-2 animate-fade-in ring-1 ring-black/5">
                      <button onClick={() => toggleLanguage('en')} className={`block w-full text-left px-4 py-2 text-xs font-bold hover:bg-red-50 transition-colors ${language === 'en' ? 'text-red-600' : 'text-gray-700'}`}>English</button>
                      <button onClick={() => toggleLanguage('hi')} className={`block w-full text-left px-4 py-2 text-xs font-bold hover:bg-red-50 transition-colors ${language === 'hi' ? 'text-red-600' : 'text-gray-700'}`}>हिंदी</button>
                      <button onClick={() => toggleLanguage('mr')} className={`block w-full text-left px-4 py-2 text-xs font-bold hover:bg-red-50 transition-colors ${language === 'mr' ? 'text-red-600' : 'text-gray-700'}`}>मराठी</button>
                    </div>
                  )}
                </div>
              </div>

              {/* Mobile Menu Toggle */}
              <div className="lg:hidden">
                <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700 hover:text-red-600 p-2 bg-gray-100 rounded-lg transition-colors">
                  {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Menu Overlay */}
          {isOpen && (
            <div className="lg:hidden bg-white border-t border-gray-100 shadow-xl animate-fade-in">
              <div className="px-4 py-6 space-y-4">
                <MobileNavLink to="/" onClick={() => setIsOpen(false)}>{t('nav_home')}</MobileNavLink>
                <MobileNavLink to="/search" onClick={() => setIsOpen(false)}>{t('nav_properties')}</MobileNavLink>
                <MobileNavLink to="/blog" onClick={() => setIsOpen(false)}>Blog</MobileNavLink>
                <MobileNavLink to="/contact" onClick={() => setIsOpen(false)}>{t('nav_contact')}</MobileNavLink>
                <MobileNavLink to="/client-login" onClick={() => setIsOpen(false)}>{t('nav_client_login')}</MobileNavLink>
                <hr className="border-gray-100" />
                <button 
                  onClick={() => { setIsOpen(false); navigate('/agents?apply=true'); }}
                  className="w-full text-center bg-red-600 text-white font-bold py-3 rounded-xl shadow-lg"
                >
                  {t('nav_become_agent')}
                </button>
              </div>
            </div>
          )}
        </nav>
      </header>

    </>
  );
};

const NavLink: React.FC<{ to: string; active: boolean; children: React.ReactNode }> = ({ to, active, children }) => (
  <Link 
    to={to} 
    className={`${active ? 'text-red-600' : 'text-gray-500 hover:text-red-600'} font-bold transition-all duration-200 text-sm uppercase tracking-wider relative group`}
  >
    {children}
    <span className={`absolute -bottom-1 left-0 h-0.5 bg-red-600 transition-all duration-300 ${active ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
  </Link>
);

const MobileNavLink: React.FC<{ to: string; onClick: () => void; children: React.ReactNode }> = ({ to, onClick, children }) => (
  <Link 
    to={to} 
    onClick={onClick}
    className="block px-4 py-3 rounded-xl text-lg font-black text-gray-700 hover:text-red-600 hover:bg-red-50 transition-colors"
  >
    {children}
  </Link>
);

export default Navbar;