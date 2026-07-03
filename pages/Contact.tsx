
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useData } from '../contexts/DataContext';
import { Lead } from '../types';

const Contact: React.FC = () => {
  const { t } = useLanguage();
  const { addLead } = useData();
  
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    subject: 'Buying a Property',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');

    const newLead: Lead = {
      id: `lead_${Date.now()}`,
      name: `${formData.firstName} ${formData.lastName}`,
      email: formData.email,
      phone: formData.phone,
      interest: formData.subject,
      status: 'New Enquiry',
      source: 'Website Contact Page',
      date: new Date().toISOString().split('T')[0],
      notes: formData.message
    };

    // Simulate API delay
    setTimeout(() => {
      addLead(newLead);
      setFormStatus('success');
      setFormData({ firstName: '', lastName: '', email: '', phone: '', subject: 'Buying a Property', message: '' });
      
      // Reset status after 3 seconds
      setTimeout(() => setFormStatus('idle'), 5000);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white rounded-2xl shadow-xl overflow-hidden">
          
          {/* Contact Info - Red Background */}
          <div className="bg-red-600 p-12 text-white flex flex-col justify-between">
            <div>
              <h2 className="text-3xl font-bold font-playfair mb-6">{t('get_in_touch')}</h2>
              <p className="text-red-100 mb-12">
                {t('contact_desc')}
              </p>

              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="bg-red-500 p-3 rounded-lg">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{t('phone')}</h3>
                    <p className="text-red-100">+1 (555) 123-4567</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-red-500 p-3 rounded-lg">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{t('email')}</h3>
                    <p className="text-red-100">hello@ashraygroup.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-red-500 p-3 rounded-lg">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{t('office')}</h3>
                    <p className="text-red-100">123 Innovation Drive,<br />Tech Valley, CA 94043</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-red-500">
               <p className="text-sm text-red-200">
                 {t('operating_hours')}
               </p>
            </div>
          </div>

          {/* Form */}
          <div className="p-12 relative">
            {formStatus === 'success' ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-white z-10 p-12 text-center animate-fade-in">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle className="w-10 h-10 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Message Sent!</h3>
                <p className="text-gray-500">Thank you for contacting us. Our team will reach out to you within 24 hours.</p>
                <button onClick={() => setFormStatus('idle')} className="mt-8 text-red-600 font-bold hover:underline">Send another message</button>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-bold text-gray-900 mb-6 font-playfair">{t('send_message')}</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">{t('first_name')}</label>
                      <input 
                        required 
                        type="text" 
                        value={formData.firstName}
                        onChange={e => setFormData({...formData, firstName: e.target.value})}
                        className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:border-red-500" 
                        placeholder="John" 
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">{t('last_name')}</label>
                      <input 
                        required
                        type="text" 
                        value={formData.lastName}
                        onChange={e => setFormData({...formData, lastName: e.target.value})}
                        className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:border-red-500" 
                        placeholder="Doe" 
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">{t('email_address')}</label>
                      <input 
                        required
                        type="email" 
                        value={formData.email}
                        onChange={e => setFormData({...formData, email: e.target.value})}
                        className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:border-red-500" 
                        placeholder="john@example.com" 
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">{t('phone_number')}</label>
                      <input 
                        required
                        type="tel" 
                        value={formData.phone}
                        onChange={e => setFormData({...formData, phone: e.target.value})}
                        className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:border-red-500" 
                        placeholder="+91 98765 43210" 
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{t('subject')}</label>
                    <select 
                      value={formData.subject}
                      onChange={e => setFormData({...formData, subject: e.target.value})}
                      className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:border-red-500 text-gray-600"
                    >
                      <option>{t('buying_property')}</option>
                      <option>{t('selling_property')}</option>
                      <option>{t('renting')}</option>
                      <option>{t('general_inquiry')}</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{t('message')}</label>
                    <textarea 
                      required
                      rows={4} 
                      value={formData.message}
                      onChange={e => setFormData({...formData, message: e.target.value})}
                      className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:border-red-500" 
                      placeholder={t('help_placeholder')}
                    ></textarea>
                  </div>

                  <button 
                    type="submit" 
                    disabled={formStatus === 'submitting'}
                    className="w-full bg-red-600 text-white font-bold py-4 rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
                  >
                    {formStatus === 'submitting' ? 'Sending...' : <><Send className="w-4 h-4" /> {t('btn_send_message')}</>}
                  </button>
                </form>
              </>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;