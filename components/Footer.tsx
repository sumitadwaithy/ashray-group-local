
import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, Home } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useBranding } from '../BrandingContext';
import { useData } from '../contexts/DataContext';

const Footer: React.FC = () => {
  const { t } = useLanguage();
  const { branding, contact  } = useBranding();
  const { blogs } = useData();

const legalPages = React.useMemo(() => {
  return blogs
    .filter(b => b.pageType && !b.deleted && !b.trashedAt)
    .sort((a, b) => (a.pageType || '').localeCompare(b.pageType || ''));
}, [blogs]);

  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              {branding.primaryLogoDark ? (
                <img
                   src={branding.primaryLogoDark}
                   alt={branding.siteTitle}
                   className="h-12 w-auto object-contain"
                />
               ) : branding.primaryLogoLight ? (
                <img
                   src={branding.primaryLogoLight}
                   alt={branding.siteTitle}
                   className="h-12 w-auto object-contain brightness-0 invert"
                />
               ) : (
                <Home className="w-12 h-12 text-red-500" />
              )}
              <span className="font-playfair text-xl font-bold">
                {branding.siteTitle}
              </span>
            </div>
            <p className="text-gray-400 leading-relaxed mb-6 break-words whitespace-pre-line">
               {branding.footerDescription}
            </p>
            <div className="flex space-x-4">
            {contact.facebook && (
              <SocialIcon href={contact.facebook} icon={<Facebook className="w-5 h-5" />} />
            )}
            {contact.twitter && (
              <SocialIcon href={contact.twitter} icon={<Twitter className="w-5 h-5" />} />
            )}
            {contact.instagram && (
              <SocialIcon href={contact.instagram} icon={<Instagram className="w-5 h-5" />} />
            )}
            {contact.linkedin && (
              <SocialIcon href={contact.linkedin} icon={<Linkedin className="w-5 h-5" />} />
            )}
           </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">{t('quick_links')}</h4>
            <ul className="space-y-3">
              <FooterLink to="/">{t('nav_home')}</FooterLink>
              <FooterLink to="/search">{t('nav_properties')}</FooterLink>
              <FooterLink to="/agents">{t('nav_agents')}</FooterLink>
              <FooterLink to="/contact">{t('nav_contact')}</FooterLink>
              <FooterLink to="/client-login">{t('nav_client_login')}</FooterLink>
              <FooterLink to="/admin">{t('nav_admin')}</FooterLink>
            </ul>
          </div>

          {/* Legal Pages */}
<div>
  <h4 className="text-lg font-semibold mb-6">Legal</h4>

  <ul className="space-y-3">
    {legalPages.map(page => (
        <FooterLink key={page.id} to={`/${page.pageType}`}>
          {page.title}
        </FooterLink>
      ))}
  </ul>
</div>

          {/* Contact */}
          <div>
              <h4 className="text-lg font-semibold mb-6">{t('contact_info')}</h4>
              <ul className="space-y-4">

              {contact.address && (
                <li className="flex items-start gap-3 text-gray-400">
                  <MapPin className="w-5 h-5 text-yellow-500 mt-0.5" />
                  <span className="whitespace-pre-line">{contact.address}</span>
                 </li>
               )}

              {contact.phone && (
                <li className="flex items-center gap-3 text-gray-400">
                  <Phone className="w-5 h-5 text-yellow-500" />
                  <a
                    href={`tel:+91${contact.phone.replace(/\D/g, "")}`}
                    className="hover:text-white transition-colors"
                  >
                    +91 {contact.phone.replace(/\D/g, "")}
                  </a>
               </li>
              )}

              {contact.email && (
                <li className="flex items-center gap-3 text-gray-400">
                  <Mail className="w-5 h-5 text-yellow-500" />
                  <a
                    href={`mailto:${contact.email}`}
                    className="hover:text-white transition-colors"
                  >
                   {contact.email}
                 </a>
               </li>
              )}

          </ul>
         </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} {branding.siteTitle}. {t('rights_reserved')}</p>
        </div>
      </div>
    </footer>
  );
};

const FooterLink: React.FC<{ to: string; children: React.ReactNode }> = ({ to, children }) => (
  <li>
    <Link to={to} className="text-gray-400 hover:text-white transition-colors">
      {children}
    </Link>
  </li>
);

const SocialIcon: React.FC<{ href: string; icon: React.ReactNode }> = ({ href, icon }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="bg-gray-800 p-2 rounded-full hover:bg-red-600 transition-colors text-white"
  >
    {icon}
  </a>
);


export default Footer;