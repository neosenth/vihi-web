"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Briefcase,
  BriefcaseBusiness,
  Check,
  CircleDollarSign,
  Plus,
  MessageCircle,
  Play,
  ShieldCheck,
  Sparkles,
  Star,
  UserRound,
  Video,
  WalletCards,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";

const features = [
  {
    icon: Video,
    title: "Video portfolios",
    text: "See real work, not just a feed. Browse each pro's video portfolio before you ever book.",
    label: "See the work first",
    img: "/images/lume/reel-glam.png",
  },
  {
    icon: ShieldCheck,
    title: "Escrow payment protection",
    text: "Your payment is held safely and released only when your service is done — never paid blind.",
    label: "Pay protected",
    img: "/images/lume/step-book.png",
  },
  {
    icon: BadgeCheck,
    title: "Verified beauty pros",
    text: "Identity-checked stylists, artists, and therapists with ratings and real reviews.",
    label: "Trusted pros",
    img: "/images/lume/pro-portrait.png",
  },
  {
    icon: WalletCards,
    title: "Fixed-price packages",
    text: "Browse each pro's standardized packages and see the price up front. Pick a package and a time slot — no haggling, no back-and-forth.",
    label: "Prices up front",
    img: "/images/lume/reel-nails.png",
  },
];

const problemItems = [
  ["Booking blind on DMs", "Instagram and WhatsApp bookings leave you guessing on price, quality, and whether they'll show up.", MessageCircle],
  ["Unclear pricing", "You often don't know what you'll pay until you've messaged several artists back and forth.", CircleDollarSign],
  ["Hard to judge quality", "A polished feed isn't proof. It's tough to tell real, recent work from reposts.", Sparkles],
  ["No recourse if it goes wrong", "Pay by cash or UPI up front and there's little protection if the service isn't delivered.", ShieldCheck],
] as const;

const trustItems = [
  ["Verified pros", "Identity and profile checks create a safer starting point for every booking.", ShieldCheck],
  ["Video portfolios", "See a pro's recent work on video before you book — not just a curated grid.", Play],
  ["Ratings and reviews", "Assess quality, hygiene, and reliability with confidence before you commit.", Star],
  ["Escrow protection", "Payment is held safely and released only when the service is complete.", WalletCards],
] as const;

const categories = [
  "Bridal Makeup",
  "Hair & Styling",
  "Nails",
  "Spa at Home",
  "Skincare & Facials",
  "Mehndi",
  "Lashes & Brows",
  "Waxing",
  "Grooming",
  "Party Makeup",
  "Hair Spa",
  "Wellness & Massage",
];

const faqs = [
  [
    "What makes ViHi different from booking on Instagram or WhatsApp?",
    "On ViHi you book from a pro's video portfolio, every package is fixed-price with the cost shown up front, and your payment is held in escrow and released only when the service is done — so you're never paying blind.",
  ],
  [
    "How does payment protection work?",
    "When you book, your payment is held safely by ViHi. It's released to the professional only after your service is completed, confirmed with a simple completion handshake. If something goes wrong, you're protected.",
  ],
  [
    "What kinds of services can I book?",
    "Beauty and wellness — bridal and party makeup, hair and styling, nails, skincare and facials, mehndi, lashes and brows, waxing, grooming, spa and massage, and more, at a salon or at home.",
  ],
  [
    "Is ViHi available now?",
    "Yes. ViHi is available on the App Store and Google Play. Download the app to browse verified beauty pros, pick a fixed-price package and time slot, and book with payment protection.",
  ],
];

const storeLinks = [
  ["App Store", siteConfig.appStoreUrl],
  ["Google Play", siteConfig.playStoreUrl],
] as const;

function externalLinkProps(href: string) {
  return href.startsWith("http")
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};
}

function GooglePlayMark() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className="h-10 w-10 shrink-0 sm:h-12 sm:w-12">
      <defs>
        <linearGradient id="play-a" x1="8" x2="38" y1="5" y2="32" gradientUnits="userSpaceOnUse">
          <stop stopColor="#55F6D4" />
          <stop offset="1" stopColor="#28C3D9" />
        </linearGradient>
        <linearGradient id="play-b" x1="18" x2="48" y1="8" y2="30" gradientUnits="userSpaceOnUse">
          <stop stopColor="#C5F7A4" />
          <stop offset="1" stopColor="#FFD16E" />
        </linearGradient>
        <linearGradient id="play-c" x1="18" x2="48" y1="56" y2="34" gradientUnits="userSpaceOnUse">
          <stop stopColor="#EF42A0" />
          <stop offset="1" stopColor="#FF7B4D" />
        </linearGradient>
      </defs>
      <path d="M11 7.5c-1.2.7-2 2.2-2 4.2v40.6c0 2 .8 3.5 2 4.2l25-24.5L11 7.5Z" fill="url(#play-a)" />
      <path d="m36 32 9.5-9.3L13.3 6.4c-.9-.4-1.7-.4-2.3.1L36 32Z" fill="url(#play-b)" />
      <path d="M36 32 11 56.5c.6.5 1.4.5 2.3.1l32.2-16.3L36 32Z" fill="url(#play-c)" />
      <path d="m45.5 22.7-9.5 9.3 9.5 8.3 8.2-4.1c3.1-1.6 3.1-5.1 0-6.7l-8.2-4.8Z" fill="#FFD069" />
    </svg>
  );
}

