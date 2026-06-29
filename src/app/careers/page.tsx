import { Metadata } from "next";
import { Section, SectionHeader, Eyebrow } from "@/components/shared";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations";
import { Heart, Global, Monitor, Coffee, Flash, Sms } from "iconsax-reactjs";
import { Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Careers",
  description: "Join the team behind ViHi. Help us build a trusted, payment-protected beauty & wellness marketplace.",
};

const perks = [
  {
    icon: Global,
    title: "Remote-First",
    description: "Work from anywhere in the world. We're a distributed team.",
  },
  {
    icon: Monitor,
    title: "Latest Tools",
    description: "We provide the best equipment and software you need.",
  },
  {
    icon: Heart,
    title: "Health & Wellness",
    description: "Comprehensive health coverage and wellness benefits.",
  },
  {
    icon: Coffee,
    title: "Flexible Hours",
    description: "Work when you're most productive. Results matter, not hours.",
  },
  {
    icon: Rocket,
    title: "Growth",
    description: "Learning budget and opportunities to grow your skills.",
  },
  {
    icon: Flash,
    title: "Impact",
    description: "Your work ships in a product people use to book beauty they can trust.",
  },
];

const values = [
  "We value curiosity and continuous learning",
  "We believe diverse perspectives make us stronger",
  "We prioritize clear, honest communication",
  "We ship fast and iterate based on feedback",
  "We treat each other with respect and empathy",
];

export default function CareersPage() {
  return (
    <main className="max-w-full overflow-x-hidden">
      {/* Hero Section */}
      <Section
        padding="none"
        className="bg-gradient-to-b from-primary/5 to-background pb-10 pt-24 md:pb-12 md:pt-28 lg:pb-14"
      >
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn className="mb-5">
            <Eyebrow>Careers</Eyebrow>
          </FadeIn>
          
          <FadeIn delay={0.1}>
            <h1 className="mb-5 text-4xl font-bold leading-tight tracking-tight text-balance md:text-5xl lg:text-6xl">
              Build the Future of Beauty Booking With Us
            </h1>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="text-lg text-muted-foreground leading-relaxed md:text-xl">
              We&apos;re looking for passionate people who want to make beauty &amp; wellness
              booking safe, fair, and effortless.
            </p>
          </FadeIn>
        </div>
      </Section>

      {/* Why Join Us */}
      <Section className="bg-background pb-14 pt-6 md:pb-20 md:pt-8 lg:pb-24 lg:pt-10" padding="none">
        <SectionHeader
          subtitle="Why Join Neosenth"
          title="Perks & Benefits"
          description="We take care of our team so they can focus on doing their best work."
        />

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {perks.map((perk) => (
            <StaggerItem key={perk.title}>
              <div className="h-full rounded-2xl border bg-card/50 p-6 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <perk.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{perk.title}</h3>
                <p className="text-sm text-muted-foreground">{perk.description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Section>

      {/* Our Culture */}
      <Section className="bg-muted/30">
        <div className="max-w-3xl mx-auto">
          <SectionHeader
            subtitle="Our Culture"
            title="What We Value"
            description="These principles define how we work together."
          />

          <FadeIn>
            <div className="rounded-2xl border bg-card/50 p-8">
              <ul className="space-y-4">
                {values.map((value, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-bold text-primary">{index + 1}</span>
                    </div>
                    <span className="text-lg">{value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* Open Positions */}
      <Section className="bg-background">
        <SectionHeader
          subtitle="Open Positions"
          title="Current Opportunities"
        />

        <div className="max-w-2xl mx-auto">
          <FadeIn>
            <div className="rounded-2xl border bg-card/50 p-8 text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <Rocket className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">No Open Positions Right Now</h3>
              <p className="text-muted-foreground mb-6">
                We don&apos;t have any open roles at the moment, but we&apos;re always 
                interested in hearing from talented people. If you think you&apos;d be 
                a great fit, reach out!
              </p>
              <Button asChild className="gap-2">
                <a href="mailto:careers@neosenth.com">
                  <Sms className="h-4 w-4" />
                  Send Your Resume
                </a>
              </Button>
              <p className="mt-4 text-sm text-muted-foreground">
                careers@neosenth.com
              </p>
            </div>
          </FadeIn>
        </div>
      </Section>
    </main>
  );
}
