import React, { createContext, useContext, useEffect, useState } from "react";
import { storage } from "./services/storage";
import { fetchWebsiteSettings } from "./services/websiteCms";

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
  googleAnalyticsPropertyId: string;
  googleSearchConsoleProperty: string;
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
  googleAnalyticsPropertyId: '',
  googleSearchConsoleProperty: '',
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
    // Remove a credential saved by older frontend-only versions. A private key
    // must never remain in browser storage.
    const { googleApiCredentials: legacyCredentials, ...safeSeo } = stored?.seo || {};
    if (legacyCredentials) {
      storage.set("site_settings", { ...stored, seo: safeSeo });
    }
    return { ...defaultSeo, ...safeSeo };
  });

  useEffect(() => {
    let mounted = true;

    fetchWebsiteSettings().then((remote) => {
      if (!mounted || !remote) return;

      const nextBranding = {
        ...defaultBranding,
        ...remote.branding,
        primaryLogoLight: ASHRAY_LOGO,
        primaryLogoDark: ASHRAY_LOGO,
        favicon: ASHRAY_LOGO,
      };
      const nextContact = { ...defaultContact, ...remote.contact };
      const nextSeo = { ...defaultSeo, ...remote.seo };

      setBranding(nextBranding);
      setContact(nextContact);
      setSeo(nextSeo);
      storage.set("site_settings", {
        branding: nextBranding,
        contact: nextContact,
        seo: nextSeo,
      });
    });

    return () => {
      mounted = false;
    };
  }, []);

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

    const { googleApiCredentials: _legacyCredentials, ...safeSeo } = fullSettings.seo || {};
    storage.set("site_settings", {
      ...fullSettings,
      seo: { ...safeSeo, ...updated }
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
