import React, { useState } from 'react';
import { X, Check, BellRing } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { useLanguage } from '../contexts/LanguageContext';
import { useData } from '../contexts/DataContext';
import { Lead } from '../types';

const LeadCapture: React.FC = () => {
  const [showNewsletter, setShowNewsletter] = useState(false);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const { t } = useLanguage();
  const { addLead } = useData();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    const newLead: Lead = {
      id: `lead_${Date.now()}`,
      name: 'Newsletter Subscriber',
      phone: 'N/A',
      email: email,
      interest: 'Newsletter Subscription',
      status: 'New Enquiry',
      source: 'Popup',
      date: new Date().toISOString().split('T')[0],
      notes: 'Subscribed to elite club newsletter.'
    };

    addLead(newLead);

    try {
      await fetch(`${import.meta.env.VITE_API_URL}/newsletter/subscribe`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          source: "elite_club"
        })
      });
    } catch (err) {
      console.error("Elite Club notification failed", err);
    }

    setSubmitted(true);
    setTimeout(() => {
      setShowNewsletter(false);
    }, 2000);
  };

  return (
    <>
      {/* GLOBAL ACTIONS LAYER - Offset to avoid overlap with bottom-6 Right FAB */}
      <div className="fixed bottom-24 right-6 z-[4000] flex flex-col gap-4 pointer-events-none">
          
          {/* Join Elite Club Mini-CTA */}
          <button 
            onClick={() => setShowNewsletter(true)}
            className="pointer-events-auto bg-gray-900 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform active:scale-95 flex items-center justify-center group relative border border-white/10"
            title="Join Elite Club"
          >
            <BellRing className="w-6 h-6 group-hover:animate-bounce" />
            <span className="absolute right-full mr-4 bg-gray-900 text-white text-[10px] font-black px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl border border-white/5">ELITE CLUB</span>
          </button>

          {/* WhatsApp Button */}
          <a 
            href="https://wa.me/918888854912" 
            target="_blank" 
            rel="noreferrer"
            className="pointer-events-auto bg-green-500 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform active:scale-95 flex items-center justify-center group relative border border-white/10"
            aria-label="Contact on WhatsApp"
          >
            <WhatsAppIcon size={36} className="w-9 h-9" />
            <span className="absolute right-full mr-4 bg-green-500 text-white text-[10px] font-black px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl border border-white/5">WHATSAPP</span>
          </a>
      </div>

      {/* Newsletter Modal */}
      {showNewsletter && (
       <div className="fixed inset-0 z-[6000] flex items-center justify-center bg-black/70 backdrop-blur-md p-4 animate-in fade-in duration-300">
         <div className="bg-white relative rounded-3xl shadow-2xl max-w-md w-full overflow-hidden animate-in zoom-in-95 duration-300">
             <button 
               onClick={() => setShowNewsletter(false)}
               className="absolute top-5 right-5 text-gray-400 hover:text-red-600 transition-colors z-10 p-1"
             >
               <X className="w-7 h-7" />
             </button>
             
             <div className="bg-red-600 p-10 text-white text-center">
               <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-white/20">
                 <BellRing className="w-10 h-10 text-yellow-300 animate-pulse" />
               </div>
               <h3 className="text-3xl font-black font-playfair mb-3 leading-tight">{t('join_club')}</h3>
               <p className="text-red-100 text-sm font-medium opacity-90">{t('club_desc')}</p>
             </div>

             <div className="p-10 bg-white">
               {submitted ? (
                 <div className="text-center py-6">
                   <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                     <Check className="w-8 h-8 text-green-600" />
                   </div>
                   <p className="text-green-800 text-lg font-black uppercase tracking-widest">SUCCESS!</p>
                   <p className="text-gray-500 text-sm mt-2">Check your email for the next steps.</p>
                 </div>
               ) : (
                 <form className="space-y-6" onSubmit={handleSubmit}>
                   <div>
                     <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-1">{t('email_address')}</label>
                     <input 
                        type="email" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="your@email.com" 
                        className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-4 focus:ring-red-500/10 focus:border-red-500 outline-none font-semibold transition-all" 
                        required 
                      />
                   </div>
                   <button className="w-full bg-red-600 text-white font-black py-5 rounded-2xl hover:bg-red-700 transition-all shadow-xl shadow-red-600/30 active:scale-95 uppercase tracking-widest text-sm">
                     {t('subscribe')}
                   </button>
                   <p className="text-[10px] text-center text-gray-400 font-bold mt-4 italic">
                     🔒 {t('privacy')}
                   </p>
                 </form>
               )}
             </div>
          </div>
        </div>
      )}
    </>
  );
};

export default LeadCapture;