function AppleMark() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className="h-10 w-10 shrink-0 sm:h-12 sm:w-12">
      <path
        fill="currentColor"
        d="M44.8 34.3c-.1-6.1 5-9 5.2-9.1-2.9-4.2-7.3-4.8-8.8-4.9-3.7-.4-7.2 2.2-9.1 2.2s-4.8-2.1-7.9-2c-4.1.1-7.9 2.4-10 6.1-4.3 7.4-1.1 18.3 3.1 24.3 2 3 4.5 6.3 7.7 6.2 3.1-.1 4.2-2 7.9-2s4.8 2 7.9 1.9c3.3-.1 5.3-3 7.3-6 2.4-3.4 3.3-6.7 3.3-6.9-.1-.1-6.5-2.5-6.6-9.8ZM38.8 16.4c1.7-2 2.8-4.8 2.5-7.6-2.4.1-5.3 1.6-7 3.6-1.6 1.8-2.9 4.7-2.5 7.4 2.7.2 5.4-1.4 7-3.4Z"
      />
    </svg>
  );
}

function StoreBadge({
  label,
  href,
  staticBadge = false,
  heroTuning = false,
}: {
  label: "App Store" | "Google Play";
  href: string;
  staticBadge?: boolean;
  heroTuning?: boolean;
}) {
  const isApple = label === "App Store";
  const tuneGooglePlay = heroTuning && !isApple;

  if (staticBadge) {
    return (
      <a
        href={href}
        {...externalLinkProps(href)}
        aria-label={isApple ? "Download ViHi on the App Store" : "Get ViHi on Google Play"}
        className={cn(
          "flex min-h-[74px] w-full max-w-[320px] items-center gap-4 rounded-[18px] bg-black px-6 py-4 text-white shadow-[0_18px_38px_rgba(0,0,0,0.24)] ring-1 ring-white/10 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#C18A45]/50 sm:w-auto sm:min-w-[268px] sm:max-w-none",
          tuneGooglePlay && "gap-3 px-5 pr-7 sm:min-w-[292px] sm:gap-4 sm:px-6 sm:pr-8"
        )}
      >
        {isApple ? <AppleMark /> : <GooglePlayMark />}
        <span className="grid min-w-0 text-left leading-none">
          <span className="whitespace-nowrap text-[14px] font-medium uppercase tracking-[0.08em] text-white/90">
            {isApple ? "Download on the" : "Get it on"}
          </span>
          <span className={cn("mt-1 whitespace-nowrap text-[28px] font-semibold tracking-normal sm:text-[31px]", tuneGooglePlay && "text-[26px] sm:text-[31px]")}>
            {isApple ? "App Store" : "Google Play"}
          </span>
        </span>
      </a>
    );
  }

  return (
    <a
      href={href}
      {...externalLinkProps(href)}
      aria-label={isApple ? "Download ViHi on the App Store" : "Get ViHi on Google Play"}
      className="group relative block min-h-[74px] w-full max-w-[320px] overflow-hidden rounded-[18px] [perspective:800px] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#C18A45]/50 sm:w-auto sm:min-w-[268px] sm:max-w-none"
    >
      <span
        className={cn(
          "absolute inset-0 flex items-center gap-4 rounded-[18px] bg-black px-6 py-4 text-white shadow-[0_18px_38px_rgba(0,0,0,0.24)] ring-1 ring-white/10 transition-transform duration-500 ease-out [backface-visibility:hidden] [transform-origin:top] group-hover:-translate-y-full group-hover:rotate-x-90 group-hover:shadow-[0_24px_46px_rgba(0,0,0,0.3)] motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 motion-reduce:group-hover:rotate-x-0",
          tuneGooglePlay && "gap-3 px-5 pr-7 sm:gap-4 sm:px-6 sm:pr-8"
        )}
      >
        {isApple ? <AppleMark /> : <GooglePlayMark />}
        <span className="grid min-w-0 text-left leading-none">
          <span className="whitespace-nowrap text-[14px] font-medium uppercase tracking-[0.08em] text-white/90">
            {isApple ? "Download on the" : "Get it on"}
          </span>
          <span className={cn("mt-1 whitespace-nowrap text-[28px] font-semibold tracking-normal sm:text-[31px]", tuneGooglePlay && "text-[26px] sm:text-[31px]")}>
            {isApple ? "App Store" : "Google Play"}
          </span>
        </span>
      </span>
      <span className="absolute inset-0 grid translate-y-full rotate-x-90 place-items-center rounded-[18px] bg-[#C18A45] px-6 py-4 text-3xl font-black text-white shadow-[0_24px_46px_rgba(193,138,69,0.40)] ring-1 ring-[#E6C9A6]/45 transition-transform duration-500 ease-out [backface-visibility:hidden] [transform-origin:bottom] group-hover:translate-y-0 group-hover:rotate-x-0 motion-reduce:transition-none motion-reduce:group-hover:translate-y-full motion-reduce:group-hover:rotate-x-90">
        Download
      </span>
    </a>
  );
}

