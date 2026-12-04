import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import SpotlightCard from "@/components/SpotlightCard";
import { site } from "@/data/site";

export const metadata = {
  title: "MyPathfinder Privacy Policy",
  description:
    "How SMS Services collects, uses, and protects your information in the MyPathfinder field-operations mobile application, including location and photos. A member of the Pathfinder Group.",
  alternates: {
    canonical: "/privacy-policy/mypathfinder",
  },
};

const LAST_UPDATED = "December 4, 2026";

// App identity, kept in one place so it reads consistently throughout.
const APP_NAME = "MyPathfinder";
const APP_PACKAGE = "com.mypathfinder";

// Data categories shown as highlight cards near the top of the policy.
const dataCards = [
  {
    title: "Account & contact",
    body: "Name, phone number, role, employer/organization, and login credentials used to authenticate riders and field agents within MyPathfinder.",
    icon: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21v-1a6 6 0 016-6h4a6 6 0 016 6v1" />
      </>
    ),
  },
  {
    title: "Location",
    body: "Precise device location for live job tracking, including in the background while the app is closed or not in use, but only during an active assigned job.",
    icon: (
      <>
        <path d="M12 21s-7-5.5-7-11a7 7 0 0114 0c0 5.5-7 11-7 11z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
  },
  {
    title: "Photos & camera",
    body: "Photos captured with the device camera for a field report or when going inactive during duty hours, uploaded and attached to the relevant job.",
    icon: (
      <>
        <path d="M4 7h3l2-2h6l2 2h3a1 1 0 011 1v10a1 1 0 01-1 1H4a1 1 0 01-1-1V8a1 1 0 011-1z" />
        <circle cx="12" cy="13" r="3.5" />
      </>
    ),
  },
];

