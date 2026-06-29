"use client";

import { useState } from "react";
import { Section, Eyebrow } from "@/components/shared";
import { FadeIn } from "@/components/animations";
import { Sms, Message, People, Send2, TickCircle } from "iconsax-reactjs";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import Link from "next/link";

const contactEmails = [
  {
    icon: Message,
    label: "General Inquiries",
    email: "hello@neosenth.com",
    description: "For general questions about ViHi",
  },
  {
    icon: Sms,
    label: "Support",
    email: "support@neosenth.com",
    description: "Technical help and support",
  },
  {
    icon: People,
    label: "Careers",
    email: "careers@neosenth.com",
    description: "Job opportunities and applications",
  },
];

export default function ContactPage() {
  const [formState, setFormState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "", // Honeypot field
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
          website: formData.website, // Honeypot
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || "Something went wrong");
      }

      // Success!
      setFormState("success");
      setFormData({ name: "", email: "", subject: "", message: "", website: "" });
    } catch (error: unknown) {
      setFormState("error");
      setErrorMessage(error instanceof Error ? error.message : "Failed to send message. Please try again.");
      setTimeout(() => setFormState("idle"), 5000);
    }
  };

  return (
    <main className="max-w-full overflow-x-hidden">
      {/* Hero Section */}
      <Section
        padding="none"
        className="bg-gradient-to-b from-primary/5 to-background pb-10 pt-24 md:pb-12 md:pt-28 lg:pb-14"
      >
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn className="mb-5">
            <Eyebrow>Contact</Eyebrow>
          </FadeIn>
          
          <FadeIn delay={0.1}>
            <h1 className="mb-5 text-4xl font-bold leading-tight tracking-tight text-balance md:text-5xl lg:text-6xl">
              Get in Touch
            </h1>
          </FadeIn>
          
          <FadeIn delay={0.2}>
            <p className="text-lg text-muted-foreground leading-relaxed md:text-xl">
              Have questions? We&apos;d love to hear from you. Send us a message 
              and we&apos;ll respond as soon as possible.
            </p>
          </FadeIn>
        </div>
      </Section>

      {/* Contact Form & Info */}
      <Section className="bg-background pb-12 pt-2 md:pb-16 md:pt-6 lg:pb-20" padding="none">
        <div className="grid min-w-0 gap-8 lg:grid-cols-2 lg:gap-10">
          {/* Contact Form */}
          <FadeIn>
            <div className="min-w-0 overflow-hidden rounded-2xl border bg-card/50 p-5 sm:p-6 lg:p-8">
              <h2 className="text-2xl font-bold mb-6">Send a Message</h2>
              
              {formState === "success" ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <TickCircle className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Message Sent!</h3>
                  <p className="text-muted-foreground mb-6">
                    Thanks for reaching out. We&apos;ll get back to you soon.
                  </p>
                  <Button onClick={() => setFormState("idle")} variant="outline">
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="min-w-0 space-y-5 sm:space-y-6">
                  {formState === "error" && errorMessage && (
                    <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20">
                      <p className="text-sm text-red-600 dark:text-red-400">{errorMessage}</p>
                    </div>
                  )}

                  {/* Honeypot field - hidden from users */}
                  <input
                    type="text"
                    name="website"
                    value={formData.website}
                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    tabIndex={-1}
                    autoComplete="off"
                    style={{ position: "absolute", left: "-9999px" }}
                    aria-hidden="true"
                  />

                  <div className="grid min-w-0 gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name">Name</Label>
                      <Input
                        id="name"
                        placeholder="Your name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                        disabled={formState === "loading"}
                        className="min-w-0"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                        disabled={formState === "loading"}
                        className="min-w-0"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject</Label>
                    <Input
                      id="subject"
                      placeholder="What is this about?"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      required
                      disabled={formState === "loading"}
                      className="min-w-0"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <textarea
                      id="message"
                      rows={5}
                      placeholder="Tell us more..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                      disabled={formState === "loading"}
                      className={cn(
                        "flex w-full rounded-md border border-input bg-background px-3 py-2",
                        "text-sm ring-offset-background placeholder:text-muted-foreground",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                        "disabled:cursor-not-allowed disabled:opacity-50",
                        "resize-none"
                      )}
                    />
                  </div>
                  
                  <Button type="submit" className="w-full gap-2" disabled={formState === "loading"}>
                    {formState === "loading" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send2 className="h-4 w-4" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>
          </FadeIn>

          {/* Contact Info */}
          <FadeIn delay={0.1}>
            <div>
              <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
              
              <div className="space-y-4">
                {contactEmails.map((contact) => (
                  <a
                    key={contact.email}
                    href={`mailto:${contact.email}`}
                    className="flex items-start gap-4 p-4 rounded-xl border bg-card/50 hover:bg-muted/50 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <contact.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{contact.label}</p>
                      <p className="text-sm text-primary">{contact.email}</p>
                      <p className="text-sm text-muted-foreground">{contact.description}</p>
                    </div>
                  </a>
                ))}
              </div>

              <div className="mt-8 p-6 rounded-xl border bg-muted/30">
                <h3 className="font-semibold mb-2">Before you reach out</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Many common questions are answered in our FAQ section.
                </p>
                <Link href="/#faq" className="text-sm text-primary hover:underline font-medium">
                  Check our FAQ →
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </Section>
    </main>
  );
}