function StoreButtons({
  className,
  staticBadges = false,
  heroTuning = false,
}: {
  className?: string;
  invert?: boolean;
  staticBadges?: boolean;
  heroTuning?: boolean;
}) {
  return (
    <div className={cn("flex flex-col gap-4 sm:flex-row sm:flex-wrap", className)}>
      {storeLinks.map(([label, href]) => (
        <StoreBadge key={label} label={label} href={href} staticBadge={staticBadges} heroTuning={heroTuning} />
      ))}
    </div>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-[#D9B68C]/25 bg-[#FCFAF4]/75 px-4 py-2 text-xs font-bold text-[#B5803C] shadow-sm backdrop-blur-xl dark:bg-[#E6C9A6]/[0.05] dark:text-[#E6C9A6]">
      <span className="h-2 w-2 rounded-full bg-[#C18A45] shadow-[0_0_0_6px_rgba(193,138,69,0.16)]" />
      {children}
    </span>
  );
}

function SectionHead({
  eyebrow,
  title,
  text,
  center = false,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  center?: boolean;
}) {
  return (
    <div className={cn("mb-10 max-w-3xl", center && "mx-auto text-center")}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight text-[#2A2017] sm:text-[2.7rem] lg:text-[3.25rem] dark:text-[#F6EFE2]">
        {title}
      </h2>
      {text ? (
        <p className={cn("mt-4 text-base leading-8 text-[#8A7A62] sm:text-lg dark:text-[#A89B82]", center && "mx-auto max-w-2xl")}>
          {text}
        </p>
      ) : null}
    </div>
  );
}

function GlassCard({
  children,
  className,
  disableHoverScale = false,
  ...props
}: React.ComponentProps<"div"> & { disableHoverScale?: boolean }) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-lg border border-black/10 bg-[#FCFAF4]/80 p-6 shadow-[0_18px_44px_rgba(58,35,21,0.10)] backdrop-blur-xl dark:border-[#E6C9A6]/12 dark:bg-[#E6C9A6]/[0.05] dark:shadow-[0_22px_70px_rgba(0,0,0,0.34)]",
        "transition-transform duration-300 ease-out motion-reduce:transition-none",
        !disableHoverScale && "hover:scale-[0.97] motion-reduce:hover:scale-100",
        "before:pointer-events-none before:absolute before:inset-0 before:bg-gradient-to-b before:from-[#FCFAF4]/30 before:to-transparent before:content-[''] dark:before:from-[#E6C9A6]/[0.05]",
        className,
      )}
      {...props}
    >
      <div className="relative z-10">{children}</div>
    </div>
  );
}

function IconBox({ Icon }: { Icon: React.ComponentType<{ className?: string }> }) {
  return (
    <div className="mb-5 grid h-12 w-12 place-items-center rounded-lg bg-[#C18A45]/12 text-[#C18A45] dark:text-[#E6C9A6]">
      <Icon className="h-6 w-6" />
    </div>
  );
}