// Ordered policy sections rendered as an accessible article.
const sections = [
  {
    id: "about-this-app",
    heading: "1. About MyPathfinder",
    body: (
      <>
        <p>
          {APP_NAME} (package <code>{APP_PACKAGE}</code>) is a field-operations
          application used by riders and field agents of {site.name} and its
          clients to receive assigned jobs, share their live location while a job
          is in progress, and submit field reports. This policy explains what the{" "}
          {APP_NAME} app collects, how we use it, and the choices you have. It
          applies specifically to the {APP_NAME} app; our website and other SMS
          Services applications are covered by their own policies.
        </p>
      </>
    ),
  },
  {
    id: "information-we-collect",
    heading: "2. Information We Collect",
    body: (
      <>
        <p>We collect only what the app needs to assign and track field jobs:</p>
        <ul>
          <li>
            <strong>Account &amp; contact:</strong> name, phone number, role, your
            employer/organization, and the credentials used to sign you in.
          </li>
          <li>
            <strong>Location:</strong> your device&apos;s precise location, used
            for live job tracking (see the dedicated section below).
          </li>
          <li>
            <strong>Photos:</strong> photos you capture with the device camera as
            part of a field report or when going inactive during duty hours.
          </li>
          <li>
            <strong>Job data:</strong> the assignments, statuses, reasons, and
            reports you create or update in the app.
          </li>
          <li>
            <strong>Device &amp; diagnostics:</strong> device model, operating
            system, app version, and crash/diagnostic logs that help us keep the
            app secure and stable.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "location",
    heading: "3. Location Data",
    body: (
      <>
        <p>
          {APP_NAME} collects your device&apos;s <strong>precise location</strong>{" "}
          to provide live tracking of a field job, so the control centre and the
          customer can see the rider&apos;s current position and route.
        </p>
        <p>
          With your permission, {APP_NAME} collects location{" "}
          <strong>
            in the background (that is, while the app is closed or not in use)
            but only during an active assigned job.
          </strong>{" "}
          Background location collection <strong>starts when a job begins</strong>{" "}
          and <strong>stops when the job is completed or cancelled</strong>. It is
          never collected outside an active job, and the app is not used to track
          you at other times.
        </p>
        <p>
          Location permission is optional. You can decline it, or revoke it at any
          time in your device settings. The app remains usable, but live job
          tracking will not function without it. Location data is sent to{" "}
          {site.name} and shared only as described in &ldquo;How We Share
          Information&rdquo; below.
        </p>
      </>
    ),
  },
  {
    id: "photos",
    heading: "4. Photos & Camera",
    body: (
      <>
        <p>
          {APP_NAME} requests access to your device camera so field agents can
          capture photos as part of their work, for example a site photo
          attached to a field report, or a photo when going inactive during duty
          hours.
        </p>
        <p>
          These photos are uploaded to {site.name} and attached to the relevant
          job record. Camera access is requested only for this purpose; the app
          does not access your photo library for advertising or any unrelated use.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use",
    heading: "5. How We Use Your Information",
    body: (
      <>
        <p>We use the information we collect to:</p>
        <ul>
          <li>Assign jobs to riders and field agents and manage their status.</li>
          <li>
            Provide live location tracking of an active job to the control centre
            and the customer.
          </li>
          <li>Capture and store field reports, including their photos.</li>
          <li>Authenticate users and secure accounts and job data.</li>
          <li>Send operational notices and respond to support requests.</li>
          <li>Monitor performance, diagnose issues, and improve the app.</li>
          <li>Comply with legal obligations and enforce our terms.</li>
        </ul>
        <p>
          We do <strong>not</strong> sell your personal information, and we do not
          use your location or photos for advertising.
        </p>
      </>
    ),
  },
  {
    id: "sharing",
    heading: "6. How We Share Information",
    body: (
      <>
        <p>
          We share information only as needed to run the service and as permitted
          by law:
        </p>
        <ul>
          <li>
            <strong>Within your organization:</strong> the control centre and
            authorized users who manage and dispatch jobs.
          </li>
          <li>
            <strong>With the customer of an active job:</strong> the rider&apos;s
            live location and route for the duration of that job.
          </li>
          <li>
            <strong>Service providers:</strong> trusted vendors (for example,
            hosting, maps, and crash reporting) who process data on our behalf
            under confidentiality obligations.
          </li>
          <li>
            <strong>Legal and safety:</strong> when required by law, regulation, or
            valid legal process, or to protect the rights and security of our
            users.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "security",
    heading: "7. Data Security",
    body: (
      <p>
        We apply encryption in transit, access controls, monitoring, and
        industry-standard safeguards to protect your information against
        unauthorized access, alteration, or disclosure. No method of transmission
        or storage is completely secure, but we continuously work to protect your
        data and to respond promptly to any incident.
      </p>
    ),
  },
  {
    id: "retention",
    heading: "8. Data Retention",
    body: (
      <p>
        We retain account and job data, including location points and photos
        attached to jobs, for as long as needed to provide the service and
        thereafter as required to meet legal, accounting, or reporting
        obligations. Live location is collected only during an active job; once a
        job ends, no further location is collected. When data is no longer
        required, we delete or anonymize it. Where the app is administered by your
        organization, retention may also be governed by your organization&apos;s
        policies.
      </p>
    ),
  },
  {
    id: "your-rights",
    heading: "9. Your Rights & Choices",
    body: (
      <>
        <p>
          Subject to applicable law, you may request to access, correct, export, or
          delete your personal information, and you may withdraw consent where
          processing is based on consent. You can also:
        </p>
        <ul>
          <li>Manage location, camera, and notification permissions in your device settings.</li>
          <li>Update your profile and account details within the app.</li>
          <li>Contact us to exercise any of your rights.</li>
        </ul>
        <p>
          If your account was created by your employer, please direct certain
          requests to your organization&apos;s administrator.
        </p>
      </>
    ),
  },
  {
    id: "childrens-privacy",
    heading: "10. Children's Privacy",
    body: (
      <p>
        {APP_NAME} is intended for business use by riders and field agents and is
        not directed to children under the age of 13 (or the minimum age required
        in your jurisdiction). We do not knowingly collect personal information
        from children. If you believe a child has provided us information, please
        contact us so we can remove it.
      </p>
    ),
  },
  {
    id: "changes",
    heading: "11. Changes to This Policy",
    body: (
      <p>
        We may update this Privacy Policy from time to time to reflect changes in
        the app or legal requirements. When we make material changes, we will
        update the &ldquo;Last updated&rdquo; date above and, where appropriate,
        provide additional notice. Your continued use of the app after an update
        constitutes acceptance of the revised policy.
      </p>
    ),
  },
];

export default function MyPathfinderPrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="MyPathfinder Privacy Policy"
        subtitle="This policy explains what the MyPathfinder app collects, including location and photos, how we use it, and the choices you have."
      />

      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Intro */}
        <Reveal>
          <p className="text-sm text-gray-500">Last updated: {LAST_UPDATED}</p>
          <p className="mt-5 text-gray-600">
            This Privacy Policy describes how {site.name} (&ldquo;we&rdquo;,
            &ldquo;us&rdquo;, or &ldquo;our&rdquo;), a member of the Pathfinder
            Group, handles information in connection with the {APP_NAME} mobile
            application available on the Google Play Store. By using the app, you
            agree to the practices described here.
          </p>
        </Reveal>

        {/* Data highlight cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {dataCards.map((c, i) => (
            <Reveal key={c.title} delay={i * 100} className="flex">
              <SpotlightCard className="flex flex-1 flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-light to-white shadow-inner">
                  <svg
                    className="h-6 w-6 text-brand"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.6}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {c.icon}
                  </svg>
                </div>
                <h3 className="mt-5 text-base font-semibold text-gray-900">
                  {c.title}
                </h3>
                <p className="mt-2 text-sm text-gray-600">{c.body}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        {/* Policy sections */}
        <div className="mt-16 space-y-12">
          {sections.map((s) => (
            <Reveal key={s.id} as="article" id={s.id} className="scroll-mt-28">
              <h2 className="text-2xl font-bold tracking-tight text-gray-900">
                {s.heading}
              </h2>
              <div className="prose-privacy mt-4 space-y-4 text-gray-600 [&_code]:rounded [&_code]:bg-gray-100 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:text-sm [&_li]:mt-2 [&_strong]:font-semibold [&_strong]:text-gray-800 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-6">
                {s.body}
              </div>
            </Reveal>
          ))}
        </div>

        {/* Contact block */}
        <Reveal className="mt-16">
          <SpotlightCard className="rounded-3xl border border-gray-100 bg-white p-8 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900">Contact Us</h2>
            <p className="mt-3 text-gray-600">
              If you have questions about this Privacy Policy or wish to exercise
              your rights, please reach out:
            </p>
            <address className="mt-5 space-y-2 text-sm not-italic text-gray-600">
              <p>{site.name}</p>
              <p>{site.contact.address}</p>
              <p>
                <a
                  href={`mailto:${site.contact.email}`}
                  className="font-medium text-brand transition-colors hover:text-accent"
                >
                  {site.contact.email}
                </a>
              </p>
              <p>
                <a
                  href={site.contact.phoneHref}
                  className="transition-colors hover:text-brand"
                >
                  {site.contact.phone}
                </a>
              </p>
            </address>
            <Link
              href="/contact"
              className="btn-shine mt-7 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand to-accent px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/25 transition-all hover:gap-3"
            >
              Get in touch <span aria-hidden>→</span>
            </Link>
          </SpotlightCard>
        </Reveal>
      </section>
    </>
  );
}
