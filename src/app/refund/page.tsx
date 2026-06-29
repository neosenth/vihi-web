import { Metadata } from "next";
import { Section } from "@/components/shared";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy",
  description:
    "Refund & Cancellation Policy for ViHi by Neosenth India Private Limited — how cancellations, refunds, and disputes work for payment-protected beauty & wellness bookings.",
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

export default function RefundPolicyPage() {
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
            Refund &amp; Cancellation Policy
          </h1>
          <p className="text-lg text-muted-foreground">Last Updated: June 27, 2026</p>
          <p className="text-lg text-muted-foreground">Effective Date: June 27, 2026</p>
        </div>
      </Section>

      <Section className="bg-background" padding="lg">
        <div className="max-w-4xl mx-auto">
          <div className="prose prose-lg prose-stone dark:prose-invert max-w-none">
            {/* Intro */}
            <div className="mb-12">
              <p className="text-lg leading-relaxed text-muted-foreground">
                This Refund &amp; Cancellation Policy explains how cancellations, refunds, and
                disputes are handled when you book beauty &amp; wellness services through ViHi,
                operated by Neosenth India Private Limited (&quot;ViHi,&quot; &quot;we,&quot;
                &quot;us,&quot; or &quot;our&quot;). It should be read together with our{" "}
                <Link href="/terms" className="text-primary hover:underline">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link href="/privacy" className="text-primary hover:underline">
                  Privacy Policy
                </Link>
                .
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                ViHi is a marketplace that connects clients (&quot;Clients&quot;) with independent
                beauty and wellness professionals (&quot;Professionals&quot;). ViHi is not the
                provider of the services and does not perform them.
              </p>
            </div>

            {/* 1. Payment protection */}
            <div className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">1. How Payment Protection Works</h2>
              <p className="text-lg leading-relaxed text-muted-foreground mb-4">
                When you book and pay through ViHi, your payment is collected at the time of booking
                and held securely by our regulated payment partner. Funds are not released to the
                Professional until the booking is completed and confirmed.
              </p>
              <BulletList
                items={[
                  "Your payment is held in escrow with our payment partner after booking.",
                  "Funds are released to the Professional only after the service is marked complete and confirmed.",
                  "If a booking is eligible for a refund under this policy, the held amount is returned to your original payment method.",
                ]}
              />
            </div>

            {/* 2. Cancellations by clients */}
            <div className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">2. Cancellations by Clients</h2>
              <p className="text-lg leading-relaxed text-muted-foreground mb-4">
                You can cancel an eligible booking from within the ViHi app. The refund you receive
                depends on how close the cancellation is to the scheduled service time. Any specific
                cancellation window for a booking will be shown to you at the time of booking and
                takes precedence over the general guidance below.
              </p>
              <BulletList
                items={[
                  "Free cancellation: cancel at least 24 hours before the scheduled start time for a full refund.",
                  "Partial cancellation: cancel between 24 and 4 hours before the start time for a refund of the service amount minus any non-recoverable costs already incurred by the Professional.",
                  "Late cancellation: cancellations within 4 hours of the start time may not be eligible for a refund of the service amount.",
                  "Client no-show: if you are not available at the scheduled time and location, the booking may be treated as completed and is non-refundable.",
                ]}
              />
              <p className="text-lg leading-relaxed text-muted-foreground mt-4">
                Non-refundable booking or platform fees, where applicable, are disclosed at checkout.
              </p>
            </div>

            {/* 3. Cancellations / no-shows by professionals */}
            <div className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                3. Cancellations or No-Shows by Professionals
              </h2>
              <p className="text-lg leading-relaxed text-muted-foreground mb-4">
                If a Professional cancels a confirmed booking, fails to arrive, or is unable to
                provide the booked service, you are entitled to a full refund of the amount held,
                including any booking or platform fees.
              </p>
              <BulletList
                items={[
                  "You receive a full refund to your original payment method.",
                  "Where possible, ViHi will help you find an alternative Professional for the same service.",
                  "Repeated cancellations or no-shows by a Professional may result in removal from the platform.",
                ]}
              />
            </div>

            {/* 4. Service not as described / quality issues */}
            <div className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                4. Service Not Delivered or Not as Described
              </h2>
              <p className="text-lg leading-relaxed text-muted-foreground mb-4">
                If a service is not delivered, is incomplete, or is materially different from what was
                agreed at booking, you can raise a concern before the payment is released. Please
                report the issue within 24 hours of the scheduled service time so the held payment can
                be reviewed.
              </p>
              <BulletList
                items={[
                  "Raise the issue in-app via your booking, or email us, within 24 hours of the scheduled service.",
                  "ViHi may pause release of the held payment while the issue is reviewed.",
                  "Outcomes may include a full refund, a partial refund, or release to the Professional, based on the evidence from both sides.",
                ]}
              />
            </div>

            {/* 5. Non-refundable situations */}
            <div className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">5. Non-Refundable Situations</h2>
              <p className="text-lg leading-relaxed text-muted-foreground mb-4">
                Refunds are generally not available where:
              </p>
              <BulletList
                items={[
                  "The service was completed as agreed and confirmed.",
                  "You did not show up for a scheduled booking (client no-show).",
                  "You cancelled outside the eligible cancellation window.",
                  "A dissatisfaction claim is raised after the standard reporting window without valid supporting reasons.",
                ]}
              />
            </div>

            {/* 6. Refund method and timeline */}
            <div className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">6. Refund Method &amp; Timeline</h2>
              <BulletList
                items={[
                  "Approved refunds are issued to your original payment method via our payment partner.",
                  "Refunds are typically processed within 5–7 business days after approval, though your bank or provider may take additional time to reflect the credit.",
                  "We do not issue cash refunds; refunds follow the original payment route.",
                ]}
              />
            </div>

            {/* 7. Disputes */}
            <div className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">7. Disputes</h2>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Because ViHi holds payment until a booking is completed, most issues can be resolved
                before funds are released. If you and the Professional cannot agree, ViHi will review
                the booking details, communications, and any evidence provided, and make a reasonable
                determination. ViHi&apos;s decision on the release or refund of held funds is final
                for amounts processed through the platform.
              </p>
            </div>

            {/* 8. How to request */}
            <div className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">8. How to Request a Refund</h2>
              <p className="text-lg leading-relaxed text-muted-foreground mb-4">
                You can request a refund or cancellation in two ways:
              </p>
              <BulletList
                items={[
                  "In the ViHi app: open the booking and choose Cancel or Report an issue.",
                  "By email: contact support@neosenth.com with your booking ID and a short description.",
                ]}
              />
            </div>

            {/* 9. Changes */}
            <div className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">9. Changes to This Policy</h2>
              <p className="text-lg leading-relaxed text-muted-foreground">
                We may update this policy from time to time. When we make material changes, we will
                update the &quot;Last Updated&quot; date above and, where appropriate, notify you
                through the app or by email. The cancellation terms shown at the time of your booking
                apply to that booking.
              </p>
            </div>

            {/* 10. Contact */}
            <div className="mb-4">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">10. Contact Us</h2>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Questions about refunds or cancellations? Email{" "}
                <a href="mailto:support@neosenth.com" className="text-primary hover:underline">
                  support@neosenth.com
                </a>{" "}
                or visit our{" "}
                <Link href="/contact" className="text-primary hover:underline">
                  Contact
                </Link>{" "}
                page. Neosenth India Private Limited, Bengaluru, India.
              </p>
            </div>
          </div>
        </div>
      </Section>
    </main>
  );
}
