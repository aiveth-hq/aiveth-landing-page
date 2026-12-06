import { SITE } from "./seo";

export const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Aiveth Labs Private Limited",
  url: SITE.url,
  brand: { "@type": "Brand", name: "Aiveth", slogan: "Know who's acting — not just who signed in." },
};

export const softwareJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Aiveth",
  url: SITE.url,
  applicationCategory: "SecurityApplication",
  description: "Action-aware identity: sign-in and access control, and Action Trust (early access) for every risky action after sign-in.",
  operatingSystem: "Web",
  publisher: { "@type": "Organization", name: "Aiveth Labs Private Limited" },
  offers: { "@type": "Offer", price: "0", priceCurrency: "INR", description: "Free plan" },
};
