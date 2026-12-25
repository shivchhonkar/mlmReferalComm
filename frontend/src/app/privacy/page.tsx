import Link from "next/link";
import { LegalPage, type LegalSection } from "@/app/_components/LegalPage";

const sections: LegalSection[] = [
  {
    id: "introduction",
    title: "Introduction",
    body: (
      <>
        <p>
          Sambhariya Marketing (“we”, “our”, or “us”) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our website, services, referral platform, and related offerings. By using our services, you consent to the practices described in this policy.
        </p>
      </>
    ),
  },
  {
    id: "information-we-collect",
    title: "Information We Collect",
    body: (
      <>
        <p>
          We may collect:
        </p>
        <ul>
          <li><strong>Account data:</strong> name, email, phone, address, and profile details you provide when registering or updating your account.</li>
          <li><strong>Transaction data:</strong> orders, referrals, Business Volume (BV), and payment-related information necessary to operate the platform and distribute commissions.</li>
          <li><strong>Usage data:</strong> IP address, device type, browser, pages visited, and general usage patterns to improve our services and security.</li>
          <li><strong>Communications:</strong> messages you send via contact forms, support, or email, and our responses.</li>
        </ul>
      </>
    ),
  },
  {
    id: "how-we-use-your-information",
    title: "How We Use Your Information",
    body: (
      <>
        <p>
          We use collected information to: provide and maintain our services; process orders and referrals; calculate and distribute BV and commissions; communicate with you; improve our platform and user experience; detect and prevent fraud or abuse; comply with legal obligations; and send relevant updates (you can opt out of marketing communications).
        </p>
      </>
    ),
  },
  {
    id: "cookies-and-similar-technologies",
    title: "Cookies and Similar Technologies",
    body: (
      <>
        <p>
          We use cookies and similar technologies for session management, preferences, analytics, and security. You can control cookies through your browser settings. Disabling certain cookies may affect site functionality.
        </p>
      </>
    ),
  },
  {
    id: "sharing-and-disclosure",
    title: "Sharing and Disclosure",
    body: (
      <>
        <p>
          We may share your information with: service providers (hosting, payment, email) who assist our operations under strict confidentiality; referral and upline/downline members only to the extent necessary for the referral and BV system; and authorities when required by law or to protect our rights and users’ safety. We do not sell your personal information to third parties for marketing.
        </p>
      </>
    ),
  },
  {
    id: "data-security",
    title: "Data Security",
    body: (
      <>
        <p>
          We implement appropriate technical and organizational measures to protect your data against unauthorized access, alteration, disclosure, or destruction. Sensitive data (e.g. passwords) is stored using industry-standard encryption. No method of transmission over the internet is 100% secure; we encourage you to use strong passwords and keep your account details confidential.
        </p>
      </>
    ),
  },
  {
    id: "your-rights",
    title: "Your Rights",
    body: (
      <>
        <p>
          Depending on your jurisdiction, you may have the right to: access, correct, or delete your personal data; restrict or object to certain processing; data portability; and withdraw consent. To exercise these rights or ask questions, contact us using the details below. You may also have the right to lodge a complaint with a supervisory authority.
        </p>
      </>
    ),
  },
  {
    id: "data-retention",
    title: "Data Retention",
    body: (
      <>
        <p>
          We retain your information for as long as your account is active or as needed to provide services, comply with legal obligations, resolve disputes, and enforce our agreements. After account closure or when no longer needed, we will delete or anonymize your data in accordance with our retention policies.
        </p>
      </>
    ),
  },
  {
    id: "childrens-privacy",
    title: "Children’s Privacy",
    body: (
      <>
        <p>
          Our services are not directed to individuals under the age of 18. We do not knowingly collect personal information from children. If you believe we have collected such data, please contact us so we can delete it.
        </p>
      </>
    ),
  },
  {
    id: "changes-to-this-policy",
    title: "Changes to This Policy",
    body: (
      <>
        <p>
          We may update this Privacy Policy from time to time. We will post the revised policy on this page and update the “Last updated” date. Continued use of our services after changes constitutes acceptance of the updated policy. For material changes, we may provide additional notice (e.g. email or in-app notification).
        </p>
      </>
    ),
  },
  {
    id: "contact-us",
    title: "Contact Us",
    body: (
      <>
        <p>
          For privacy-related questions, requests, or complaints, contact us at:{" "}
          <Link prefetch={false} href="/contact" className="font-semibold text-sky-700 hover:underline">
            Contact page
          </Link>{" "}
          or via the email/address provided there. We will respond within a reasonable time.
        </p>
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy"
      highlight="Policy"
      description="How we collect, use and protect your information."
      updated="February 2026"
      sections={sections}
      related={{ label: "Terms of Service", href: "/terms" }}
    />
  );
}
