import Link from "next/link";
import { LegalPage, type LegalSection } from "@/app/_components/LegalPage";

const sections: LegalSection[] = [
  {
    id: "acceptance-of-terms",
    title: "Acceptance of Terms",
    body: (
      <>
        <p>
          By accessing or using the Sambhariya Marketing website, services, referral platform, and related features (collectively, the “Platform”), you agree to be bound by these Terms of Service (“Terms”). If you do not agree, do not use the Platform. We may update these Terms from time to time; continued use after changes constitutes acceptance. Please review this page periodically.
        </p>
      </>
    ),
  },
  {
    id: "use-of-the-platform",
    title: "Use of the Platform",
    body: (
      <>
        <p>
          You may use the Platform only for lawful purposes and in accordance with these Terms. You agree not to: violate any applicable laws or regulations; infringe others’ intellectual property or privacy; transmit malware or harmful code; attempt to gain unauthorized access to our systems or other users’ accounts; manipulate referrals, Business Volume (BV), or commissions; use automated scripts or scrapers without permission; or use the Platform for any fraudulent or abusive purpose. We reserve the right to suspend or terminate accounts that violate these terms.
        </p>
      </>
    ),
  },
  {
    id: "accounts-and-registration",
    title: "Accounts and Registration",
    body: (
      <>
        <p>
          To access certain features (e.g. referrals, BV tracking, seller or admin roles), you must register and maintain an account. You agree to provide accurate, current information and to update it as needed. You are responsible for keeping your password confidential and for all activity under your account. Notify us immediately of any unauthorized use.
        </p>
      </>
    ),
  },
  {
    id: "referrals-and-business-volume-bv",
    title: "Referrals and Business Volume (BV)",
    body: (
      <>
        <p>
          Our Platform operates a referral and BV-based commission system. BV rules, commission rates, and distribution logic are defined by the platform and may be updated by administrators. You agree to comply with the then-current BV and referral policies. Eligibility for commissions may depend on account status, order completion, and policy compliance. We do not guarantee any specific level of income; results depend on your efforts and network activity.
        </p>
      </>
    ),
  },
  {
    id: "orders-payments-and-refunds",
    title: "Orders, Payments, and Refunds",
    body: (
      <>
        <p>
          Orders placed through the Platform are subject to product/service availability and our (or the seller’s) acceptance. Prices and payment terms are as displayed at the time of order. Refund and cancellation policies are as stated on the relevant product or service pages or in separate policies. We are not responsible for disputes between users and third-party sellers beyond what is stated in our policies.
        </p>
      </>
    ),
  },
  {
    id: "conduct-and-prohibited-activities",
    title: "Conduct and Prohibited Activities",
    body: (
      <>
        <p>
          You must not harass, defame, or harm other users or our staff. Spam, false claims about earnings, or misleading recruitment practices are prohibited. You must not circumvent platform controls or attempt to manipulate rankings, BV, or commission calculations. We may remove content and suspend or terminate accounts for conduct that we determine violates these Terms or is harmful to the community.
        </p>
      </>
    ),
  },
  {
    id: "intellectual-property",
    title: "Intellectual Property",
    body: (
      <>
        <p>
          The Platform and its content, design, logos, and software are owned by Sambhariya Marketing or our licensors and are protected by intellectual property laws. You may not copy, modify, distribute, or create derivative works without our prior written consent. You retain rights to content you submit; by submitting, you grant us a non-exclusive, royalty-free license to use, display, and process such content in connection with the Platform.
        </p>
      </>
    ),
  },
  {
    id: "disclaimers",
    title: "Disclaimers",
    body: (
      <>
        <p>
          The Platform is provided “as is” and “as available.” We disclaim all warranties, express or implied, including merchantability and fitness for a particular purpose. We do not warrant that the Platform will be uninterrupted, error-free, or free of harmful components. Use of the Platform and any reliance on content or referrals is at your own risk.
        </p>
      </>
    ),
  },
  {
    id: "limitation-of-liability",
    title: "Limitation of Liability",
    body: (
      <>
        <p>
          To the maximum extent permitted by law, Sambhariya Marketing and its affiliates, officers, and employees shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits, data, or goodwill, arising from your use or inability to use the Platform, referrals, BV, or commissions. Our total liability for any claims related to the Platform shall not exceed the amount you paid us in the twelve (12) months preceding the claim (or one hundred Indian Rupees if no payment was made). Some jurisdictions do not allow certain limitations; in such cases, our liability is limited to the fullest extent permitted by law.
        </p>
      </>
    ),
  },
  {
    id: "termination",
    title: "Termination",
    body: (
      <>
        <p>
          We may suspend or terminate your access to the Platform at any time, with or without cause or notice, including for violation of these Terms. You may close your account by contacting us or through account settings where available. Upon termination, your right to use the Platform ceases. Provisions that by their nature should survive (e.g. disclaimers, limitation of liability, dispute resolution) will survive termination.
        </p>
      </>
    ),
  },
  {
    id: "governing-law-and-disputes",
    title: "Governing Law and Disputes",
    body: (
      <>
        <p>
          These Terms are governed by the laws of India. Any dispute arising out of or relating to these Terms or the Platform shall be subject to the exclusive jurisdiction of the courts in India. You agree to attempt to resolve disputes in good faith before resorting to legal action.
        </p>
      </>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    body: (
      <>
        <p>
          For questions about these Terms, please contact us via our{" "}
          <Link prefetch={false} href="/contact" className="font-semibold text-sky-700 hover:underline">
            Contact page
          </Link>{" "}
          or the email/address provided there.
        </p>
      </>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of"
      highlight="Service"
      description="The rules for using the Sambhariya Marketing platform."
      updated="February 2026"
      sections={sections}
      related={{ label: "Privacy Policy", href: "/privacy" }}
    />
  );
}
