import { Metadata } from "next";
import { Section } from "@/components/shared";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for ViHi by Neosenth. Learn how we collect, use, and protect your personal information.",
};

export default function PrivacyPage() {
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
            Privacy Policy – ViHi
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
                ViHi is a beauty &amp; wellness services marketplace operated by Neosenth India Private Limited (&ldquo;Company,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;).
                ViHi connects clients (&ldquo;Clients&rdquo;) with independent beauty and wellness professionals (&ldquo;Professionals&rdquo;) for at-home and salon services. Professionals showcase their work through video portfolios (&ldquo;Takes&rdquo;) and offer fixed-price service packages that Clients can book at a chosen time slot.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use the ViHi mobile application, website, or related services (collectively, the &ldquo;Service&rdquo;).
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                By using ViHi, you agree to the practices described in this Privacy Policy. If you do not agree with the policy, please do not use the Service.
              </p>
            </div>

            {/* Information We Collect */}
            <div className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">2. Information We Collect</h2>
              
              <h3 className="text-xl font-semibold mb-3 mt-6">2.1 Information You Provide</h3>
              <p className="text-lg leading-relaxed text-muted-foreground mb-4">
                When you create an account or interact with the platform, we may collect the following information:
              </p>
              <ul className="space-y-2 text-lg text-muted-foreground list-none pl-0">
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span><strong className="text-foreground">Account Information:</strong> Name, email address, phone number, password</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span><strong className="text-foreground">Profile Information:</strong> Profile photo, bio and description, services offered, service packages and pricing, and portfolio or external links</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span><strong className="text-foreground">Portfolio &amp; Video Content:</strong> Takes (shoppable short videos showcasing a Professional&rsquo;s work), portfolio images, and other media you upload</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span><strong className="text-foreground">Booking &amp; Address Information:</strong> Service addresses, location details, and the bookings you make or accept</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span><strong className="text-foreground">Payment Information:</strong> When you book and pay for services or receive payouts through the platform, billing details may be collected and processed through third-party payment providers. Your payment for a booking is held in escrow and released to the Professional only when the service is completed. We do not store full credit card information on our servers.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span><strong className="text-foreground">User Communications:</strong> Messages between users, customer support requests, feedback and survey responses</span>
                </li>
              </ul>

              <h3 className="text-xl font-semibold mb-3 mt-8">2.2 Information Collected Automatically</h3>
              <p className="text-lg leading-relaxed text-muted-foreground mb-4">
                When you use the ViHi app, we may automatically collect certain information, including:
              </p>
              <ul className="space-y-2 text-lg text-muted-foreground list-none pl-0">
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span><strong className="text-foreground">Device Information:</strong> Device model, operating system version, unique device identifiers, mobile network information</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span><strong className="text-foreground">Usage Information:</strong> Features used, pages or screens viewed, time spent in the app, interaction events</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span><strong className="text-foreground">Log Information:</strong> IP address, date and time of access, referring pages or links</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span><strong className="text-foreground">Location Information:</strong> With your permission, precise device location, or approximate location derived from your IP address or the city you select. See Section 4 for how we use location data.</span>
                </li>
              </ul>

              <h3 className="text-xl font-semibold mb-3 mt-8">2.3 Permissions and Device Features</h3>
              <p className="text-lg leading-relaxed text-muted-foreground mb-4">
                Depending on your device and how you use the app, ViHi may request access to certain device features, including:
              </p>
              <ul className="space-y-2 text-lg text-muted-foreground list-none pl-0">
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span><strong className="text-foreground">Location:</strong> Used to determine serviceable areas, find Professionals near you, and enable at-home booking. See Section 4 for details.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span><strong className="text-foreground">Camera:</strong> Used for recording and uploading portfolio videos (Takes) and profile media.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span><strong className="text-foreground">Microphone:</strong> Used for recording audio within videos.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span><strong className="text-foreground">Photo / Media Library:</strong> Used to upload videos or profile images from your device.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span><strong className="text-foreground">Notifications:</strong> Used to send booking updates, reminders, and activity alerts.</span>
                </li>
              </ul>
              <p className="text-lg leading-relaxed text-muted-foreground mt-4">
                You can manage these permissions in your device settings.
              </p>
            </div>

            {/* How We Use Your Information */}
            <div className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">3. How We Use Your Information</h2>
              <p className="text-lg leading-relaxed text-muted-foreground mb-4">
                We use collected information to:
              </p>
              <ul className="space-y-2 text-lg text-muted-foreground list-none pl-0">
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span>Provide and operate the ViHi platform</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span>Create and manage user accounts</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span>Enable discovery of Professionals and their service packages through their video portfolios (Takes)</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span>Determine serviceable areas and match Clients with nearby Professionals</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span>Process bookings, slot scheduling, and at-home service delivery</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span>Facilitate communication between Clients and Professionals</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span>Process payments, hold funds in escrow, and release payouts on completion</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span>Send service notifications and important updates</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span>Improve platform features and user experience</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span>Detect fraud, abuse, or security risks</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span>Comply with legal requirements</span>
                </li>
              </ul>
            </div>

            {/* Location & Geolocation Data */}
            <div className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">4. Location &amp; Geolocation Data</h2>
              <p className="text-lg leading-relaxed text-muted-foreground mb-4">
                ViHi is a location-based marketplace for at-home and salon services. To connect you with
                the right Professionals, we use location information collected with your permission or
                derived from the city you select and your device&rsquo;s network details.
              </p>

              <h3 className="text-xl font-semibold mb-3 mt-6">4.1 How We Collect Location</h3>
              <p className="text-lg leading-relaxed text-muted-foreground mb-4">
                Depending on the permissions you grant, we may collect:
              </p>
              <ul className="space-y-2 text-lg text-muted-foreground list-none pl-0">
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span><strong className="text-foreground">Precise location:</strong> Your device&rsquo;s GPS-based location, when you allow location access, to pinpoint your service area and address.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span><strong className="text-foreground">Approximate location:</strong> A general location derived from your IP address or the city you select within the app.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span><strong className="text-foreground">Service addresses:</strong> Addresses you save or enter when booking an at-home service.</span>
                </li>
              </ul>

              <h3 className="text-xl font-semibold mb-3 mt-6">4.2 How We Use Location</h3>
              <p className="text-lg leading-relaxed text-muted-foreground mb-4">
                We use location information to:
              </p>
              <ul className="space-y-2 text-lg text-muted-foreground list-none pl-0">
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span>Determine whether your area is currently serviceable.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span>Find and rank Professionals near you, including the distance to your location and whether you fall within a Professional&rsquo;s service radius.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span>Enable at-home booking and share the service address with the assigned Professional so they can reach you.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span>Improve discovery, recommendations, and the overall accuracy of our serviceability map.</span>
                </li>
              </ul>

              <h3 className="text-xl font-semibold mb-3 mt-6">4.3 Your Choices</h3>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Granting precise location access is optional. You can use the app by selecting a city or
                entering an address manually, and you can change or revoke location permissions at any
                time in your device settings. If location is unavailable, some features — such as
                finding nearby Professionals or confirming serviceability — may be limited.
              </p>
            </div>

            {/* Video & Portfolio Content */}
            <div className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">5. Video &amp; Portfolio Content</h2>

              <h3 className="text-xl font-semibold mb-3 mt-6">5.1 Storage and Security</h3>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Portfolio videos (Takes) and other media uploaded to ViHi are stored using secure cloud infrastructure and protected with encryption and access control measures.
              </p>

              <h3 className="text-xl font-semibold mb-3 mt-6">5.2 Visibility Controls</h3>
              <p className="text-lg leading-relaxed text-muted-foreground mb-4">
                Professionals may control who can view their portfolio content. Available visibility options may include:
              </p>
              <ul className="space-y-2 text-lg text-muted-foreground list-none pl-0">
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span><strong className="text-foreground">Public</strong> – visible to Clients on the Professional&rsquo;s storefront and in discovery</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span><strong className="text-foreground">Private</strong> – visible only to the Professional</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span><strong className="text-foreground">Unlisted</strong> – accessible only via direct link</span>
                </li>
              </ul>
              <p className="text-lg leading-relaxed text-muted-foreground mt-4">
                Content shared publicly may be viewed or shared by other users.
              </p>

              <h3 className="text-xl font-semibold mb-3 mt-6">5.3 Content Retention</h3>
              <p className="text-lg leading-relaxed text-muted-foreground mb-4">
                Video content is stored while your account remains active.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground mb-4">
                If you delete your account:
              </p>
              <ul className="space-y-2 text-lg text-muted-foreground list-none pl-0">
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span>Video content is removed from active systems</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span>Permanent deletion typically occurs within 30 days</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span>Users may delete individual videos at any time.</span>
                </li>
              </ul>
            </div>

            {/* How We Share Information */}
            <div className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">6. How We Share Information</h2>
              <p className="text-lg leading-relaxed text-muted-foreground mb-4">
                We may share information in the following circumstances:
              </p>
              <ul className="space-y-2 text-lg text-muted-foreground list-none pl-0">
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span><strong className="text-foreground">With Other Users:</strong> A Professional&rsquo;s profile, service packages, and portfolio videos (Takes) are visible to Clients to enable discovery and booking. When a booking is made, relevant details such as the service address and contact information are shared between the Client and the assigned Professional so the service can be delivered.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span><strong className="text-foreground">Service Providers:</strong> We may work with trusted service providers that help operate the platform, such as cloud hosting providers, payment processors, analytics providers, and customer support services. These partners are only allowed to process information on our behalf.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span><strong className="text-foreground">Legal Compliance:</strong> We may disclose information if required to comply with legal obligations, respond to lawful government requests, or protect the rights, safety, or integrity of our platform.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span><strong className="text-foreground">Business Transfers:</strong> In the event of a merger, acquisition, or asset transfer, user information may be transferred as part of the business transaction.</span>
                </li>
              </ul>
              <p className="text-lg leading-relaxed text-muted-foreground mt-4 font-medium">
                We do not sell personal information to third parties.
              </p>
            </div>

            {/* Automated Recommendations */}
            <div className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">7. Automated Recommendations</h2>
              <p className="text-lg leading-relaxed text-muted-foreground">
                ViHi may use automated systems or algorithms to recommend Professionals, service packages, and Takes based on your location, profile information, services, and platform activity.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground mt-4">
                These systems are designed to assist discovery and do not make legally binding decisions.
              </p>
            </div>

            {/* Data Retention */}
            <div className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">8. Data Retention</h2>
              <p className="text-lg leading-relaxed text-muted-foreground mb-4">
                We retain personal data only as long as necessary to:
              </p>
              <ul className="space-y-2 text-lg text-muted-foreground list-none pl-0">
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span>Provide services to users</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span>Maintain accounts</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span>Meet legal and regulatory requirements</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span>Resolve disputes and enforce agreements</span>
                </li>
              </ul>
              <p className="text-lg leading-relaxed text-muted-foreground mt-4">
                When data is no longer required, it may be deleted or anonymized.
              </p>
            </div>

            {/* Security */}
            <div className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">9. Security</h2>
              <p className="text-lg leading-relaxed text-muted-foreground mb-4">
                We implement reasonable safeguards to protect user information, including:
              </p>
              <ul className="space-y-2 text-lg text-muted-foreground list-none pl-0">
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span>Encryption of data in transit and at rest</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span>Secure infrastructure and authentication systems</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span>Access controls for internal systems</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span>Monitoring and security assessments</span>
                </li>
              </ul>
              <p className="text-lg leading-relaxed text-muted-foreground mt-4">
                Despite our efforts, no system can guarantee absolute security.
              </p>
            </div>

            {/* International Data Transfers */}
            <div className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">10. International Data Transfers</h2>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Your information may be processed in countries other than your own.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground mt-4">
                Where applicable, we take appropriate safeguards to ensure personal data remains protected during international transfers.
              </p>
            </div>

            {/* Your Privacy Rights */}
            <div className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">11. Your Privacy Rights</h2>
              <p className="text-lg leading-relaxed text-muted-foreground mb-4">
                Depending on your location, you may have rights regarding your personal information, including:
              </p>
              <ul className="space-y-2 text-lg text-muted-foreground list-none pl-0">
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span>Accessing the data we hold about you</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span>Requesting correction of inaccurate data</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span>Requesting deletion of your data</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span>Objecting to certain types of processing</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span>Requesting a copy of your data</span>
                </li>
              </ul>
              <p className="text-lg leading-relaxed text-muted-foreground mt-4">
                To request deletion of your account and associated data, visit our{" "}
                <Link href="/delete-account" className="text-primary hover:underline font-medium">
                  Delete Account
                </Link>{" "}
                page. Other requests can be submitted using the contact information below.
              </p>
            </div>

            {/* Children's Privacy */}
            <div className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">12. Children&apos;s Privacy</h2>
              <p className="text-lg leading-relaxed text-muted-foreground">
                ViHi is intended for users 18 years of age or older.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground mt-4">
                We do not knowingly collect personal information from individuals under 18. If we learn that such information has been collected, we will take steps to delete it promptly.
              </p>
            </div>

            {/* Changes */}
            <div className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">13. Changes to This Policy</h2>
              <p className="text-lg leading-relaxed text-muted-foreground">
                We may update this Privacy Policy from time to time to reflect service improvements or legal requirements.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground mt-4">
                If changes are significant, we may notify users through the app or email.
              </p>
            </div>

            {/* Contact */}
            <div className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">14. Contact Us</h2>
              <p className="text-lg leading-relaxed text-muted-foreground mb-4">
                If you have questions about this Privacy Policy or your data, you can contact us at:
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
