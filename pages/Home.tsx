
import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ArrowRight, Star, Map, Building, Briefcase, MapPin, ChevronDown } from 'lucide-react';
import PropertyCard from '../components/PropertyCard';
import SEO from '../components/SEO';
import { TESTIMONIALS, PLOT_TYPES } from '../constants';
import { INDIAN_STATES } from '../Data/locationData';
import type { LocaleString } from '../Data/locationData';
import { generateGlobalSeo } from '../utils/metadataGenerator';
import { useLanguage } from '../contexts/LanguageContext';
import { useData } from '../contexts/DataContext';
import { PublishStatus } from '../types';
import FeaturedBlogSection from '../components/FeaturedBlogSection';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [location, setLocation] = useState('');
  const [propertyType, setPropertyType] = useState('all');
  const { t, language } = useLanguage();
const { properties, blogs } = useData();

const featuredBlogPosts = useMemo(() => {
  const published = blogs.filter(
    p => p.status === PublishStatus.PUBLISHED && !p.pageType
  );

  const featured = published.filter(
    p => p.visibility?.featuredOnHome
  );

  if (featured.length > 0) return featured.slice(0, 3);

  return published
    .sort(
      (a, b) =>
        new Date(b.publishDate || b.createdAt).getTime() -
        new Date(a.publishDate || a.createdAt).getTime()
    )
    .slice(0, 3);
}, [blogs]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (location) params.append('location', location);
    if (propertyType !== 'all') params.append('type', propertyType);
    navigate(`/search?${params.toString()}`);
  };

  const featuredProperties = useMemo(() => {
    const featured = properties.filter(p => p.featured);
    if (featured.length > 0) return featured.slice(0, 3);
    return [...properties]
      .sort((a, b) => new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime())
      .slice(0, 3);
  }, [properties]);

  const locationLookup = useMemo(() => {
    const lookup: Record<string, LocaleString> = {};
    for (const state of INDIAN_STATES) {
      for (const district of state.districts) {
        for (const tehsil of district.tehsils) {
          for (const village of tehsil.villages) {
            lookup[village.name.en] = village.name;
          }
        }
      }
    }
    return lookup;
  }, []);

  const availableLocations = useMemo(() => {
    const locSet = new Set(properties.map(p => p.locality));
    return Array.from(locSet).sort();
  }, [properties]);

  const globalSeo = useMemo(() => generateGlobalSeo('home'), []);

  return (
    <div className="flex flex-col min-h-screen">
      <SEO metadata={globalSeo} />
      
      {/* Enhanced Hero Section */}
      <div className="relative min-h-[700px] flex items-center justify-center pt-32 pb-24 overflow-hidden">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transition-transform duration-[10s] hover:scale-105"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=2500&q=80")' }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-gray-900/70 via-gray-900/40 to-gray-900/80" />
        </div>
        
        <div className="relative z-10 w-full max-w-5xl px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-yellow-400 text-sm font-bold mb-8 animate-fade-in">
            <Star className="w-4 h-4 fill-yellow-400" />
            <span className="tracking-widest uppercase">Premium Real Estate in Nagpur</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 font-playfair tracking-tight leading-[1.1]">
            Build Your Legacy on <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 to-yellow-500">
              Trusted Land
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-200 mb-12 max-w-3xl mx-auto font-light">
             Ashray Group brings you NMRDA & NIT sanctioned layouts in Nagpur's most promising investment corridors.
          </p>

          {/* Glassmorphism Search Bar */}
          <div className="bg-white/10 backdrop-blur-xl p-3 rounded-[2rem] border border-white/20 shadow-2xl max-w-4xl mx-auto">
            <form onSubmit={handleSearch} className="flex flex-col md:flex-row items-center gap-2">
              
              <div className="flex-1 w-full relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-white/60">
                  <MapPin size={18} />
                </div>
                <select 
                   className="w-full h-14 pl-12 pr-4 rounded-2xl bg-white/10 border border-white/10 focus:bg-white text-white focus:text-gray-900 transition-all outline-none appearance-none"
                   value={location}
                   onChange={(e) => setLocation(e.target.value)}
                >
                  <option value="" className="text-gray-900">Any Location</option>
                  {availableLocations.map(l => {
                    const locale = locationLookup[l];
                    return (
                      <option key={l} value={l} className="text-gray-900">
                        {locale ? locale[language] : l}
                      </option>
                    );
                  })}
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none" size={16} />
              </div>

              <div className="flex-1 w-full relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-white/60">
                  <Building size={18} />
                </div>
                <select 
                   className="w-full h-14 pl-12 pr-4 rounded-2xl bg-white/10 border border-white/10 focus:bg-white text-white focus:text-gray-900 transition-all outline-none appearance-none"
                   value={propertyType}
                   onChange={(e) => setPropertyType(e.target.value)}
                >
                  <option value="all" className="text-gray-900">All Plot Types</option>
                  {PLOT_TYPES.map(t => <option key={t} value={t} className="text-gray-900">{t}</option>)}
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none" size={16} />
              </div>

              <button 
                type="submit"
                className="w-full md:w-auto bg-red-600 hover:bg-red-700 text-white h-14 px-10 rounded-2xl font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-red-600/30 hover:scale-105 active:scale-95"
              >
                <Search className="w-5 h-5" />
                Explore
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Trust Badges */}
      <section className="py-12 bg-gray-50 border-b border-gray-100">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
               <div className="flex items-center gap-2 font-bold text-gray-800"><span className="text-red-600 text-2xl font-playfair">NMRDA</span> APPROVED</div>
               <div className="flex items-center gap-2 font-bold text-gray-800"><span className="text-red-600 text-2xl font-playfair">NIT</span> SANCTIONED</div>
               <div className="flex items-center gap-2 font-bold text-gray-800"><span className="text-red-600 text-2xl font-playfair">RL</span> AUTHORIZED</div>
               <div className="flex items-center gap-2 font-bold text-gray-800"><span className="text-red-600 text-2xl font-playfair">RERA</span> REGISTERED</div>
            </div>
         </div>
      </section>

      {/* Quick Categories */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4 font-playfair">Investment Categories</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">Diverse land options tailored for high-growth residential and commercial development.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <QuickFilterButton icon={<Map />} label="NMRDA Layouts" color="bg-orange-50 text-orange-700 hover:bg-orange-600 hover:text-white" />
            <QuickFilterButton icon={<Star />} label="Premium Plots" color="bg-yellow-50 text-yellow-700 hover:bg-yellow-600 hover:text-white" />
            <QuickFilterButton icon={<Building />} label="Commercial Land" color="bg-blue-50 text-blue-700 hover:bg-blue-600 hover:text-white" />
            <QuickFilterButton icon={<Briefcase />} label="Mihan Special" color="bg-red-50 text-red-700 hover:bg-red-600 hover:text-white" />
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <div className="text-red-600 font-bold text-sm uppercase tracking-widest mb-2">Featured Collection</div>
              <h2 className="text-4xl font-bold text-gray-900 font-playfair">{t('featured_properties')}</h2>
            </div>
            <button onClick={() => navigate('/search')} className="group flex items-center gap-2 text-gray-900 font-bold hover:text-red-600 transition-colors">
              {t('view_all')} <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {featuredProperties.map(property => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-red-100 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-pulse" />
              <img 
                src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Ashray Vision" 
                className="relative z-10 rounded-3xl shadow-2xl border-8 border-gray-50"
              />
              <div className="absolute -bottom-10 -right-10 bg-red-600 text-white p-8 rounded-2xl shadow-xl z-20 hidden md:block">
                 <div className="text-4xl font-bold font-playfair mb-1">6+</div>
                 <div className="text-sm font-medium opacity-90 uppercase tracking-widest">Years of Trust</div>
              </div>
            </div>
            <div>
              <div className="text-red-600 font-bold text-sm uppercase tracking-widest mb-4">Our Philosophy</div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6 font-playfair leading-tight">Legacy of Building <br /> Excellence Since 2018</h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Ashray Group has a long-standing heritage in real estate. We create enduring spaces that combine value and quality, consistently delivering properties that proliferate over time.
              </p>
              <ul className="space-y-4 mb-10">
                {['Clear Title Properties', 'Fast Growth Localities', 'Legal Assistance', 'Transparent Dealings'].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-gray-800 font-medium">
                    <div className="w-6 h-6 rounded-full bg-red-100 text-red-600 flex items-center justify-center">
                      <ArrowRight size={14} />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
              <button onClick={() => navigate('/contact')} className="bg-gray-900 text-white px-10 py-4 rounded-xl font-bold hover:bg-black transition-colors shadow-lg">
                About Our Group
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Blog Section */}
      <FeaturedBlogSection posts={featuredBlogPosts} />

      {/* CTA Section */}
      <section className="py-24 bg-red-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
        <div className="max-w-4xl mx-auto px-4 text-center text-white relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 font-playfair">{t('ready_journey')}</h2>
          <p className="text-red-100 mb-12 text-xl font-light">Join 1000+ happy families who found their perfect investment with us.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => navigate('/contact')}
              className="bg-white text-red-600 px-12 py-4 rounded-2xl font-bold hover:bg-gray-100 transition-all shadow-2xl hover:scale-105 active:scale-95"
            >
              {t('contact_us_today')}
            </button>
            <button 
              onClick={() => navigate('/search')}
              className="bg-red-700/50 backdrop-blur-sm border border-white/20 text-white px-12 py-4 rounded-2xl font-bold hover:bg-red-700/80 transition-all shadow-xl hover:scale-105 active:scale-95"
            >
              Browse Inventory
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

const QuickFilterButton: React.FC<{ icon: React.ReactNode; label: string; color: string }> = ({ icon, label, color }) => (
  <button className={`${color} p-8 rounded-3xl flex flex-col items-center justify-center gap-4 transition-all duration-300 hover:-translate-y-2 shadow-sm hover:shadow-xl`}>
    <div className="p-4 bg-white/50 rounded-2xl text-2xl group-hover:scale-110 transition-transform">{icon}</div>
    <span className="font-bold tracking-wide">{label}</span>
  </button>
);

export default Home;