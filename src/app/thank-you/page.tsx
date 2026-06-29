"use client";

import { motion } from "framer-motion";
import { TickCircle, ArrowRight2 } from "iconsax-reactjs";
import { SiInstagram, SiLinkedin, SiX } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared";
import { ConfettiTrigger } from "@/components/effects/confetti";
import { siteConfig } from "@/config/site";
import Link from "next/link";

export default function ThankYouPage() {
  const shareText = "I just found @vihi_app - book trusted beauty & wellness pros for at-home services, with payment held safe until the job's done.";
  const shareUrl = siteConfig.url;

  const shareLinks = [
    {
      name: "X",
      icon: SiX,
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`,
    },
    {
      name: "LinkedIn",
      icon: SiLinkedin,
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
    },
    {
      name: "Instagram",
      icon: SiInstagram,
      href: "https://instagram.com/vihi_app",
    },
  ];

  return (
    <main className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* FIXED: Just pass true directly - no state needed */}
      <ConfettiTrigger trigger={true} type="cannon" />

      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-background to-background" />

      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto text-center py-20"
        >
          {/* Success icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.2 }}
            className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-8"
          >
            <TickCircle className="h-10 w-10 text-primary" />
          </motion.div>

          {/* Headline */}
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            ViHi is ready to download
          </h1>

          {/* Subtitle */}
          <p className="text-xl text-muted-foreground mb-8">
            Install the app to browse verified beauty &amp; wellness pros, book a service and time slot, and pay protected — or join as a pro and grow your storefront.
          </p>

          {/* What's next */}
          <div className="bg-card border rounded-2xl p-6 mb-8 text-left">
            <h2 className="font-semibold mb-4">What you can do next</h2>
            <ul className="space-y-3">
              {[
                "Download ViHi on your phone",
                "Browse verified beauty & wellness pros and their video portfolios",
                "Book a service and time slot — pay protected until it's done",
              ].map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs font-medium text-primary">
                    {index + 1}
                  </div>
                  <span className="text-muted-foreground">{item}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Share section */}
          <div className="mb-8">
            <p className="text-sm text-muted-foreground mb-4">
              Help us spread the word.
            </p>
            <div className="flex items-center justify-center gap-3">
              {shareLinks.map((link) => (
                <Button
                  key={link.name}
                  variant="outline"
                  size="lg"
                  asChild
                  className="gap-2"
                >
                  <a href={link.href} target="_blank" rel="noopener noreferrer">
                    <link.icon className="h-4 w-4" />
                    Share on {link.name}
                  </a>
                </Button>
              ))}
            </div>
          </div>

          {/* Back to home */}
          <Button asChild size="lg" className="gap-2">
            <Link href="/#download-app">
              Download the App
              <ArrowRight2 className="h-4 w-4" />
            </Link>
          </Button>
        </motion.div>
      </Container>
    </main>
  );
}
