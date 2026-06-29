import Link from "next/link";
import Image from "next/image";
import { SiInstagram, SiLinkedin, SiX } from "react-icons/si";
import { Container } from "@/components/shared";
import { footerNavigation } from "@/data/navigation";
import { Jost } from "next/font/google";
import { cn } from "@/lib/utils";

const jost = Jost({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const contactInfo = {
  addressLine1: "Cinnabar Hills, EGL, Bengaluru",
  addressLine2: "India PIN 560071",
  phone: "+91 9214568121",
  email: "hello@neosenth.com",
};

const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/neosenth",
    icon: SiLinkedin,
    external: true,
  },
  {
    label: "X",
    href: "https://x.com/vihi_app",
    icon: SiX,
    external: true,
  },
  {
    label: "Instagram",
    href: "https://instagram.com/vihi_app",
    icon: SiInstagram,
    external: true,
  },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t bg-background">
      <Container>
        <div className="py-12 md:py-16">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {/* Brand Column */}
            <div className="col-span-1 sm:col-span-2 lg:col-span-2">
              <Link href="/" className="flex items-center gap-3 mb-4">
                <div className="relative w-10 h-10">
                  <Image
                    src="/images/app/vihi-brand-logo.png"
                    alt="ViHi Logo"
                    fill
                    className="object-contain"
                  />
                </div>
                <div className="flex flex-col">
                  <span className={cn(jost.className, "text-lg font-bold tracking-tight text-foreground")}>
                    ViHi
                  </span>
                  <span className="text-xs font-medium text-muted-foreground tracking-wide">
                    by Neosenth
                  </span>
                </div>
              </Link>
              <p className="text-sm text-muted-foreground max-w-xs mb-6">
                ViHi is a product of Neosenth. A payment-protected beauty &amp; wellness
                marketplace — book trusted pros from their video portfolios.
              </p>
              
              {/* Contact Information */}
              <div className="mb-6">
                <ul className="space-y-2">
                  <li>
                    <address className="text-sm text-muted-foreground not-italic">
                      {contactInfo.addressLine1}
                      <br />
                      {contactInfo.addressLine2}
                    </address>
                  </li>
                  <li>
                    <a 
                      href={`mailto:${contactInfo.email}`}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {contactInfo.email}
                    </a>
                  </li>
                </ul>
              </div>
              
              {/* Social Media Links */}
              <div className="flex items-center gap-4">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-foreground transition-colors"
                      aria-label={social.label}
                    >
                      <Icon className="h-5 w-5" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Product Links */}
            <div>
              <h3 className="font-semibold text-sm mb-4">Product</h3>
              <ul className="space-y-3">
                {footerNavigation.product.map((item) => (
                  <li key={item.href}>
                    <a 
                      href={item.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company Links */}
            <div>
              <h3 className="font-semibold text-sm mb-4">Company</h3>
              <ul className="space-y-3">
                {footerNavigation.company.map((item) => (
                  <li key={item.href}>
                    <Link 
                      href={item.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal Column - Rightmost */}
            <div className="col-span-1 sm:col-span-1 lg:col-span-1">
              <h3 className="font-semibold text-sm mb-4">Legal</h3>
              <ul className="space-y-3">
                {footerNavigation.legal.map((item) => (
                  <li key={item.href}>
                    <Link 
                      href={item.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-12 pt-8 border-t border-border">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-sm text-muted-foreground text-center sm:text-left">
                © {currentYear} Neosenth. All rights reserved.
              </p>
              
              <div className="flex items-center gap-4 flex-wrap justify-center sm:justify-end">
                <Link 
                  href="/#download-app"
                  className="text-sm text-primary hover:text-primary/80 transition-colors font-medium"
                >
                  Download App →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