function HeroPhone() {
  const packages = [
    ["Bridal Makeup + Hair", "HD finish - 3 hrs", "2,499"],
    ["Party Glam Makeup", "Includes lashes - 90 min", "1,499"],
    ["Classic Facial + Cleanup", "Glow facial - 60 min", "999"],
  ];

  return (
    <div className="relative z-10 w-[min(270px,68vw)] rounded-[30px] bg-[#2A2017] p-2.5 shadow-[0_42px_100px_rgba(0,0,0,0.42)] sm:w-[min(330px,80vw)] sm:rounded-[34px] sm:p-3 lg:w-[min(350px,82vw)]">
      <div className="relative min-h-[440px] overflow-hidden rounded-[24px] bg-gradient-to-b from-[#211512] via-[#2b1d18] to-[#34231d] text-white sm:min-h-[540px] sm:rounded-[28px] lg:min-h-[590px]">
        <div className="flex items-center justify-between px-4 pt-7 sm:px-5 sm:pt-10">
          <div className="flex items-center gap-2 text-base font-black">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#C18A45]">V</span>
            ViHi
          </div>
          <div className="flex">
            <span className="h-6 w-6 rounded-full border-2 border-white bg-[#ECD8B9] sm:h-7 sm:w-7" />
            <span className="-ml-2 h-6 w-6 rounded-full border-2 border-white bg-[#D9B68C] sm:h-7 sm:w-7" />
            <span className="-ml-2 h-6 w-6 rounded-full border-2 border-white bg-[#E6C9A6] sm:h-7 sm:w-7" />
          </div>
        </div>

        <div className="relative mx-3 mt-3 min-h-[200px] overflow-hidden rounded-[20px] bg-gradient-to-b from-[#D9B68C] to-[#E6C9A6] shadow-2xl sm:mx-4 sm:mt-4 sm:min-h-[270px] sm:rounded-[24px]">
          <div className="absolute left-3 top-3 z-10 inline-flex items-center gap-2 rounded-full bg-black/45 px-2.5 py-1.5 text-[11px] font-black backdrop-blur sm:left-4 sm:top-4 sm:px-3 sm:py-2 sm:text-xs">
            <span className="h-2 w-2 rounded-full bg-red-500 shadow-[0_0_0_6px_rgba(239,68,68,0.18)]" />
            REC 00:12
          </div>
          <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_75%_15%,rgba(255,255,255,0.36),transparent_24%),linear-gradient(135deg,rgba(255,255,255,0.20),transparent_58%)]">
            <Image
              src="/images/lume/reel-bridal.png"
              alt="ViHi beauty pro portfolio preview"
              width={230}
              height={360}
              className="h-[150px] w-[112px] rounded-[16px] object-cover shadow-2xl sm:h-[230px] sm:w-[170px] sm:rounded-[22px]"
              priority
            />
          </div>
          <div className="absolute inset-x-3 bottom-3 rounded-lg bg-white/90 px-2.5 py-1.5 text-[11px] font-bold text-[#2A2017] shadow-lg sm:inset-x-4 sm:bottom-4 sm:px-3 sm:py-2 sm:text-sm">
            Aisha Glam Studio · 4.9 ★ · 2 km away
          </div>
        </div>

        <div className="grid gap-2 p-3 sm:gap-3 sm:p-4">
          {packages.map(([name, meta, price]) => (
            <div
              key={name}
              className="flex items-center justify-between gap-3 rounded-lg border border-[#E6C9A6]/12 bg-white/10 p-2.5 backdrop-blur sm:p-3"
            >
              <div className="flex items-center gap-2.5 sm:gap-3">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#D9B68C]/20 text-[#ECD8B9] sm:h-10 sm:w-10">
                  <Sparkles className="h-4 w-4 sm:h-5 sm:w-5" />
                </span>
                <span>
                  <strong className="block text-[13px] sm:text-sm">{name}</strong>
                  <small className="block text-[10px] text-white/62 sm:text-xs">{meta} · Pick a slot</small>
                </span>
              </div>
              <b className="text-[13px] text-[#E6C9A6] sm:text-base">₹{price}</b>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative max-w-full overflow-hidden pb-16 pt-20 sm:pb-20 sm:pt-32 lg:pt-36">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_18%_0%,rgba(193,138,69,0.20),transparent_30rem),radial-gradient(circle_at_86%_8%,rgba(230,201,166,0.14),transparent_26rem)]" />
      <div className="mx-auto grid min-w-0 max-w-7xl items-center gap-8 px-4 sm:gap-12 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:px-8">
        <div className="min-w-0">
          <Eyebrow>Payment-protected beauty &amp; wellness</Eyebrow>
          <h1 className="mt-5 max-w-3xl font-display text-[2.65rem] font-semibold leading-[1.05] tracking-tight text-[#2A2017] sm:text-6xl lg:text-7xl dark:text-[#F6EFE2]">
            Book trusted beauty. <span className="block text-[#C18A45] sm:inline">Pay protected.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#8A7A62] sm:text-xl dark:text-[#A89B82]">
            Browse verified beauty &amp; wellness pros by their video portfolios, pick a fixed-price
            package and time slot, and book with confidence. Your payment is held safely and released
            only when the service is done.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <StoreButtons className="items-start" heroTuning />
            <Button
              size="lg"
              variant="outline"
              asChild
              className="h-13 rounded-lg border-black/10 bg-[#FCFAF4]/75 px-6 text-base font-black backdrop-blur hover:text-[#B5803C] dark:border-[#E6C9A6]/12 dark:bg-[#E6C9A6]/[0.05] dark:hover:text-[#E6C9A6]"
            >
              <a href="#pros">
                <BriefcaseBusiness className="h-5 w-5" />
                Join as Pro
              </a>
            </Button>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {["Verified pros", "Video portfolios", "Escrow protection", "Pay on completion"].map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-[#FCFAF4]/75 px-3 py-2 text-sm font-bold text-[#8A7A62] backdrop-blur dark:border-[#E6C9A6]/12 dark:bg-[#E6C9A6]/[0.05] dark:text-[#A89B82]"
              >
                <Check className="h-4 w-4 text-[#C18A45]" />
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="relative order-first grid min-h-[440px] min-w-0 max-w-full place-items-center overflow-hidden sm:min-h-[600px] lg:order-none lg:min-h-[640px]">
          <style jsx>{`
            @keyframes hero-card-bounce {
              0%,
              100% {
                transform: translateY(0) rotate(var(--card-rotate, 0deg));
              }
              50% {
                transform: translateY(-12px) rotate(var(--card-rotate, 0deg));
              }
            }
          `}</style>
          <div className="absolute z-0 h-[560px] w-[560px] max-w-full rounded-[38%_62%_56%_44%/44%_34%_66%_56%] bg-gradient-to-br from-[#C18A45]/22 to-[#E6C9A6]/16" />
          {["Bridal Makeup", "Hair & Styling", "Nails", "Spa at Home"].map((item, index) => (
            <span
              key={item}
              className={cn(
                "absolute z-30 hidden rounded-full border border-black/10 bg-white/90 px-4 py-2 text-sm font-black shadow-xl backdrop-blur-xl [animation:hero-card-bounce_4.8s_ease-in-out_infinite] dark:border-[#E6C9A6]/12 dark:bg-[#E6C9A6]/[0.10] sm:inline-flex",
                index === 0 && "left-0 top-12 [--card-rotate:-1deg]",
                index === 1 && "right-0 top-28 [--card-rotate:1deg] [animation-delay:.8s]",
                index === 2 && "bottom-28 left-8 [--card-rotate:-1deg] [animation-delay:1.4s]",
                index === 3 && "bottom-10 right-10 [--card-rotate:1deg] [animation-delay:2s]",
              )}
            >
              {item}
            </span>
          ))}
          <GlassCard className="absolute -left-1 top-[2%] z-30 block w-[150px] p-3 [--card-rotate:-5deg] [animation:hero-card-bounce_5.2s_ease-in-out_infinite] sm:left-0 sm:top-[12%] sm:w-48 sm:p-4 lg:top-[18%] lg:w-56">
            <div className="mb-2 grid h-9 w-9 place-items-center rounded-lg bg-[#C18A45] text-white sm:mb-3 sm:h-10 sm:w-10">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <strong className="text-[13px] sm:text-sm">Payment protected</strong>
            <p className="mt-1 text-[11px] leading-4 text-[#8A7A62] dark:text-[#A89B82] sm:text-xs sm:leading-5">
              Funds are held safely and released only when your service is done.
            </p>
          </GlassCard>
          <HeroPhone />
          <GlassCard className="absolute -right-1 bottom-[3%] z-30 block w-[150px] p-3 [--card-rotate:5deg] [animation:hero-card-bounce_5s_ease-in-out_infinite_1s] sm:right-0 sm:bottom-[12%] sm:w-48 sm:p-4 lg:bottom-[18%] lg:w-56">
            <strong className="text-[13px] sm:text-sm">Book from portfolios</strong>
            <p className="mt-1 text-[11px] leading-4 text-[#8A7A62] dark:text-[#A89B82] sm:text-xs sm:leading-5">
              Compare video work and ratings, with prices shown up front.
            </p>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}

function Problem() {
  return (
    <section id="problem" className="px-4 py-14 sm:py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHead
          center
          eyebrow="The problem"
          title="Booking beauty shouldn't be a leap of faith."
          text="Most beauty bookings still happen over DMs and cash — with no clear pricing, no proof of work, and no protection. ViHi fixes that."
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {problemItems.map(([title, text, Icon]) => (
            <GlassCard key={title} className="min-h-56">
              <IconBox Icon={Icon} />
              <h3 className="text-xl font-black tracking-normal">{title}</h3>
              <p className="mt-3 leading-7 text-[#8A7A62] dark:text-[#A89B82]">{text}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps: Array<{
    title: string;
    text: string;
    image: string;
    video?: string;
    accent: string;
    frameless?: boolean;
  }> = [
    {
      title: "Find your pro",
      text: "Browse nearby verified pros by their video portfolios, ratings, and the service you need.",
      image: "/images/lume/reel-bridal.png",
      accent: "Browse pros",
    },
    {
      title: "Pick a package & time slot",
      text: "Choose a fixed-price package — the cost is shown up front — and pick a time slot that suits you.",
      image: "/images/lume/cat-makeup.png",
      accent: "Pick a package",
    },
    {
      title: "Book with payment protected",
      text: "Pay safely into escrow and your pro comes to your home — they're paid only once the service is done.",
      image: "/images/lume/cat-spa.png",
      accent: "Book protected",
    },
  ];

  return (
    <section id="how-it-works" className="bg-[#0E0B07] px-4 py-14 sm:py-20 text-white sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-4xl">
          <p className="text-sm font-black uppercase tracking-[0.24em] text-[#C18A45]">
            How ViHi works
          </p>
          <h2 className="mt-5 max-w-4xl font-display text-[2.5rem] font-semibold leading-[1.06] tracking-tight sm:text-6xl sm:leading-[1.0] lg:text-7xl">
            Book beauty in three simple steps.
          </h2>
          <p className="mt-6 max-w-2xl text-lg font-medium leading-8 text-white/55 sm:text-xl">
            Find a verified pro, pick a fixed-price package and time slot, and book with your payment protected.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {steps.map((step, index) => (
            <article key={step.title} className="group">
              <div className="relative min-h-[520px] overflow-hidden rounded-[28px] bg-[#C18A45] p-6 shadow-[0_28px_70px_rgba(0,0,0,0.38)]">
                <div className="absolute inset-0 opacity-35 [background-image:radial-gradient(rgba(255,255,255,0.55)_1.5px,transparent_1.5px)] [background-size:22px_22px]" />
                <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/30 to-transparent" />
                {step.frameless ? (
                  <div className="relative z-10 mx-auto flex h-[500px] items-center justify-center">
                    <Image
                      src={step.image}
                      alt={`${step.title} screen`}
                      width={1419}
                      height={2796}
                      className="h-3/4 w-auto max-w-[75%] object-contain drop-shadow-[0_24px_34px_rgba(0,0,0,0.45)] transition duration-300 group-hover:-translate-y-2"
                      sizes="(max-width: 1024px) 75vw, 300px"
                    />
                  </div>
                ) : step.video ? (
                  <div className="absolute bottom-[-108px] left-1/2 z-10 aspect-[624/1348] h-[575px] max-h-[calc(100%+108px)] -translate-x-1/2 overflow-hidden rounded-[34px] border-[10px] border-[#2A2017] bg-white shadow-[0_22px_38px_rgba(0,0,0,0.45)] transition duration-300 group-hover:-translate-y-2 sm:rounded-[40px]">
                    <div className="absolute left-1/2 top-2 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-black sm:h-6 sm:w-28" />
                    <video
                      className="h-full w-full object-cover object-top"
                      src={step.video}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="auto"
                      onLoadedData={(event) => {
                        event.currentTarget.muted = true;
                        void event.currentTarget.play().catch(() => undefined);
                      }}
                      onCanPlay={(event) => {
                        event.currentTarget.muted = true;
                        void event.currentTarget.play().catch(() => undefined);
                      }}
                      aria-label={`${step.title} screen recording`}
                    />
                  </div>
                ) : (
                  <div className="relative mx-auto h-[500px] w-[min(260px,72vw)] overflow-hidden rounded-[30px] border-[10px] border-[#2A2017] bg-white shadow-[0_22px_38px_rgba(0,0,0,0.45)] transition duration-300 group-hover:-translate-y-2">
                    <div className="absolute left-1/2 top-2 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-black" />
                    <Image
                      src={step.image}
                      alt={`${step.title} screen`}
                      width={420}
                      height={828}
                      className="h-full w-full object-cover object-top"
                      sizes="(max-width: 1024px) 72vw, 260px"
                    />
                  </div>
                )}
              </div>

              <div className="mt-7 grid grid-cols-[auto_1fr] items-center gap-4">
                <span className="text-sm font-black uppercase tracking-[0.24em] text-[#C18A45]">
                  Step {index + 1}
                </span>
                <span className="h-px bg-white/16" />
              </div>
              <h3 className="mt-5 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                {step.title}
              </h3>
              <p className="mt-4 max-w-md text-lg leading-8 text-white/55">{step.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section id="features" className="px-4 py-14 sm:py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHead
          center
          eyebrow="Core strengths"
          title="Everything you need to book beauty with confidence."
          text="ViHi combines video portfolios, verified pros, fixed-price packages, and escrow payment protection in one simple booking flow."
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, text, label, img }) => (
            <GlassCard key={title} className="min-h-72">
              <div className="group/feat relative mb-5 grid min-h-40 content-end gap-4 overflow-hidden rounded-xl border border-[#D9B68C]/15 p-4">
                <Image
                  src={img}
                  alt={title}
                  fill
                  sizes="(max-width: 768px) 90vw, (max-width: 1024px) 45vw, 22vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover/feat:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141009]/85 via-[#141009]/35 to-[#141009]/20" />
                <Icon className="relative z-10 h-8 w-8 text-[#E6C9A6] drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]" />
                <span className="relative z-10 w-fit rounded-lg bg-[#141009]/55 px-3 py-2 text-sm font-bold text-[#E6C9A6] ring-1 ring-[#E6C9A6]/20 backdrop-blur">
                  {label}
                </span>
              </div>
              <h3 className="text-xl font-black tracking-normal">{title}</h3>
              <p className="mt-3 leading-7 text-[#8A7A62] dark:text-[#A89B82]">{text}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}

function ClientsPros() {
  return (
    <section id="clients-pros" className="px-4 py-14 sm:py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHead
          center
          eyebrow="One app, two sides"
          title="Confident booking for clients. Real growth for beauty pros."
          text="The same trusted flow gives clients protected bookings and gives beauty professionals a stronger way to win and get paid for work."
        />
        <div className="grid gap-5 lg:grid-cols-2">
          <RoleCard
            Icon={UserRound}
            title="For clients"
            text="Book trusted beauty and wellness pros from their video portfolios, with payment protection built in."
            cta="Download the app"
            items={["Book from real video work", "Fixed-price packages, prices up front", "Pay protected, released on completion"]}
            characterSrc="/images/lume/pro-working.png"
            characterAlt="ViHi client character"
          />
          <RoleCard
            Icon={BriefcaseBusiness}
            title="For beauty pros"
            text="Showcase your work, win new clients, and get paid reliably with protected payments."
            cta="Download and join as a Pro"
            items={["Show your work on video", "Build visible, verified trust", "Get paid on time, protected"]}
            characterSrc="/images/lume/pro-portrait.png"
            characterAlt="ViHi professional character"
            id="pros"
          />
        </div>
      </div>
    </section>
  );
}

function RoleCard({
  Icon,
  title,
  text,
  items,
  cta,
  characterSrc,
  characterAlt,
  id,
}: {
  Icon: React.ComponentType<{ className?: string }>;
  title: string;
  text: string;
  items: string[];
  cta: string;
  characterSrc: string;
  characterAlt: string;
  id?: string;
}) {
  return (
    <GlassCard
      id={id}
      disableHoverScale
      className="group/role overflow-hidden p-0"
    >
      <div className="grid items-stretch sm:grid-cols-[1fr_clamp(170px,30%,230px)]">
        {/* Content */}
        <div className="relative z-10 p-6 sm:p-8">
          <IconBox Icon={Icon} />
          <h3 className="text-2xl font-black tracking-normal">{title}</h3>
          <p className="mt-3 leading-7 text-[#8A7A62] dark:text-[#A89B82]">{text}</p>
          <ul className="my-6 grid gap-3">
            {items.map((item) => (
              <li key={item} className="flex gap-3 font-semibold text-[#8A7A62] dark:text-[#A89B82]">
                <Check className="mt-1 h-4 w-4 shrink-0 text-[#C18A45]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <Button asChild className="rounded-lg bg-[#C18A45] font-black text-white hover:bg-[#B5803C]">
            <a href="#download-app">
              {cta}
              <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
        </div>
        {/* Image — banner on mobile, side column on desktop */}
        <div className="relative order-first h-48 w-full overflow-hidden sm:order-none sm:h-auto sm:min-h-[340px]">
          <Image
            src={characterSrc}
            alt={characterAlt}
            fill
            sizes="(max-width: 640px) 100vw, 240px"
            className="object-cover object-top transition-transform duration-500 ease-out group-hover/role:scale-105 motion-reduce:transition-none motion-reduce:group-hover/role:scale-100"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141009]/35 via-transparent to-transparent" />
        </div>
      </div>
    </GlassCard>
  );
}

function Comparison() {
  const rows = [
    ["Pay by cash or UPI up front, no recourse", "Payment held in escrow, released on completion"],
    ["A curated feed you can't fully trust", "Verified pros with real video portfolios"],
    ["Pricing unclear until you've DMed around", "Fixed prices, shown before you book"],
    ["No record if something goes wrong", "Ratings, reviews, and protected bookings"],
  ];

  return (
    <section id="pricing" className="px-4 py-14 sm:py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHead
          eyebrow="Why ViHi"
          title="Booking beauty, without the Instagram-DM risk."
          text="ViHi brings verified pros, clear pricing, and payment protection to a process that's usually all guesswork."
        />
        <GlassCard disableHoverScale className="overflow-hidden p-0">
          <div className="grid grid-cols-2 bg-[#C18A45]/10 text-sm font-black sm:text-base">
            <div className="border-r border-black/10 p-4 dark:border-[#E6C9A6]/12 sm:p-5">DMs &amp; cash bookings</div>
            <div className="bg-[#C18A45]/15 p-4 text-[#A6712F] dark:bg-[#D9B68C]/18 dark:text-[#ECD8B9] sm:p-5">ViHi</div>
          </div>
          {rows.map(([other, vihi]) => (
            <div key={other} className="grid grid-cols-2 border-t border-black/10 dark:border-[#E6C9A6]/12">
              <div className="border-r border-black/10 p-4 text-sm leading-6 text-[#8A7A62] dark:border-[#E6C9A6]/12 dark:text-[#A89B82] sm:p-5 sm:text-base sm:leading-7">
                {other}
              </div>
              <div className="relative bg-[#C18A45]/[0.08] p-4 text-sm font-bold leading-6 text-[#A6712F] ring-1 ring-inset ring-[#C18A45]/10 dark:bg-[#D9B68C]/[0.12] dark:text-[#F3E7D3] dark:ring-[#E6C9A6]/10 sm:p-5 sm:text-base sm:leading-7 sm:font-black">
                {vihi}
              </div>
            </div>
          ))}
        </GlassCard>
      </div>
    </section>
  );
}

function Trust() {
  return (
    <section id="trust" className="px-4 py-14 sm:py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHead
          center
          eyebrow="Trust by design"
          title="Trust you can see before you book."
          text="Verified profiles, video portfolios, ratings, and escrow protection work together to remove the uncertainty before your appointment."
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {trustItems.map(([title, text, Icon]) => (
            <GlassCard key={title}>
              <IconBox Icon={Icon} />
              <h3 className="text-xl font-black tracking-normal">{title}</h3>
              <p className="mt-3 leading-7 text-[#8A7A62] dark:text-[#A89B82]">{text}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}

function UseCaseMarqueeRow({
  items,
  reverse = false,
}: {
  items: string[];
  reverse?: boolean;
}) {
  const loopItems = [...items, ...items, ...items];

  return (
    <div className="group/row relative left-1/2 w-screen -translate-x-1/2 overflow-hidden py-2">
      <div
        className={cn(
          "flex w-max gap-5 will-change-transform [animation:use-case-marquee_32s_linear_infinite] group-hover/row:[animation-play-state:paused]",
          reverse && "[animation-direction:reverse]",
        )}
      >
        {loopItems.map((category, index) => (
          <span
            key={`${category}-${index}`}
            className={cn(
              "shrink-0 rounded-full border border-black/10 bg-white/80 px-7 py-4 text-lg font-black shadow-md backdrop-blur-xl dark:border-[#E6C9A6]/12 dark:bg-[#E6C9A6]/[0.07] sm:text-xl",
              index % 3 === 0 && "bg-[#C18A45]/12 text-[#B5803C] dark:text-[#E6C9A6]",
            )}
          >
            {category}
          </span>
        ))}
      </div>
    </div>
  );
}

function UseCases() {
  const topRow = categories.slice(0, 8);
  const bottomRow = categories.slice(8);

  return (
    <section id="use-cases" className="px-4 py-12 sm:py-16 sm:px-6 lg:px-8">
      <style jsx>{`
        @keyframes use-case-marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-33.333%);
          }
        }
      `}</style>
      <div className="mx-auto max-w-7xl">
        <SectionHead center eyebrow="What you can book" title="Beauty & wellness, for everyday and big days alike." />
        <div className="relative mt-8 overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#F1EADC] to-transparent dark:from-[#141009]" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#F1EADC] to-transparent dark:from-[#141009]" />
          <UseCaseMarqueeRow items={topRow} />
          <UseCaseMarqueeRow items={bottomRow} reverse />
        </div>
      </div>
    </section>
  );
}

function Cities() {
  return (
    <section id="cities" className="px-4 py-14 sm:py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHead
          center
          eyebrow="Where we are"
          title="Now serving Bengaluru — more cities on the way."
        />
        <div className="mx-auto mt-8 flex max-w-3xl flex-wrap items-center justify-center gap-3">
          <span className="rounded-full border border-[#C18A45]/40 bg-[#C18A45]/10 px-5 py-2.5 text-sm font-medium text-[#A6712F] dark:text-[#E6C9A6]">
            Bengaluru · Live
          </span>
          <span className="rounded-full border border-[#2A2017]/15 px-5 py-2.5 text-sm text-[#8A7A62] dark:border-white/15 dark:text-[#A89B82]">
            More cities coming soon
          </span>
        </div>
        <p className="mx-auto mt-6 max-w-2xl text-center text-sm text-[#8A7A62] dark:text-[#A89B82]">
          ViHi pros travel to your home within their serviceable area. We&apos;re
          expanding city by city — book in Bengaluru today.
        </p>
      </div>
    </section>
  );
}

function FAQ() {
  const [openItem, setOpenItem] = useState<string | null>(null);

  return (
    <section id="faq" className="px-4 py-14 sm:py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHead center eyebrow="FAQ" title="Questions people ask before they book on ViHi." />
        <div className="mx-auto grid max-w-6xl gap-5">
          {faqs.map(([question, answer]) => (
            <div
              key={question}
              className="overflow-hidden rounded-[24px] border border-black/10 bg-white/80 shadow-[0_18px_40px_rgba(58,35,21,0.08)] backdrop-blur-xl dark:border-[#E6C9A6]/12 dark:bg-white/[0.07] dark:shadow-[0_22px_60px_rgba(0,0,0,0.34)]"
            >
              <button
                type="button"
                aria-expanded={openItem === question}
                onClick={() => setOpenItem((current) => (current === question ? null : question))}
                className="flex w-full items-center justify-between gap-6 px-6 py-7 text-left text-xl font-black tracking-normal text-[#2A2017] transition-colors hover:text-[#B5803C] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#C18A45]/30 sm:px-8 sm:py-8 sm:text-2xl dark:text-[#F6EFE2] dark:hover:text-[#E6C9A6]"
              >
                <span>{question}</span>
                <Plus
                  className={cn(
                    "h-6 w-6 shrink-0 text-[#C18A45] transition-transform duration-300",
                    openItem === question && "rotate-45",
                  )}
                />
              </button>
              <AnimatePresence initial={false}>
                {openItem === question ? (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-7 text-base leading-8 text-[#8A7A62] sm:px-8 sm:pb-8 sm:text-lg dark:text-[#A89B82]">
                      {answer}
                    </p>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  const phoneImageRef = useRef<HTMLDivElement>(null);
  const [hasBounced, setHasBounced] = useState(false);

  useEffect(() => {
    const node = phoneImageRef.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasBounced(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.35 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="download-app" className="px-4 py-14 sm:py-20 sm:px-6 lg:px-8">
      <style jsx>{`
        @keyframes cta-phone-bounce-back {
          0% {
            opacity: 0;
            transform: translate3d(0, 30px, 0) scale(0.96);
          }
          55% {
            opacity: 1;
            transform: translate3d(0, -6px, 0) scale(1.012);
          }
          78% {
            opacity: 1;
            transform: translate3d(0, 2px, 0) scale(0.998);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }
      `}</style>
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#C18A45] to-[#A6712F] px-5 pb-12 pt-8 text-center text-white shadow-[0_30px_70px_rgba(193,138,69,0.30)] sm:px-8 sm:pb-16 lg:pb-20">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.24),transparent_34rem),linear-gradient(180deg,rgba(255,255,255,0.10),transparent_42%)]" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white/10 to-transparent" />

          <div
            ref={phoneImageRef}
            className={cn(
              "relative z-10 mx-auto -mt-3 max-w-4xl will-change-transform",
              hasBounced && "motion-safe:[animation:cta-phone-bounce-back_1400ms_cubic-bezier(0.22,1,0.36,1)_both]",
            )}
          >
            <div className="mx-auto flex max-w-[720px] items-end justify-center gap-2 sm:gap-5">
              {[
                { src: "/images/lume/reel-bridal.png", r: "-rotate-3", big: false },
                { src: "/images/lume/reel-glam.png", r: "", big: true },
                { src: "/images/lume/reel-nails.png", r: "rotate-3", big: false },
              ].map((it, i) => (
                <div
                  key={i}
                  className={cn(
                    "relative overflow-hidden rounded-[20px] border-4 border-[#1A130A] bg-[#1A130A] shadow-[0_28px_50px_rgba(20,16,9,0.45)] sm:rounded-[26px] sm:border-[6px]",
                    it.r,
                    it.big
                      ? "z-10 h-[230px] w-[122px] sm:h-[420px] sm:w-[236px]"
                      : "mb-4 h-[190px] w-[104px] sm:mb-6 sm:h-[350px] sm:w-[200px]",
                  )}
                >
                  <Image src={it.src} alt="ViHi beauty portfolio reel" fill className="object-cover" sizes="240px" />
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10 mx-auto mt-4 max-w-5xl sm:mt-8">
            <h2 className="mx-auto mt-5 max-w-5xl font-display text-[2.5rem] font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              Book beauty with confidence, or grow your beauty business.
            </h2>
            <p className="mx-auto mt-7 max-w-3xl text-lg font-medium leading-8 text-white/85 sm:text-2xl">
              Download ViHi to browse verified beauty pros, pick a fixed-price package and time slot, and book with payment protection — or join as a pro and win new clients.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap">
              <StoreButtons className="justify-center" staticBadges />
            </div>

            <Button
              variant="outline"
              asChild
              className="mt-6 rounded-full border-white/25 bg-white/15 px-5 font-black text-white backdrop-blur hover:bg-white/20 hover:text-white"
            >
              <a href="#pros">
                <Briefcase className="h-4 w-4" />
                Learn about Pros
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function ScrollFade({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      queueMicrotask(() => setIsVisible(true));
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      // Trigger slightly BEFORE the section enters, so the reveal is finishing
      // as it scrolls into view instead of fighting the scroll.
      { rootMargin: "0px 0px 140px 0px", threshold: 0 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="motion-reduce:!translate-y-0 motion-reduce:!opacity-100 motion-reduce:transition-none"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "none" : "translateY(14px)",
        transition: "opacity 400ms ease-out, transform 400ms ease-out",
        willChange: isVisible ? "auto" : "opacity, transform",
      }}
    >
      {children}
    </div>
  );
}

function CategoryGallery() {
  const cats = [
    { name: "Hair", tag: "Cuts · Colour · Botox", img: "/images/lume/cat-hair.png" },
    { name: "Salon", tag: "Facials · Waxing · Nails", img: "/images/lume/cat-salon.png" },
    { name: "Spa", tag: "Massage · At-home calm", img: "/images/lume/cat-spa.png" },
    { name: "Makeup", tag: "Bridal · Party · HD", img: "/images/lume/cat-makeup.png" },
  ];
  return (
    <section id="categories" className="px-4 py-14 sm:py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHead
          center
          eyebrow="What can we do today?"
          title="Beauty & wellness, by category."
          text="From a quick blow-dry to a full bridal look — browse verified pros and their video work."
        />
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {cats.map((c) => (
            <a
              key={c.name}
              href="#download-app"
              className="group relative block aspect-[3/4] overflow-hidden rounded-[22px] shadow-[0_18px_44px_rgba(58,35,21,0.16)] ring-1 ring-black/5 dark:ring-white/10"
            >
              <Image
                src={c.img}
                alt={c.name}
                fill
                sizes="(max-width: 1024px) 45vw, 22vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141009]/80 via-[#141009]/10 to-transparent" />
              <div className="absolute inset-x-4 bottom-4">
                <h3 className="font-display text-2xl font-semibold tracking-tight text-white">{c.name}</h3>
                <p className="mt-0.5 text-xs font-semibold tracking-wide text-white/75">{c.tag}</p>
              </div>
              <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#141009]/40 text-white backdrop-blur transition-transform duration-300 group-hover:translate-x-0.5">
                <ArrowRight className="h-4 w-4" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function RedesignHome() {
  return (
    <div className="relative w-full max-w-full overflow-x-hidden bg-[#F1EADC] text-[#2A2017] dark:bg-[#141009] dark:text-[#F6EFE2]">
      <div className="pointer-events-none fixed inset-0 z-0 bg-[linear-gradient(rgba(29,22,19,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(29,22,19,0.035)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:linear-gradient(180deg,rgba(0,0,0,0.26),transparent_82%)] dark:bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)]" />
      <div className="relative z-10">
        <ScrollFade>
          <Hero />
        </ScrollFade>
        <ScrollFade>
          <CategoryGallery />
        </ScrollFade>
        <ScrollFade>
          <Problem />
        </ScrollFade>
        <ScrollFade>
          <HowItWorks />
        </ScrollFade>
        <ScrollFade>
          <Features />
        </ScrollFade>
        <ScrollFade>
          <ClientsPros />
        </ScrollFade>
        <Comparison />
        <ScrollFade>
          <Trust />
        </ScrollFade>
        <ScrollFade>
          <UseCases />
        </ScrollFade>
        <ScrollFade>
          <Cities />
        </ScrollFade>
        <ScrollFade>
          <FAQ />
        </ScrollFade>
        <ScrollFade>
          <FinalCTA />
        </ScrollFade>
      </div>
    </div>
  );
}
