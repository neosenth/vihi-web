import type { NavItem } from "@/types";

export const mainNavigation: NavItem[] = [
  { label: "How it works", href: "/#how-it-works" },
  { label: "For pros", href: "/#pros" },
  { label: "Cities", href: "/#cities" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const footerNavigation = {
  product: [
    { label: "How it works", href: "/#how-it-works" },
    { label: "Categories", href: "/#categories" },
    { label: "Why ViHi", href: "/#pricing" },
    { label: "FAQ", href: "/#faq" },
  ],
  company: [
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Refund & Cancellation", href: "/refund" },
    { label: "Delete Account", href: "/delete-account" },
  ],
  social: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/neosenth/posts/?feedView=all",
      external: true,
    },
  ],
};