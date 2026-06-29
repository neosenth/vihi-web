import { Metadata } from "next";
import { Section } from "@/components/shared";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of Service for ViHi by Neosenth India Private Limited.",
};

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2 text-lg text-muted-foreground list-none pl-0">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function TermsPage() {
  return (
    <main className="bg-background">
      <Section className="bg-muted/30 border-b" padding="md">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/"
            className="text-sm text-muted-foreground hover:text-primary transition-colors mb-8 inline-block"
          >
            ← Back to Home
          </Link>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
            Terms of Service - ViHi
          </h1>
          <p className="text-lg text-muted-foreground">Last Updated: March 12, 2026</p>
          <p className="text-lg text-muted-foreground">Effective Date: March 12, 2026</p>
        </div>
      </Section>

      <Section className="bg-background" padding="lg">
        <div className="max-w-4xl mx-auto">
          <div className="prose prose-lg prose-stone dark:prose-invert max-w-none">
            <div className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">1. Acceptance of Terms</h2>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Welcome to ViHi, an at-home beauty &amp; wellness services marketplace operated by
                Neosenth India Private Limited (&quot;Company,&quot; &quot;we,&quot; &quot;us,&quot;
                or &quot;our&quot;).
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                By accessing or using the ViHi platform, website, or mobile application
                (collectively, the &quot;Service&quot;), you agree to be bound by these Terms of Service
                (&quot;Terms&quot;).
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                If you do not agree to these Terms, you should not access or use the Service.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                We may update these Terms from time to time. When we make material changes, we will
                update the &quot;Last Updated&quot; date and may notify users through the platform or email.
                Your continued use of the Service after such changes constitutes acceptance of the
                updated Terms.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Your use of ViHi is also subject to our Privacy Policy.
              </p>
            </div>

            <div className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">2. Description of Service</h2>
              <p className="text-lg leading-relaxed text-muted-foreground">
                ViHi is a marketplace that connects customers (&quot;Clients&quot;) with independent
                beauty and wellness professionals (&quot;Professionals&quot;) for at-home beauty
                &amp; wellness services, including hair, makeup, nails, spa, skincare, grooming, and
                bridal services. Service availability is city-based, and ViHi is currently launching
                in Bengaluru, India.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground mb-4">
                The platform may provide features such as:
              </p>
              <BulletList
                items={[
                  "Public Professional storefronts with standardized, fixed-price service packages",
                  "Shoppable short videos (“Takes”) that showcase a Professional's work and may link a bookable package",
                  "Slot-based booking, where a Client picks a Professional, a package, and a time slot for an at-home appointment",
                  "Payment protection, with funds held in escrow and released to the Professional only when the service is completed",
                  "In-platform discovery and recommendations of nearby Professionals",
                  "Payment facilitation through secure third-party providers",
                ]}
              />

              <h3 className="text-xl font-semibold mb-3 mt-8">Platform Role</h3>
              <p className="text-lg leading-relaxed text-muted-foreground">
                ViHi acts solely as a technology platform that facilitates connections and bookings
                between Clients and Professionals. ViHi is not the provider of the beauty &amp;
                wellness services and does not perform them.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Neosenth is not a party to any agreement between users, and we do not guarantee the
                quality, legality, or completion of services booked through the platform.
              </p>

              <h3 className="text-xl font-semibold mb-3 mt-8">Independent Professionals</h3>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Professionals using the platform operate as independent contractors. Nothing in these
                Terms creates an employment, partnership, or agency relationship between Neosenth and
                any user.
              </p>
            </div>

            <div className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">3. User Accounts</h2>
              <h3 className="text-xl font-semibold mb-3 mt-6">3.1 Registration</h3>
              <p className="text-lg leading-relaxed text-muted-foreground mb-4">
                To access certain features of ViHi, you must create an account. You agree to:
              </p>
              <BulletList
                items={[
                  "Provide accurate and complete information",
                  "Maintain and update your information as necessary",
                  "Keep your login credentials secure",
                  "Notify us immediately of any unauthorized use of your account",
                  "Be responsible for activities that occur under your account",
                ]}
              />

              <h3 className="text-xl font-semibold mb-3 mt-8">3.2 Account Types</h3>
              <p className="text-lg leading-relaxed text-muted-foreground mb-4">
                ViHi supports different account roles:
              </p>
              <BulletList
                items={[
                  "Client Account - for customers booking at-home beauty & wellness services",
                  "Professional Account - for independent beauty & wellness professionals offering services through a public storefront",
                ]}
              />
              <p className="text-lg leading-relaxed text-muted-foreground mt-4">
                Users may operate as both a Client and a Professional within the same account.
              </p>

              <h3 className="text-xl font-semibold mb-3 mt-8">3.3 Age Requirement</h3>
              <p className="text-lg leading-relaxed text-muted-foreground">
                You must be at least 18 years old to create an account or use the Service.
              </p>
            </div>

            <div className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">4. User Content, Storefronts, and Takes</h2>
              <h3 className="text-xl font-semibold mb-3 mt-6">4.1 Ownership of Content</h3>
              <p className="text-lg leading-relaxed text-muted-foreground">
                You retain ownership of the content you upload to ViHi, including Takes and other
                videos, images, storefront details, and profile information.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                By uploading content, you grant the Company a non-exclusive, worldwide, royalty-free
                license to host, display, reproduce, distribute, and promote such content for the
                purposes of operating and improving the platform.
              </p>

              <h3 className="text-xl font-semibold mb-3 mt-8">4.2 Content Guidelines</h3>
              <p className="text-lg leading-relaxed text-muted-foreground mb-4">
                You agree that content you upload will not:
              </p>
              <BulletList
                items={[
                  "Contain false or misleading information",
                  "Include sexually explicit or pornographic material",
                  "Promote violence, harassment, discrimination, or hate",
                  "Infringe intellectual property rights of others",
                  "Violate privacy rights of individuals",
                  "Contain malware, viruses, or harmful code",
                  "Include spam or deceptive promotional content",
                  "Impersonate another person or organization",
                ]}
              />

              <h3 className="text-xl font-semibold mb-3 mt-8">4.3 Content Removal</h3>
              <p className="text-lg leading-relaxed text-muted-foreground">
                We reserve the right to remove or restrict any content that violates these Terms or
                may harm users or the platform. Repeated violations may result in suspension or
                termination of your account.
              </p>
            </div>

            <div className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">5. Platform Intellectual Property</h2>
              <p className="text-lg leading-relaxed text-muted-foreground mb-4">
                All intellectual property related to the ViHi platform, including but not limited to:
              </p>
              <BulletList
                items={[
                  "software",
                  "product design",
                  "user interface",
                  "branding and trademarks",
                  "algorithms and technology",
                ]}
              />
              <p className="text-lg leading-relaxed text-muted-foreground mt-4">
                is owned by Neosenth India Private Limited.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Users are granted a limited, non-exclusive, non-transferable license to access and use
                the platform in accordance with these Terms.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                You may not copy, distribute, reverse engineer, or exploit any part of the platform
                without written permission.
              </p>
            </div>

            <div className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">6. Payments and Fees</h2>
              <h3 className="text-xl font-semibold mb-3 mt-6">6.1 Per-Booking Pricing</h3>
              <p className="text-lg leading-relaxed text-muted-foreground">
                ViHi operates on a per-booking pricing model. Professionals offer standardized,
                fixed-price service packages, and the price for a package is shown to you at the time
                of booking. There are no quotes, bids, or negotiation, and there is no subscription
                fee to book services on ViHi.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Any applicable booking or platform fees are disclosed at checkout before you confirm a
                booking.
              </p>

              <h3 className="text-xl font-semibold mb-3 mt-8">6.2 Payment Protection &amp; Escrow</h3>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Payments are collected at the time of booking and processed through secure third-party
                payment providers. Your payment is held in escrow with our payment partner and is
                released to the Professional only after the booked service is completed and confirmed.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Cancellations and refunds are governed by our{" "}
                <Link href="/refund" className="text-primary hover:underline">
                  Refund &amp; Cancellation Policy
                </Link>
                .
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                ViHi does not guarantee payment performance or the successful completion of services
                between users.
              </p>

              <h3 className="text-xl font-semibold mb-3 mt-8">6.3 Payment Disputes</h3>
              <p className="text-lg leading-relaxed text-muted-foreground">
                If a dispute arises regarding payment for a booking, we encourage Clients and
                Professionals to attempt to resolve the issue directly.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Because payment is held in escrow until a booking is completed, most issues can be
                resolved before funds are released. Where necessary, ViHi may assist with mediation or
                continue to hold funds while a dispute is reviewed, as described in our{" "}
                <Link href="/refund" className="text-primary hover:underline">
                  Refund &amp; Cancellation Policy
                </Link>
                .
              </p>
            </div>

            <div className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">7. User Conduct</h2>
              <p className="text-lg leading-relaxed text-muted-foreground mb-4">
                When using ViHi, you agree not to:
              </p>
              <BulletList
                items={[
                  "Violate any applicable laws or regulations",
                  "Impersonate another person or entity",
                  "Harass, threaten, or abuse other users",
                  "Send spam or unsolicited communications",
                  "Upload malicious software or harmful content",
                  "Attempt to gain unauthorized access to our systems",
                  "Interfere with platform functionality",
                  "Scrape, harvest, or collect data from the platform without permission",
                  "Use bots, automation, or scripts to manipulate the platform",
                  "Circumvent platform algorithms or security features",
                  "Create multiple accounts to abuse promotions or services",
                ]}
              />
            </div>

            <div className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">8. Recommendations and Discovery</h2>
              <p className="text-lg leading-relaxed text-muted-foreground">
                ViHi may use automated systems and algorithms to recommend nearby Professionals,
                packages, and Takes based on your location, profile data, and platform activity.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                These recommendations are provided for convenience and do not guarantee outcomes,
                accuracy, availability, or the quality of any service or booking.
              </p>
            </div>

            <div className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">9. Dispute Resolution</h2>
              <h3 className="text-xl font-semibold mb-3 mt-6">9.1 Disputes Between Users</h3>
              <p className="text-lg leading-relaxed text-muted-foreground">
                ViHi is not responsible for disputes between Clients and Professionals.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Users are encouraged to resolve disputes directly. In certain cases, our support team
                may assist in mediation, and refund or cancellation matters are handled in accordance
                with our{" "}
                <Link href="/refund" className="text-primary hover:underline">
                  Refund &amp; Cancellation Policy
                </Link>
                .
              </p>

              <h3 className="text-xl font-semibold mb-3 mt-8">9.2 Disputes With the Company</h3>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Any dispute arising out of these Terms shall first be attempted to be resolved through
                good faith negotiations.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                If unresolved, the dispute shall be settled through arbitration in accordance with the
                Arbitration and Conciliation Act, 1996 (India).
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                The seat of arbitration shall be Bangalore, India and proceedings shall be conducted in
                English.
              </p>
            </div>

            <div className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">10. Disclaimers</h2>
              <p className="text-lg leading-relaxed text-muted-foreground">
                The Service is provided &quot;as is&quot; and &quot;as available.&quot;
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                To the maximum extent permitted by law, the Company disclaims all warranties, express
                or implied.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground mb-4">We do not guarantee:</p>
              <BulletList
                items={[
                  "the quality or accuracy of user content",
                  "the performance, conduct, or reliability of Clients or Professionals",
                  "the quality, safety, or outcome of any service booked through the platform",
                  "uninterrupted or error-free platform operation",
                  "results from automated recommendations or discovery features",
                ]}
              />
            </div>

            <div className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">11. Limitation of Liability</h2>
              <p className="text-lg leading-relaxed text-muted-foreground">
                To the maximum extent permitted by law, Neosenth shall not be liable for any indirect,
                incidental, special, consequential, or punitive damages.
              </p>
            </div>

            <div className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">12. Indemnification</h2>
              <p className="text-lg leading-relaxed text-muted-foreground mb-4">
                You agree to indemnify and hold harmless Neosenth India Private Limited, its directors,
                employees, and affiliates from any claims, damages, liabilities, or expenses arising
                from:
              </p>
              <BulletList
                items={[
                  "your use of the platform",
                  "your violation of these Terms",
                  "infringement of any third-party rights",
                  "disputes between you and other users",
                ]}
              />
            </div>

            <div className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">13. Account Suspension and Termination</h2>
              <p className="text-lg leading-relaxed text-muted-foreground mb-4">
                We may suspend or terminate your account if:
              </p>
              <BulletList
                items={[
                  "you violate these Terms",
                  "your activity poses risk to other users or the platform",
                  "required by law or regulatory authorities",
                ]}
              />
              <p className="text-lg leading-relaxed text-muted-foreground mt-4 mb-4">
                Upon termination:
              </p>
              <BulletList
                items={[
                  "your access to the platform will cease",
                  "your content may be removed",
                  "outstanding disputes or payments may be held until resolved",
                ]}
              />
              <p className="text-lg leading-relaxed text-muted-foreground mt-4">
                Users may also delete their account through account settings.
              </p>
            </div>

            <div className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">14. Force Majeure</h2>
              <p className="text-lg leading-relaxed text-muted-foreground">
                We are not responsible for delays or failures in service caused by events beyond our
                reasonable control, including natural disasters, internet outages, or government
                actions.
              </p>
            </div>

            <div className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">15. Governing Law</h2>
              <p className="text-lg leading-relaxed text-muted-foreground">
                These Terms shall be governed by and interpreted in accordance with the laws of India.
              </p>
            </div>

            <div className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">16. Survival</h2>
              <p className="text-lg leading-relaxed text-muted-foreground mb-4">
                The following provisions shall survive termination of this Agreement:
              </p>
              <BulletList
                items={[
                  "Intellectual Property",
                  "Limitation of Liability",
                  "Indemnification",
                  "Dispute Resolution",
                  "Governing Law",
                ]}
              />
            </div>

            <div className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">17. Contact Us</h2>
              <p className="text-lg leading-relaxed text-muted-foreground mb-4">
                If you have questions about these Terms, please contact us at:
              </p>
              <div className="bg-muted/50 rounded-xl p-6 border">
                <p className="text-lg font-medium">General Support</p>
                <p className="text-lg">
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
