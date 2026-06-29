import { Metadata } from "next";
import { Section, SectionHeader, Eyebrow } from "@/components/shared";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations";
import { Eye, Heart, Flash, People, Global } from "iconsax-reactjs";
import { Target } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about ViHi by Neosenth — a payment-protected beauty & wellness marketplace built to make booking trusted beauty pros safe, clear, and effortless.",
};

const values = [
  {
    icon: Eye,
    title: "Transparency",
    description: "Clear pricing and real video portfolios. No hidden fees, no surprises before you book.",
  },
  {
    icon: Heart,
    title: "Trust & safety",
    description: "Verified pros and escrow payment protection so every booking feels safe from start to finish.",
  },
  {
    icon: Flash,
    title: "Effortless booking",
    description: "Find the right beauty pro and book in a few taps — at a salon or in your home.",
  },
  {
    icon: People,
    title: "Empowering pros",
    description: "We help beauty and wellness professionals showcase their work, win clients, and get paid reliably.",
  },
];

const timeline = [
  {
    year: "2025",
    title: "Neosenth is founded",
    description: "We start Neosenth in Bengaluru to build consumer products where trust and real-world usefulness come first.",
  },
  {
    year: "2026",
    title: "ViHi finds its focus",
    description: "We sharpen ViHi into a payment-protected beauty & wellness marketplace — where video portfolios and trust matter most.",
  },
  {
    year: "Now",
    title: "Available on the stores",
    description: "ViHi is live on the App Store and Google Play. Book verified beauty pros with your payment protected.",
  },
];

export default function AboutPage() {
  return (
    <main className="max-w-full overflow-x-hidden">
      {/* Hero Section */}
      <Section
        padding="none"
        className="bg-gradient-to-b from-primary/5 to-background pb-10 pt-24 md:pb-12 md:pt-28 lg:pb-14"
      >
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn className="mb-5">
            <Eyebrow>About Us</Eyebrow>
          </FadeIn>
          
          <FadeIn delay={0.1}>
            <h1 className="mb-5 text-4xl font-bold leading-tight tracking-tight text-balance md:text-5xl lg:text-6xl">
              Making Beauty Booking Trustworthy
            </h1>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="text-lg text-muted-foreground leading-relaxed md:text-xl">
              ViHi, by Neosenth, is a payment-protected beauty &amp; wellness marketplace. We&apos;re
              replacing the guesswork of DM bookings with verified pros, real video portfolios, and
              payments that are protected until the service is done.
            </p>
          </FadeIn>
        </div>
      </Section>

      {/* Mission Section */}
      <Section className="bg-background pb-14 pt-6 md:pb-20 md:pt-8 lg:pb-24 lg:pt-10" padding="none">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <FadeIn>
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                <Target className="h-4 w-4" />
                Our Mission
              </div>
              
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Beauty, Booked With Confidence
              </h2>

              <div className="space-y-4 text-lg text-muted-foreground">
                <p>
                  Booking beauty and wellness still mostly happens over Instagram DMs and WhatsApp —
                  unclear pricing, no real proof of work, and cash paid up front with no protection
                  if something goes wrong.
                </p>
                <p>
                  We built ViHi to change that. Browse verified beauty and wellness pros by their
                  video portfolios, pick a fixed-price package and time slot, and book the right fit
                  — at a salon or at home.
                </p>
                <p>
                  And every payment is protected: your money is held safely and released to the pro
                  only once your service is done. That&apos;s beauty booking the way it should be —
                  clear, trusted, and effortless.
                </p>
              </div>
            </div>
          </FadeIn>
          
          <FadeIn delay={0.2}>
            <div className="relative">
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                <Global className="h-32 w-32 text-primary/50" />
              </div>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* Values Section */}
      <Section className="bg-muted/30">
        <SectionHeader
          subtitle="Our Values"
          title="What We Stand For"
          description="These principles guide everything we do at Neosenth."
        />

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value) => (
            <StaggerItem key={value.title}>
              <div className="h-full rounded-2xl border bg-card/50 p-6 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <value.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Section>

      {/* Timeline Section */}
      <Section className="bg-background">
        <SectionHeader
          subtitle="Our Journey"
          title="The Road to ViHi"
        />

        <div className="max-w-2xl mx-auto">
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-px bg-border" />
            
            {timeline.map((item, index) => (
              <FadeIn key={item.year} delay={index * 0.1}>
                <div className="relative pl-20 pb-12 last:pb-0">
                  {/* Year Badge */}
                  <div className="absolute left-0 w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center border-4 border-background">
                    <span className="text-sm font-bold text-primary">{item.year}</span>
                  </div>
                  
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </Section>

      {/* Team Section */}
      <Section className="bg-muted/30">
        <SectionHeader
          subtitle="Our Team"
          title="The People Behind ViHi"
          description="We're a small team out of Bengaluru, passionate about making beauty booking safe, fair, and effortless."
        />

        <div className="max-w-2xl mx-auto text-center">
          <FadeIn>
            <div className="rounded-2xl border bg-card/50 p-8">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 mx-auto mb-6 flex items-center justify-center">
                <People className="h-12 w-12 text-primary/50" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Join Our Team</h3>
              <p className="text-muted-foreground mb-4">
                We&apos;re always looking for talented people who share our vision.
              </p>
              <a 
                href="/careers" 
                className="text-primary hover:underline font-medium"
              >
                View Open Positions →
              </a>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* CTA Section */}
      <Section className="bg-gradient-to-b from-background to-primary/5">
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Book Beauty With Confidence?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Download ViHi to browse verified beauty pros, pick a fixed-price package and time slot, and book with your payment protected.
            </p>
            <Link
              href="/#download-app" 
              className="inline-flex items-center justify-center h-12 px-8 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
            >
              Download the App
            </Link>
          </FadeIn>
        </div>
      </Section>
    </main>
  );
}
