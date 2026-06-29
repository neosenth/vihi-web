import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Cormorant_Garamond, Hanken_Grotesk } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-hanken",
  display: "swap",
});
import "./highlight.css";
import { ThemeProvider } from "@/components/providers";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ConditionalEffects } from "@/components/effects/conditional-effects";
import { DotBackground } from "@/components/effects/dot-background";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { Toaster } from "sonner";

const baseUrl = siteConfig.url;
const defaultOgImage = siteConfig.ogImageFallback ?? siteConfig.ogImage;

export const metadata: Metadata = {
  title: {
    default: siteConfig.siteTitle ?? siteConfig.fullName,
    template: `%s | ${siteConfig.company}`,
  },
  description: siteConfig.description,
  keywords: [...siteConfig.keywords],
  authors: [{ name: siteConfig.company }],
  creator: siteConfig.company,
  metadataBase: new URL(baseUrl),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: baseUrl,
    siteName: siteConfig.company,
    title: siteConfig.siteTitle ?? siteConfig.fullName,
    description: siteConfig.description,
    images: [
      {
        url: defaultOgImage,
        width: 1200,
        height: 630,
        alt: siteConfig.fullName,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.siteTitle ?? siteConfig.fullName,
    description: siteConfig.description,
    creator: siteConfig.twitter,
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F1EADC" },
    { media: "(prefers-color-scheme: dark)", color: "#141009" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        GeistSans.variable,
        GeistMono.variable,
        cormorant.variable,
        hanken.variable,
      )}
    >
      <body className="min-h-screen bg-background font-sans antialiased text-foreground selection:bg-primary/25">
        <ThemeProvider>
          {/* Conditional Effects - Heavy effects only on homepage */}
          <ConditionalEffects />
          
          <div className="relative flex min-h-screen flex-col">
            {/* Dot grid background - appears on all pages */}
            <DotBackground />
            
            <Navbar />
            <main className="flex-1 relative z-10">{children}</main>
            <Footer />
          </div>
          
          <Toaster
            position="top-center"
            toastOptions={{
              style: {
                background: "rgb(24, 24, 27)",
                color: "rgb(250, 250, 250)",
                border: "1px solid rgb(39, 39, 42)",
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}