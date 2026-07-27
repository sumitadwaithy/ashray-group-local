import { useEffect } from "react";
import { SEO_INTEGRATIONS } from "../seoConfig";

export function useGoogleAnalytics() {
  useEffect(() => {
    const id = SEO_INTEGRATIONS.googleAnalyticsId.trim();
    if (!id) return;

    if (document.querySelector(`script[data-ga-id="${id}"]`)) return;

    const script1 = document.createElement("script");
    script1.async = true;
    script1.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
    script1.setAttribute("data-ga-id", id);
    document.head.appendChild(script1);

    const script2 = document.createElement("script");
    script2.textContent = `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', '${id}', { send_page_view: true });
    `;
    document.head.appendChild(script2);
  }, []);
}
