import { Metadata } from "next";
import { Section } from "@/components/shared";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Request Account Deletion",
  description: "Request deletion of your ViHi account and associated data. Learn how to delete your account and what data we remove.",
};

export default function DeleteAccountPage() {
  return (
    <main className="bg-background">
      {/* Header */}
      <Section className="bg-muted/30 border-b" padding="md">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/"
            className="text-sm text-muted-foreground hover:text-primary transition-colors mb-8 inline-block"
          >
            ← Back to Home
          </Link>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
            Request Account Deletion – ViHi
          </h1>
          <p className="text-lg text-muted-foreground">
            Last Updated: March 12, 2026
          </p>
        </div>
      </Section>

      {/* Content */}
      <Section className="bg-background" padding="lg">
        <div className="max-w-4xl mx-auto">
          <div className="prose prose-lg prose-stone dark:prose-invert max-w-none">

            {/* Introduction */}
            <div className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">1. Introduction</h2>
              <p className="text-lg leading-relaxed text-muted-foreground">
                ViHi is an at-home beauty &amp; wellness services marketplace operated by Neosenth India Private Limited (&ldquo;Company,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;).
                This page explains how you can request that your ViHi account and associated data be deleted.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground mt-4">
                If you wish to delete your account and the data we hold about you, please follow the steps below.
              </p>
            </div>

            {/* How to Request Deletion - Prominent */}
            <div className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">2. How to Request Account Deletion</h2>
              <p className="text-lg leading-relaxed text-muted-foreground mb-6">
                You can request deletion of your ViHi account and associated data using either of the following methods:
              </p>
              <div className="bg-muted/50 rounded-xl p-6 border border-primary/20">
                <h3 className="text-xl font-semibold mb-4">Method 1: In the ViHi App</h3>
                <ol className="space-y-3 text-lg text-muted-foreground list-decimal list-inside">
                  <li>Open the ViHi mobile application</li>
                  <li>Go to <strong className="text-foreground">Settings</strong></li>
                  <li>Select <strong className="text-foreground">Delete Account</strong></li>
                  <li>Follow the on-screen instructions to confirm</li>
                </ol>
                <h3 className="text-xl font-semibold mb-4 mt-8">Method 2: By Email</h3>
                <ol className="space-y-3 text-lg text-muted-foreground list-decimal list-inside">
                  <li>Send an email to{" "}
                    <a href="mailto:hello@neosenth.com?subject=Delete%20my%20account" className="text-primary hover:underline font-medium">
                      hello@neosenth.com
                    </a>
                  </li>
                  <li>Use the subject line: <strong className="text-foreground">&ldquo;Delete my account&rdquo;</strong></li>
                  <li>Include the email address associated with your ViHi account</li>
                  <li>We will process your request and confirm once deletion is complete</li>
                </ol>
              </div>
            </div>

            {/* Data We Delete */}
            <div className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">3. Data We Delete</h2>
              <p className="text-lg leading-relaxed text-muted-foreground mb-4">
                When you request account deletion, we remove the following data from our active systems:
              </p>
              <ul className="space-y-2 text-lg text-muted-foreground list-none pl-0">
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span><strong className="text-foreground">Account Information:</strong> Name, email address, phone number</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span><strong className="text-foreground">Profile Information:</strong> Profile photo, bio, and for Professionals, your storefront details and service packages</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span><strong className="text-foreground">Takes &amp; Portfolio Content:</strong> Takes (shoppable videos) and portfolio media showcasing a Professional&rsquo;s work</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span><strong className="text-foreground">Booking Information:</strong> Saved addresses and booking history between Clients and Professionals</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span><strong className="text-foreground">Usage Data:</strong> Features used, interaction history</span>
                </li>
              </ul>
            </div>

            {/* Data We May Retain */}
            <div className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">4. Data We May Retain</h2>
              <p className="text-lg leading-relaxed text-muted-foreground mb-4">
                In certain circumstances, we may retain some information as required by law or for legitimate business purposes:
              </p>
              <ul className="space-y-2 text-lg text-muted-foreground list-none pl-0">
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span><strong className="text-foreground">Legal and Regulatory Records:</strong> Information required to comply with legal obligations, resolve disputes, or enforce agreements</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span><strong className="text-foreground">Anonymized or Aggregated Data:</strong> Data that cannot identify you, used for analytics or platform improvement</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span><strong className="text-foreground">Payment Records:</strong> Transaction records as required by tax or financial regulations</span>
                </li>
              </ul>
            </div>

            {/* Retention Period */}
            <div className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">5. Retention Period</h2>
              <p className="text-lg leading-relaxed text-muted-foreground">
                After you request account deletion, your data is removed from our active systems promptly.
                Permanent deletion typically occurs within <strong className="text-foreground">30 days</strong>.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground mt-4">
                Any data we are required to retain for legal or regulatory purposes will be kept only for the minimum period mandated by applicable law.
              </p>
            </div>

            {/* Contact */}
            <div className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">6. Contact Us</h2>
              <p className="text-lg leading-relaxed text-muted-foreground mb-4">
                If you have questions about account deletion or your data, contact us at:
              </p>
              <div className="bg-muted/50 rounded-xl p-6 border">
                <p className="text-lg">
                  <strong>General support:</strong>{" "}
                  <a href="mailto:hello@neosenth.com" className="text-primary hover:underline">
                    hello@neosenth.com
                  </a>
                </p>
              </div>
            </div>

          </div>
        </div>
      </Section>
    </main>
  );
}
