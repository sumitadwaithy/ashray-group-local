import React, { memo } from "react";
import {
  Mail,
  Phone,
  MapPin,
  MessageSquare,
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  Globe,
  Building2
} from "lucide-react";

interface ContactSectionProps {
  data: {
    companyName: string;
    address: string;
    phone: string;
    whatsapp: string;
    email: string;
    facebook: string;
    instagram: string;
    linkedin: string;
    twitter: string;
  };
  onChange: (data: any) => void;
}

/* =========================
   STABLE MEMOIZED INPUT
========================= */

const ModernInput = memo(
  ({
    icon: Icon,
    label,
    value,
    field,
    placeholder,
    type = "text",
    onChange
  }: any) => (
    <div className="space-y-3">
      <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.15em] ml-1">
        {label}
      </label>

      <div className="relative group">
        <div className="absolute left-5 top-1/2 -translate-y-1/2 p-2 bg-white rounded-lg shadow-sm border border-slate-100 group-focus-within:border-blue-200 transition-all">
          <Icon className="w-4 h-4 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
        </div>

        <input
          type={type}
          value={value}
          onChange={(e) => onChange({ [field]: e.target.value })}
          placeholder={placeholder}
          className="w-full pl-16 pr-6 py-3 rounded-2xl bg-slate-50 border border-slate-200 font-bold text-slate-900 focus:ring-4 focus:ring-blue-50/50 focus:border-blue-500 outline-none transition-all"
        />
      </div>
    </div>
  )
);

ModernInput.displayName = "ModernInput";

/* =========================
   MAIN COMPONENT
========================= */

const ContactSection: React.FC<ContactSectionProps> = ({ data, onChange }) => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-10">
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        <ModernInput
          icon={Building2}
          label="Entity Name"
          value={data.companyName}
          field="companyName"
          placeholder="Legal Agency Name"
          onChange={onChange}
        />

        <ModernInput
          icon={Mail}
          label="Contact Endpoint"
          value={data.email}
          field="email"
          placeholder="official@agency.com"
          type="email"
          onChange={onChange}
        />

        {/* ADDRESS */}
        <div className="md:col-span-2 space-y-3">
          <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.15em] ml-1">
            Headquarters Location
          </label>

          <div className="relative group">
            <div className="absolute left-5 top-6 p-2 bg-white rounded-lg shadow-sm border border-slate-100">
              <MapPin className="w-4 h-4 text-slate-400" />
            </div>

            <textarea
              value={data.address}
              onChange={(e) => onChange({ address: e.target.value })}
              rows={3}
              className="w-full pl-16 pr-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 font-bold text-slate-900 focus:ring-4 focus:ring-blue-50/50 focus:border-blue-500 outline-none transition-all resize-none"
              placeholder="Primary Office Address..."
            />
          </div>
        </div>

        <ModernInput
          icon={Phone}
          label="Direct Line"
          value={data.phone}
          field="phone"
          placeholder="+91 0000000000"
          onChange={onChange}
        />

        <ModernInput
          icon={MessageSquare}
          label="Instant Connect"
          value={data.whatsapp}
          field="whatsapp"
          placeholder="+91 0000000000"
          onChange={onChange}
        />
      </div>

      {/* SOCIAL SECTION */}
      <div className="pt-6 border-t border-slate-100">
        <div className="flex items-center space-x-2 mb-5">
          <Globe className="w-4 h-4 text-blue-500" />
          <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest">
            Global Social Ecosystem
          </h4>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

          <SocialInput icon={Facebook} value={data.facebook} field="facebook" placeholder="Facebook Profile URL" onChange={onChange} />
          <SocialInput icon={Instagram} value={data.instagram} field="instagram" placeholder="Instagram Profile URL" onChange={onChange} />
          <SocialInput icon={Linkedin} value={data.linkedin} field="linkedin" placeholder="LinkedIn Company Page" onChange={onChange} />
          <SocialInput icon={Twitter} value={data.twitter} field="twitter" placeholder="X (Twitter) Profile URL" onChange={onChange} />

        </div>
      </div>
    </div>
  );
};

/* =========================
   SOCIAL INPUT (STABLE)
========================= */

const SocialInput = memo(({ icon: Icon, value, field, placeholder, onChange }: any) => (
  <div className="flex items-center space-x-4">
    <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center border border-slate-200">
      <Icon className="w-5 h-5 text-slate-400" />
    </div>
    <input
      value={value}
      onChange={(e) => onChange({ [field]: e.target.value })}
      className="flex-1 bg-transparent border-0 border-b-2 border-slate-100 focus:border-blue-500 focus:ring-0 font-bold text-sm text-slate-900 py-2 outline-none"
      placeholder={placeholder}
    />
  </div>
));

SocialInput.displayName = "SocialInput";

export default ContactSection;