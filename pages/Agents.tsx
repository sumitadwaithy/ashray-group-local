
import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Phone, Mail, Award, ArrowRight, UserPlus, X, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { useData } from '../contexts/DataContext';
import { AgentApplication, AgentRole } from '../types';

const Agents: React.FC = () => {
  const { t } = useLanguage();
  const { agents, addApplication } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
      const params = new URLSearchParams(location.search);
     if (params.get('apply') === 'true') {
       setIsModalOpen(true);
     }
   }, [location.search]);


  const [formStatus, setFormStatus] = useState<'idle' | 'submitted'>('idle');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    experience: '',
    preferredRole: 'Field Agent' as AgentRole,
    preferredTerritory: '',
    about: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newApplication: AgentApplication = {
      id: `app_${Date.now()}`,
      ...formData,
      status: 'pending',
      dateApplied: new Date().toISOString()
    };
    addApplication(newApplication);
    setFormStatus('submitted');
    setTimeout(() => {
      setIsModalOpen(false);
      setFormStatus('idle');
      setFormData({ name: '', email: '', phone: '', experience: '', preferredRole: 'Field Agent', preferredTerritory: '', about: '' });
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-12 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4 font-playfair">{t('meet_experts')}</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {t('experts_desc')}
          </p>
        </div>

        {/* Agents Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {agents.map(agent => (
            <div key={agent.id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100 group">
              <div className="h-64 overflow-hidden relative">
                <img 
                  src={agent.photo} 
                  alt={agent.name} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-6">
                   <div className="flex gap-4">
                     <button className="p-2 bg-white rounded-full text-red-600 hover:bg-red-600 hover:text-white transition-colors">
                       <Phone className="w-5 h-5" />
                     </button>
                     <button className="p-2 bg-white rounded-full text-red-600 hover:bg-red-600 hover:text-white transition-colors">
                       <Mail className="w-5 h-5" />
                     </button>
                   </div>
                </div>
              </div>
              <div className="p-6 text-center">
                <h3 className="text-xl font-bold text-gray-900 mb-1">{agent.name}</h3>
                <p className="text-red-600 font-medium text-sm mb-4">{agent.role || t('senior_agent')}</p>
                
                <div className="flex justify-center items-center gap-6 text-sm text-gray-500 mb-6">
                  <div className="flex flex-col items-center">
                    <span className="font-bold text-gray-900 text-lg">{agent.experience}</span>
                    <span>{t('experience')}</span>
                  </div>
                  <div className="h-8 w-px bg-gray-200"></div>
                  <div className="flex flex-col items-center">
                    <span className="font-bold text-gray-900 text-lg">{agent.listings.length}</span>
                    <span>{t('active_listings')}</span>
                  </div>
                </div>

                <Link 
                  to="/contact" 
                  className="inline-flex items-center text-gray-900 font-semibold hover:text-red-600 transition-colors"
                >
                  {t('contact_agent')} <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Become an Agent CTA */}
        <div className="bg-red-700 rounded-2xl p-8 md:p-16 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
             <img src="https://images.unsplash.com/photo-1560518883-ce09059ee971?ixlib=rb-4.0.3&auto=format&fit=crop&w=1500&q=80" className="w-full h-full object-cover" alt="Background" />
          </div>
          <div className="relative z-10 max-w-3xl mx-auto">
             <h2 className="text-3xl font-bold text-white mb-4 font-playfair">{t('become_agent')}</h2>
             <p className="text-red-100 mb-8 text-lg">
               {t('become_agent_desc')}
             </p>
             <button 
               onClick={() => setIsModalOpen(true)}
               className="bg-white text-red-700 px-8 py-3 rounded-full font-bold hover:bg-red-50 transition-colors inline-flex items-center gap-2"
             >
               <UserPlus className="w-5 h-5" /> {t('apply_now')}
             </button>
          </div>
        </div>
      </div>

      {/* Application Modal */}
      {isModalOpen && (
         <div className="fixed inset-0 z-[6000] flex items-center justify-center bg-black/60 backdrop-blur-md px-4 py-10">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-xl overflow-hidden animate-fade-in">
            {formStatus === 'submitted' ? (
              <div className="p-12 text-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-10 h-10 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Application Received!</h3>
                <p className="text-gray-500">We will review your application and get back to you shortly.</p>
              </div>
            ) : (
              <>
                <div className="bg-red-600 px-5 py-4 flex justify-between items-center text-white">
                  <h3 className="text-xl font-bold">{t('application_form')}</h3>
                  <button onClick={() => setIsModalOpen(false)} className="hover:text-red-200"><X className="w-6 h-6" /></button>
                </div>
                <form onSubmit={handleSubmit} className="p-5 space-y-3.5">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">{t('full_name')}</label>
                    <input 
                      required
                      type="text" 
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-red-500 outline-none text-gray-900 placeholder-gray-400 transition-colors"
                      placeholder="e.g. John Doe"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1">{t('email')}</label>
                      <input 
                        required
                        type="email" 
                        value={formData.email}
                        onChange={e => setFormData({...formData, email: e.target.value})}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-red-500 outline-none text-gray-900 placeholder-gray-400 transition-colors"
                        placeholder="john@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1">{t('phone')}</label>
                      <input 
                        required
                        type="tel" 
                        value={formData.phone}
                        onChange={e => setFormData({...formData, phone: e.target.value})}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-red-500 outline-none text-gray-900 placeholder-gray-400 transition-colors"
                        placeholder="+91 98765 43210"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1">Preferred Role</label>
                      <select 
                        value={formData.preferredRole}
                        onChange={e => setFormData({...formData, preferredRole: e.target.value as any})}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-red-500 outline-none text-gray-900"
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
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1">Territory</label>
                      <input 
                        type="text" 
                        value={formData.preferredTerritory}
                        onChange={e => setFormData({...formData, preferredTerritory: e.target.value})}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-red-500 outline-none text-gray-900 placeholder-gray-400"
                        placeholder="e.g. Wardha Road"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">{t('experience_years')}</label>
                    <input 
                      type="text" 
                      placeholder="e.g. 3 Years in Residential"
                      value={formData.experience}
                      onChange={e => setFormData({...formData, experience: e.target.value})}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-red-500 outline-none text-gray-900 placeholder-gray-400 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">{t('why_join_us')}</label>
                    <textarea 
                      rows={2}
                      value={formData.about}
                      onChange={e => setFormData({...formData, about: e.target.value})}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-red-500 outline-none text-gray-900 placeholder-gray-400 transition-colors"
                      placeholder="Tell us a bit about yourself..."
                    ></textarea>
                  </div>
                  <button type="submit" className="w-full bg-red-600 text-white font-bold py-3.5 rounded-lg hover:bg-red-700 transition-colors shadow-lg shadow-red-600/20">
                    {t('submit_application')}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Agents;