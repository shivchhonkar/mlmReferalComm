import Link from "next/link";
import { ArrowRight, Infinity, Lock, Network, Repeat, ShoppingBag, Zap } from "lucide-react";
import { CtaBanner, IconBadge, PageHero, SectionHeading, buttonClass, cardClass } from "@/app/_components/PageSections";

const steps = [
  {
    Icon: ShoppingBag,
    title: "Every service has a BV value",
    desc: "Income is calculated from Business Volume (BV).",
  },
  {
    Icon: Repeat,
    title: "Repurchases generate BV again",
    desc: "Compounding your earnings over time.",
  },
  {
    Icon: Network,
    title: "Income is distributed fairly",
    desc: "Our system tracks each transaction and distributes income across your network.",
  },
];

// Bar widths are relative to Level 1.
const levels = [
  { level: "Level 1", value: "10% of BV", width: "100%" },
  { level: "Level 2", value: "5% of BV", width: "50%" },
  { level: "Level 3", value: "2.5% of BV", width: "25%" },
  { level: "Level 4", value: "1.25% of BV", width: "12.5%" },
  { level: "Level 5+", value: "50% of previous", width: "6.25%" },
];

const benefits = [
  { Icon: Infinity, title: "Unlimited Depth", desc: "No limits on network growth potential." },
  { Icon: Lock, title: "100% Transparent", desc: "Every BV transaction is visible and verifiable." },
  { Icon: Zap, title: "Instant Distribution", desc: "Automated income calculation and distribution." },
];

export default function BusinessOpportunityPage() {
  return (
    <div className="min-h-screen bg-sky-50/60">
      <PageHero
        title="Business"
        highlight="Opportunity"
        description={
          <>
            Build a sustainable income stream through our transparent{" "}
            <strong className="font-semibold text-[#071c4d]">Business Volume (BV)</strong> system—simple,
            trackable, and scalable.
          </>
        }
        crumbs={[{ label: "Opportunity" }]}
      >
        <Link prefetch={false} href="/register" className={buttonClass("primary")}>
          Start Earning <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link prefetch={false} href="/dashboard" className={buttonClass("outline")}>
          Track Referrals &amp; BV
        </Link>
      </PageHero>

      <div className="mx-auto max-w-7xl space-y-14 px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <section>
            <h2 className="text-2xl! font-bold! text-[#071c4d]! sm:text-3xl!">
              How it <span className="text-emerald-600">works</span>
            </h2>
            <ol className="mt-6 space-y-4">
              {steps.map(({ Icon, title, desc }, i) => (
                <li key={title} className={`flex items-center gap-4 p-5 ${cardClass}`}>
                  <IconBadge Icon={Icon} color={i % 2 ? "emerald" : "sky"} />
                  <div>
                    <h3 className="text-base! font-bold! text-[#071c4d]!">
                      {i + 1}. {title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#1c2f5c]">{desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="overflow-hidden rounded-3xl bg-[#062a6b] shadow-xl shadow-sky-900/10 ring-1 ring-sky-100">
            <div className="px-6 py-5">
              <h2 className="text-xl! font-semibold! text-white!">Commission structure</h2>
              <p className="mt-1 text-sm text-sky-100">
                Level-wise commission distributed as a decreasing percentage of BV.
              </p>
            </div>
            <div className="rounded-t-3xl bg-white p-6">
              <ul className="space-y-5">
                {levels.map(({ level, value, width }) => (
                  <li key={level}>
                    <div className="flex items-center justify-between text-[#071c4d]">
                      <span className="font-medium">{level}</span>
                      <span className="font-bold">{value}</span>
                    </div>
                    <div className="mt-2 h-2 rounded-full bg-sky-100" aria-hidden="true">
                      <div className="h-2 rounded-full bg-emerald-600" style={{ width }} />
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-sky-100 pt-4 text-xs text-[#1c2f5c]">
                Note: percentages are illustrative; actual rates follow the platform&apos;s current distribution rules.
              </p>
            </div>
          </section>
        </div>

        <section>
          <SectionHeading>
            Built for <span className="text-emerald-600">growth</span>
          </SectionHeading>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {benefits.map(({ Icon, title, desc }, i) => (
              <div key={title} className={`p-6 ${cardClass}`}>
                <IconBadge Icon={Icon} color={i % 2 ? "emerald" : "sky"} />
                <h3 className="mt-5 text-lg! font-bold! text-[#071c4d]!">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#1c2f5c]">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        <CtaBanner
          title="Request details"
          description="Contact us for the complete plan, BV rules, and commission breakdown."
          primary={{ label: "Contact Us", href: "/contact" }}
          secondary={{ label: "Create Account", href: "/register" }}
        />
      </div>
    </div>
  );
}
