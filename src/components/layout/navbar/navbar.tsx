

"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Jost } from "next/font/google";
import { cn } from "@/lib/utils";
import { Container } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "../theme-toggle";
import { Menu, CloseSquare } from "iconsax-reactjs";
import { Download } from "lucide-react";

const jost = Jost({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const navLinks = [
  { label: "How it works", href: "/#how-it-works" },
  { label: "For pros", href: "/#pros" },
  { label: "Cities", href: "/#cities" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    // Read scroll position from a ref and only flip React state when a
    // threshold is actually crossed — avoids re-rendering on every frame.
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const delta = currentScrollY - lastScrollY.current;

      if (currentScrollY < 100) {
        setVisible(true);
        setScrolled(false);
      } else {
        // Ignore sub-pixel jitter; only react to deliberate scrolling
        if (delta > 5) {
          setVisible(false);
        } else if (delta < -5) {
          setVisible(true);
        }
        setScrolled(true);
      }

      lastScrollY.current = currentScrollY;
    };

    // Throttle to one update per frame
    let ticking = false;
    const scrollListener = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", scrollListener, { passive: true });
    return () => window.removeEventListener("scroll", scrollListener);
  }, []);


  return (
    <>
      <motion.header
        initial={{ y: 0 }}
        animate={{ y: visible ? 0 : -100 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-background/80 backdrop-blur-xl border-b border-border/50"
            : "bg-transparent"
        )}
      >
        <Container>
          <nav className="flex h-12 md:h-14 items-center justify-between">
            {/* Brand - ViHi Logo */}
            <Link href="/" className="flex items-center gap-2">
              <div className="relative w-10 h-10 md:w-12 md:h-12">
                <Image
                  src="/images/app/vihi-brand-logo.png"
                  alt="ViHi Logo"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
              <div className="flex flex-col leading-none">
                <span className={cn("text-base md:text-lg font-bold tracking-tight text-foreground", jost.className)}>
                  ViHi
                </span>
                <span className="text-[10px] md:text-xs font-medium text-muted-foreground tracking-wide">
                  by Neosenth
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-5">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative text-xs md:text-sm font-medium text-muted-foreground hover:text-foreground transition-colors group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
                </Link>
              ))}
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center gap-1.5 md:gap-2">
              {/* Theme Toggle - Desktop */}
              <div className="hidden md:block">
                <ThemeToggle />
              </div>

              {/* CTA Button - Desktop */}
              <div className="hidden md:block">
                <Button
                  asChild
                  className="btn-glow bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-3 md:px-4 py-1.5 text-xs md:text-sm h-8"
                >
                  <Link href="/#download-app">
                    <Download className="h-4 w-4" />
                    Download App
                  </Link>
                </Button>
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden p-1.5"
              >
                {mobileOpen ? (
                  <CloseSquare className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </div>
          </nav>
        </Container>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-background/95 backdrop-blur-xl border-b border-border"
            >
              <Container>
                <div className="py-6 space-y-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="block w-full text-left text-lg font-medium text-foreground py-2"
                    >
                      {link.label}
                    </Link>
                  ))}

                  {/* Divider */}
                  <div className="border-t border-border/50 pt-4" />

                  {/* CTA Button */}
                  <Button
                    asChild
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
                  >
                    <Link href="/#download-app" onClick={() => setMobileOpen(false)}>
                      <Download className="h-4 w-4" />
                      Download App
                    </Link>
                  </Button>

                  {/* Theme Toggle - Mobile */}
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-sm text-muted-foreground">Theme</span>
                    <ThemeToggle />
                  </div>
                </div>
              </Container>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
