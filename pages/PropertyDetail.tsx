import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { MapPin, Square, CheckCircle, Phone, Ruler, FileCheck, CheckCircle2, Eye, Grid, Compass, IndianRupee, GraduationCap, Stethoscope, ShoppingBag, Plane, Train, Car, Navigation, X } from 'lucide-react';
import WhatsAppIcon from '../components/WhatsAppIcon';
import LeafletMap from '../components/LeafletMap';
import PropertyCard from '../components/PropertyCard';
import PropertyGallery from "../components/PropertyGallery";
import { useLanguage } from '../contexts/LanguageContext';
import { useData } from '../contexts/DataContext';
import { Lead, PlotUnit, PlaceType } from '../types';
import { generateMetadata } from '../utils/metadataGenerator';
import SEO from "../components/SEO";

const PropertyDetail: React.FC = () => {
  const { slug } = useParams();
  console.log("ROUTER SLUG =", slug);
  const { t } = useLanguage();
  const { properties, agents, addLead, incrementPropertyView } = useData();
  const hasIncrementedView = useRef<string | null>(null);


  const property = useMemo(() => {
  if (!slug) return undefined;

  const normalize = (v?: string) =>
    v?.toLowerCase().trim();

  const buildSlug = (p: any) =>
    (
      p.seo?.slug ||
      p.title
        ?.toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-") ||
      p.id
    ).toLowerCase();

  const s = normalize(slug);

  return properties.find(p => {
    if (!p) return false;

    const storedSlug = normalize(p.seo?.slug);
    const generatedSlug = buildSlug(p);
    const idMatch = normalize(p.id);

    return (
      storedSlug === s ||
      generatedSlug === s ||
      idMatch === s
    );
  });
}, [properties, slug]);
  
  const seo = useMemo(() => property
    ? generateMetadata({
        title: property.title,
        locality: property.locality,
        type: property.type,
        size: property.plotSize,
        approval: property.approval,
        id: property.id,
        price: property.price
      })
    : null, [property]);

const agent = useMemo(() => {
  if (!property) return undefined;

  const found = agents.find(a => String(a.id) === String(property.agentId));

  return found ?? agents[0]; // fallback prevents infinite loading
}, [agents, property]);
  
  const [selectedPlot, setSelectedPlot] = useState<PlotUnit | null>(null);
  const [showEnquiryModal, setShowEnquiryModal] = useState(false);

  // Form State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });

  const handleEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!property) return;
    setIsSubmitting(true);

    const newLead: Lead = {
      id: `lead_${Date.now()}`,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      interest: "Property Enquiry",
      propertyId: property.id,
      propertyTitle: property.title,
      propertySlug: property.seo?.slug ?? property.id,
      locality: property.locality,
      plotNumber: selectedPlot?.plotNumber,
      plotId: selectedPlot?.id,
      status: "New Enquiry",
      source: "Property Detail Page",
      date: new Date().toISOString(),
      notes: `
        Property: ${property.title}
        Location: ${property.locality}
        Plot: ${selectedPlot?.plotNumber || "Full Layout"}
      `
    };

    setTimeout(() => {
      addLead(newLead);
      setIsSubmitting(false);
      setIsSuccess(true);
      setShowEnquiryModal(false);
      setFormData({ name: '', email: '', phone: '' });
    }, 1000);
  };

  // Strictly one-time increment to avoid state-trigger loops
  useEffect(() => {
    if (property && hasIncrementedView.current !== property.id) {
      incrementPropertyView(property.id);
      hasIncrementedView.current = property.id;
    }
  }, [property?.id, incrementPropertyView]);

if (!property) {
  return (
    <div className="p-40 text-center font-bold text-gray-400 uppercase tracking-widest">
      {t('property_not_found')}
    </div>
  );
}

