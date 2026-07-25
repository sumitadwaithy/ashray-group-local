import React, { createContext, useContext, useEffect, useState } from "react";
import { storage } from "./services/storage";

const ASHRAY_LOGO = '/logo.png';

/* =========================
   TYPES
========================= */

export interface ContactData {
  companyName: string;
  address: string;
  phone: string;
  whatsapp: string;
  email: string;
  facebook: string;
  instagram: string;
  linkedin: string;
  twitter: string;
}

export interface BrandingData {
  siteTitle: string;
  footerDescription: string;
  primaryLogoLight: string | null;
  primaryLogoDark: string | null;
  favicon: string | null;
}

export interface SeoSettings {
  googleAnalyticsId: string;
  googleSearchConsoleProperty: string;
  googleApiCredentials: string;
}

/* =========================
   DEFAULTS
========================= */

const defaultBranding: BrandingData = {
  siteTitle: "Ashray Group",
  footerDescription: "",
  primaryLogoLight: ASHRAY_LOGO,
  primaryLogoDark: ASHRAY_LOGO,
  favicon: ASHRAY_LOGO
};

const defaultContact: ContactData = {
  companyName: '',
  address: '',
  phone: '',
  whatsapp: '',
  email: '',
  facebook: '',
  instagram: '',
  linkedin: '',
  twitter: '',
};

/* =========================
   CONTEXT TYPE
========================= */

interface BrandingContextType {
  branding: BrandingData;
  contact: ContactData;
  seo: SeoSettings;
  updateBranding: (data: Partial<BrandingData>) => void;
  updateContact: (data: Partial<ContactData>) => void;
  updateSeoSettings: (data: Partial<SeoSettings>) => void;
}

/* =========================
   CONTEXT
========================= */

const defaultSeo: SeoSettings = {
  googleAnalyticsId: '',
  googleSearchConsoleProperty: '',
  googleApiCredentials: '',
};

const BrandingContext = createContext<BrandingContextType>({
  branding: defaultBranding,
  contact: defaultContact,
  seo: defaultSeo,
  updateBranding: () => {},
  updateContact: () => {},
  updateSeoSettings: () => {},
});

/* =========================
   PROVIDER
========================= */

export const BrandingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {

  const [branding, setBranding] = useState<BrandingData>(() => {
    const stored = storage.get<any>("site_settings");
    return {
      ...defaultBranding,
      ...stored?.branding,
      primaryLogoLight: ASHRAY_LOGO,
      primaryLogoDark: ASHRAY_LOGO,
      favicon: ASHRAY_LOGO,
    };
  });

  const [contact, setContact] = useState<ContactData>(() => {
    const stored = storage.get<any>("site_settings");
    return stored?.contact || defaultContact;
  });

  const [seo, setSeo] = useState<SeoSettings>(() => {
    const stored = storage.get<any>("site_settings");
    return stored?.seo || defaultSeo;
  });

  /* =========================
     SIDE EFFECTS
  ========================= */

  useEffect(() => {
    document.title = branding.siteTitle;

    const link = document.querySelector("link[rel~='icon']") as HTMLLinkElement;
    if (!link) return;

    link.href = ASHRAY_LOGO;
  }, [branding]);

  /* =========================
     UPDATE METHODS
  ========================= */

  const updateBranding = (data: Partial<BrandingData>) => {
    const updated = {
      ...branding,
      ...data,
      primaryLogoLight: ASHRAY_LOGO,
      primaryLogoDark: ASHRAY_LOGO,
      favicon: ASHRAY_LOGO,
    };
    setBranding(updated);

    const fullSettings = storage.get<any>("site_settings") || {};

    storage.set("site_settings", {
      ...fullSettings,
      branding: updated
    });
  };

  const updateContact = (data: Partial<ContactData>) => {
    const updated = { ...contact, ...data };
    setContact(updated);

    const fullSettings = storage.get<any>("site_settings") || {};

    storage.set("site_settings", {
      ...fullSettings,
      contact: updated
    });
  };

  const updateSeoSettings = (data: Partial<SeoSettings>) => {
    const updated = { ...seo, ...data };
    setSeo(updated);

    const fullSettings = storage.get<any>("site_settings") || {};

    storage.set("site_settings", {
      ...fullSettings,
      seo: updated
    });
  };

  /* =========================
     PROVIDER VALUE
  ========================= */

  return (
    <BrandingContext.Provider
      value={{
        branding,
        contact,
        seo,
        updateBranding,
        updateContact,
        updateSeoSettings
      }}
    >
      {children}
    </BrandingContext.Provider>
  );
};

/* =========================
   HOOK
========================= */

export const useBranding = () => useContext(BrandingContext);
