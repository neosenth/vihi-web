/**
 * Site-wide configuration
 * Used for SEO, metadata, and branding
 *
 * ViHi — a payment-protected beauty & wellness services marketplace, by Neosenth.
 */

export const siteConfig = {
  name: "ViHi",
  /** Default site title for SEO and browser tab */
  siteTitle: "ViHi — Book Beauty & Wellness, Payment Protected",
  fullName: "ViHi — Payment-Protected Beauty & Wellness Marketplace",
  description:
    "ViHi is a payment-protected beauty & wellness marketplace. Book trusted beauty and wellness pros from their video portfolios. Your payment is held safely in escrow and released only when the service is done.",
  shortDescription:
    "Book beauty & wellness pros from video portfolios. Pay protected — funds released only when the job is done.",
  tagline: "Beauty & wellness, booked with confidence",

  // Company
  company: "Neosenth",
  legalName: "Neosenth India Private Limited",

  // URLs
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://vihi.now",
  appStoreUrl:
    process.env.NEXT_PUBLIC_APP_STORE_URL ||
    "https://apps.apple.com/in/app/vihi/id6769729269",
  playStoreUrl:
    process.env.NEXT_PUBLIC_PLAY_STORE_URL ||
    "https://play.google.com/store/apps/details?id=com.neosenth.vihi",
  /** OG image path; fallback to logo if /images/og/ not present */
  ogImage: "/images/og/og-image.png",
  ogImageFallback: "/neosenth-logo-200x200px.png",

  // Branding
  logo: "/images/app/vihi-brand-logo.png",
  logoAlt: "ViHi Logo",

  // Social
  twitter: "@vihi_app",
  twitterUrl: "https://x.com/vihi_app",
  linkedinUrl: "https://www.linkedin.com/company/neosenth",
  instagramUrl: "https://instagram.com/vihi_app",

  // Contact
  email: "hello@neosenth.com",
  supportEmail: "support@neosenth.com",

  // Launch
  founded: 2025,
  launchDate: "Available now",
  waitlistEnabled: false,

  // SEO Keywords
  keywords: [
    "beauty marketplace",
    "wellness marketplace",
    "book beauty services",
    "at-home beauty",
    "bridal makeup booking",
    "hair and makeup artist",
    "salon at home",
    "spa at home",
    "nail artist booking",
    "verified beauty professionals",
    "payment protected booking",
    "escrow beauty booking",
    "video portfolio beauty",
    "beauty pros near me",
    "Bengaluru beauty services",
  ],

  // Structured Data
  structuredData: {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: "ViHi",
    applicationCategory: "LifestyleApplication",
    operatingSystem: "iOS, Android",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
    },
    description:
      "Payment-protected beauty & wellness marketplace. Book trusted beauty and wellness pros from their video portfolios, with payment held in escrow until the service is complete.",
    creator: {
      "@type": "Organization",
      name: "Neosenth India Private Limited",
    },
    availableOnDevice: "Mobile",
  },
};

export type SiteConfig = typeof siteConfig;