if (!agent) {
  return (
    <div className="p-40 text-center font-bold text-gray-300 uppercase tracking-widest">
      Loading agent...
    </div>
  );
}

  const isSold = property.status === 'Sold';
  const isAvailable = property.status === 'Available';

  const getStatusColor = (status: string) => {
    switch(status) {
        case 'Available': return 'bg-green-500 hover:bg-green-600 border-green-600 text-white shadow-green-100';
        case 'Reserved': return 'bg-yellow-400 hover:bg-yellow-500 border-yellow-500 text-yellow-900 shadow-yellow-100';
        case 'Token Paid': return 'bg-orange-400 hover:bg-orange-500 border-orange-500 text-white shadow-orange-100';
        case 'Sold': return 'bg-red-500 border-red-600 text-white opacity-90 shadow-red-100';
        case 'Blocked': return 'bg-gray-400 border-gray-500 text-white opacity-50';
        default: return 'bg-gray-200';
    }
  };

  const getPlaceIcon = (type: PlaceType) => {
      switch(type) {
          case 'School': return <GraduationCap size={18} className="text-blue-600"/>;
          case 'Hospital': return <Stethoscope size={18} className="text-red-600"/>;
          case 'Mall': return <ShoppingBag size={18} className="text-purple-600"/>;
          case 'Airport': return <Plane size={18} className="text-sky-600"/>;
          case 'Metro': return <Train size={18} className="text-orange-600"/>;
          case 'Station': return <Train size={18} className="text-orange-600"/>;
          case 'Highway': return <Car size={18} className="text-gray-700"/>;
          default: return <Navigation size={18} className="text-green-600"/>;
      }
  };

  return (
<>
  {seo && <SEO metadata={seo} type="product" />}
  <div className="bg-white min-h-screen pb-20">
      <div className="bg-gray-50 py-6 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <PropertyGallery images={property.images || []} />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="flex flex-col lg:flex-row gap-12">
          
          <div className="flex-1">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                    <span className="text-red-600 font-black tracking-widest uppercase text-xs">
                    {property.type} • {property.approval}
                    </span>
                    {!isAvailable && (
                        <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase text-white ${isSold ? 'bg-red-600' : 'bg-orange-500'}`}>
                            {property.status}
                        </span>
                    )}
                </div>
                <h1 className="text-4xl font-bold font-playfair text-gray-900 leading-tight">{property.title}</h1>
                <div className="flex items-center text-gray-500 gap-6 text-sm">
                  <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-red-600" /> {property.locality}, Nagpur</span>
                  <span className="flex items-center gap-1.5 text-xs font-bold uppercase"><Eye className="w-4 h-4" /> {property.stats?.views || 0} visits</span>
                </div>
              </div>
              <div className="mt-6 md:mt-0">
                <p className="text-3xl font-black text-red-600 font-inter">
                  {t('call_for_price')}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-1 border-y border-gray-100 py-8 mb-10">
               <div className="text-center px-4">
                 <span className="block text-gray-400 text-[10px] font-black uppercase tracking-widest mb-2">Area</span>
                 <div className="flex items-center justify-center gap-2 text-xl font-bold text-gray-800">
                    <Square className="w-5 h-5 text-red-600" /> {property.plotSize} <span className="text-xs text-gray-400 font-normal">sqft</span>
                 </div>
               </div>
               <div className="text-center px-4 border-x border-gray-100">
                 <span className="block text-gray-400 text-[10px] font-black uppercase tracking-widest mb-2">Dimensions</span>
                 <div className="flex items-center justify-center gap-2 text-xl font-bold text-gray-800">
                    <Ruler className="w-5 h-5 text-red-600" /> {property.dimensions}
                 </div>
               </div>
               <div className="text-center px-4">
                 <span className="block text-gray-400 text-[10px] font-black uppercase tracking-widest mb-2">Sanction</span>
                 <div className="flex items-center justify-center gap-2 text-xl font-bold text-gray-800 uppercase">
                    <FileCheck className="w-5 h-5 text-red-600" /> {property.approval}
                 </div>
               </div>
            </div>

            <div className="mb-12">
              <h3 className="text-lg font-black uppercase tracking-widest mb-6 border-l-4 border-red-600 pl-4">{t('description')}</h3>
              <p className="text-gray-600 leading-relaxed text-lg">{property.description}</p>
            </div>

            {/* Layout Inventory Grid */}
            {property.inventory && property.inventory.length > 0 && (
                <div className="mb-12 bg-white p-8 rounded-3xl border border-gray-100 shadow-xl shadow-gray-200/50">
                    <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                        <h3 className="text-xl font-black flex items-center gap-3 uppercase tracking-tighter"><Grid className="w-6 h-6 text-red-600" /> Layout Availability</h3>
                        <div className="flex gap-4 text-[10px] font-black uppercase tracking-widest">
                            <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-green-500 rounded-sm"></span> Available</span>
                            <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-yellow-400 rounded-sm"></span> Reserved</span>
                            <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-red-600 rounded-sm"></span> Sold</span>
                        </div>
                    </div>
                    
                    <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-2.5">
                        {(property.inventory || []).map(plot => (
                            <button 
                                key={plot.id}
                                disabled={plot.status === 'Sold' || plot.status === 'Blocked'}
                                onClick={() => setSelectedPlot(plot)}
                                className={`
                                    h-12 rounded-lg border font-black text-sm
                                    flex flex-col items-center justify-center transition-all shadow-sm
                                    ${getStatusColor(plot.status)}
                                    ${selectedPlot?.id === plot.id ? 'ring-4 ring-red-500/30 scale-105 z-10' : 'hover:scale-105 active:scale-95'}
                                `}
                            >
                                <span className="text-base tracking-wide">
                                    {plot.plotNumber}
                                </span>
                            </button>
                        ))}
                    </div>
                    
                    {selectedPlot && (
                        <div className="mt-8 bg-gray-900 rounded-2xl shadow-2xl p-6 text-white animate-in slide-in-from-top-4 duration-300">
                            <div className="flex justify-between items-center mb-6">
                                <h4 className="font-black text-xl tracking-tight">Plot No. {selectedPlot.plotNumber} Summary</h4>
                                <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${selectedPlot.status === 'Available' ? 'bg-green-500' : 'bg-orange-500'}`}>
                                    {selectedPlot.status}
                                </span>
                            </div>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-6">
                                <div><p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Area</p><p className="text-lg font-bold">{selectedPlot.size} sqft</p></div>
                                <div><p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Dimensions</p><p className="text-lg font-bold">{selectedPlot.dimensions || 'Standard'}</p></div>
                                <div><p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Facing</p><p className="text-lg font-bold">{selectedPlot.facing || 'N/A'}</p></div>
                                <div><p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Estimate</p><p className="text-lg font-bold text-red-500">{t('call_for_price')}</p></div>
                            </div>
                            <button onClick={() => setShowEnquiryModal(true)} className="w-full bg-red-600 hover:bg-red-700 text-white py-4 rounded-xl font-black uppercase tracking-widest shadow-lg shadow-red-600/20 transition-all">
                                Request Details for Plot {selectedPlot.plotNumber}
                            </button>
                        </div>
                    )}
                </div>
            )}

            <div className="mb-12">
              <h3 className="text-lg font-black uppercase tracking-widest mb-6 border-l-4 border-red-600 pl-4">{t('location_neighborhood')}</h3>
              <LeafletMap coordinates={property.coordinates || [21.1458, 79.0882]} showRadius={true} label={property.title} height="450px" />
            </div>

            {property.nearbyPlaces && property.nearbyPlaces.length > 0 && (
                <div className="mb-12">
                    <h3 className="text-lg font-black uppercase tracking-widest mb-6 border-l-4 border-red-600 pl-4">Proximity Highlights</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {(property.nearbyPlaces || []).map((place, idx) => (
                            <div key={idx} className="flex items-center justify-between p-5 bg-white rounded-2xl border border-gray-100 hover:border-red-100 hover:shadow-lg transition-all group">
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-gray-50 rounded-xl group-hover:bg-red-50 transition-colors">
                                        {getPlaceIcon(place.type)}
                                    </div>
                                    <div>
                                        <p className="font-black text-gray-900 tracking-tight">{place.name}</p>
                                        <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">{place.type}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <span className="block text-lg font-black text-red-600">{place.distance}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <div>
              <h3 className="text-lg font-black uppercase tracking-widest mb-6 border-l-4 border-red-600 pl-4">{t('amenities')}</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {(property.amenities || []).map(item => (
                  <div key={item} className="flex items-center gap-3 text-gray-700 font-bold text-sm">
                    <div className="w-6 h-6 bg-green-50 rounded-full flex items-center justify-center">
                        <CheckCircle size={14} className="text-green-600" />
                    </div>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="w-full lg:w-96">
            <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 p-8 sticky top-32 z-10">
              <div className="flex items-center gap-4 mb-8">
                <img src={agent.photo || "/placeholder.jpg"} alt={agent.name} className="w-20 h-20 rounded-2xl object-cover ring-4 ring-gray-50 shadow-md" />
                <div>
                  <h3 className="font-black text-xl tracking-tighter text-gray-900">{agent.name}</h3>
                  <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Portfolio Manager</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-8">
                <a href={`tel:${agent.phone}`} className="flex flex-col items-center justify-center gap-1 py-4 bg-red-50 text-red-600 rounded-2xl hover:bg-red-100 transition-colors border border-red-100 shadow-sm active:scale-95">
                  <Phone size={20} /> <span className="text-[10px] font-black uppercase">Call</span>
                </a>
                <a href={`https://wa.me/${agent.whatsapp}`} className="flex flex-col items-center justify-center gap-1 py-4 bg-green-50 text-green-600 rounded-2xl hover:bg-green-100 transition-colors border border-green-100 shadow-sm active:scale-95">
                   <WhatsAppIcon size={20} /> <span className="text-[10px] font-black uppercase">WhatsApp</span>
                </a>
              </div>

              {isSuccess ? (
                <div className="bg-green-50 border-2 border-green-200 rounded-2xl p-8 text-center animate-in zoom-in-95 duration-500">
                  <CheckCircle2 className="w-16 h-16 text-green-600 mx-auto mb-4" />
                  <h4 className="font-black text-lg text-green-900 mb-1">ENQUIRY SENT</h4>
                  <p className="text-xs text-green-700 font-bold uppercase tracking-widest opacity-70">We will call you soon</p>
                </div>
              ) : isSold ? (
                   <div className="bg-gray-100 p-8 rounded-2xl text-center border border-gray-200">
                       <p className="text-gray-400 font-black text-sm uppercase tracking-widest">Property Sold Out</p>
                   </div>
                ) : (
                    <form onSubmit={handleEnquiry} className="space-y-5">
                        <h4 className="font-black text-sm uppercase tracking-widest text-gray-400 mb-2">{t('schedule_tour')}</h4>
                        {selectedPlot && (
                            <div className="bg-red-50 p-3 rounded-xl text-[10px] text-red-800 font-black uppercase tracking-widest border border-red-100">
                                Selecting Plot No. {selectedPlot.plotNumber}
                            </div>
                        )}
                        <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} placeholder={t('your_name')} className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl text-sm font-bold focus:ring-4 focus:ring-red-500/10 focus:border-red-500 outline-none transition-all" />
                        <input required type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} placeholder={t('email_address')} className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl text-sm font-bold focus:ring-4 focus:ring-red-500/10 focus:border-red-500 outline-none transition-all" />
                        <input required type="tel" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} placeholder={t('phone_number')} className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl text-sm font-bold focus:ring-4 focus:ring-red-500/10 focus:border-red-500 outline-none transition-all" />
                        <button disabled={isSubmitting} className="w-full bg-red-600 text-white font-black py-5 rounded-2xl hover:bg-red-700 transition-all shadow-xl shadow-red-600/30 active:scale-95 uppercase tracking-widest">
                            {isSubmitting ? 'PROCESSING...' : t('send_request')}
                        </button>
                    </form>
                )
              }
            </div>
          </aside>
        </div>

        <div className="mt-32">
          <h2 className="text-3xl font-bold mb-10 font-playfair">{t('similar_properties')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {properties
              .filter(
                (p) =>
                p &&
                (p.seo?.slug ?? p.id) !== (property?.seo?.slug ?? property?.id) &&
                p.locality === property.locality
           )
            .slice(0, 3)
            .map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        </div>
      </div>

      {/* ENQUIRY MODAL */}
      {showEnquiryModal && (
          <div className="fixed inset-0 z-[6000] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in duration-300">
            <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl border border-gray-100 p-10 relative animate-in zoom-in-95 duration-300">
                <button onClick={() => setShowEnquiryModal(false)} className="absolute top-6 right-6 text-gray-300 hover:text-red-600 p-1 transition-colors"><X size={28} /></button>
                <h3 className="text-3xl font-black text-gray-900 mb-8 font-playfair tracking-tighter text-center">Confirm Interest</h3>
                {selectedPlot && (
                  <div className="bg-gray-50 p-4 rounded-2xl mb-8 border border-gray-100 flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase text-gray-400">Plot {selectedPlot.plotNumber}</span>
                    <span className="font-bold text-red-600">{selectedPlot.size} SQFT</span>
                  </div>
                )}
                <form onSubmit={handleEnquiry} className="space-y-6">
                    <input required type="text" placeholder="Full Name" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-200 focus:ring-4 focus:ring-red-500/10 focus:border-red-500 outline-none font-bold transition-all" />
                    <input required type="email" placeholder="Email" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-200 focus:ring-4 focus:ring-red-500/10 focus:border-red-500 outline-none font-bold transition-all" />
                    <input required type="tel" placeholder="Phone" value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-200 focus:ring-4 focus:ring-red-500/10 focus:border-red-500 outline-none font-bold transition-all" />
                    <button type="submit" disabled={isSubmitting} className="w-full bg-red-600 hover:bg-red-700 text-white py-5 rounded-2xl font-black uppercase tracking-widest transition-all shadow-xl shadow-red-600/30 active:scale-95">
                        {isSubmitting ? 'PROCESSING...' : 'SEND INQUIRY'}
                    </button>
                </form>
            </div>
          </div>
      )}
    </div>
  </>
);
};

export default PropertyDetail;