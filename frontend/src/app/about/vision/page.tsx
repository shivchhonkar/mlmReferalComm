import Link from "next/link";
import { ArrowRight, BarChart3, Infinity as InfinityIcon, Lock, Target } from "lucide-react";
import { CtaBanner, IconBadge, PageHero, SectionHeading, buttonClass, cardClass } from "@/app/_components/PageSections";

const pillars = [
  { Icon: InfinityIcon, title: "Unlimited Depth", desc: "Network growth without arbitrary limits" },
  { Icon: BarChart3, title: "Real-Time Updates", desc: "Admin changes reflect instantly" },
  { Icon: Lock, title: "Secure & Fair", desc: "Trustworthy, transparent distribution, with security and fairness at the core" },
];

export default function VisionPage() {
  return (
    <div className="min-h-screen bg-sky-50/60">
      <PageHero
        title="Our"
        highlight="Vision"
        description="Transparent, scalable referral growth — with BV-based income that stays consistent and predictable."
        crumbs={[{ label: "About", href: "/about" }, { label: "Vision" }]}
      >
        <Link prefetch={false} href="/services" className={buttonClass("primary")}>
          Explore Services <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link prefetch={false} href="/about/story" className={buttonClass("outline")}>
          Read Our Story
        </Link>
      </PageHero>

      <div className="mx-auto max-w-7xl space-y-14 px-4 py-14 sm:px-6 lg:px-8">
        <section className={`mx-auto max-w-4xl overflow-hidden ${cardClass}`}>
          <div className="flex items-center gap-4 bg-[#062a6b] px-6 py-5 sm:px-10">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-600 text-white">
              <Target className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="text-xl! font-semibold! text-white!">What we are building</h2>
          </div>
          <div className="space-y-5 p-6 text-base leading-relaxed text-[#1c2f5c] sm:p-10">
            <p className="border-l-4 border-emerald-600 pl-4 text-lg font-semibold text-[#071c4d] sm:text-xl">
              Our vision is a transparent and scalable platform where income calculation is clear, BV-based, and
              consistent across unlimited depth.
            </p>
            <p>
              Admin controls service pricing and BV values, and all pages and calculations reflect those updates
              consistently. This ensures fairness and predictability for every network member.
            </p>
            <p>
              We envision a future where referral marketing is synonymous with trust, transparency, and mutual growth—
              where every participant can see exactly how their efforts contribute to their income and the success of
              their network.
            </p>
          </div>
        </section>

        <section>
          <SectionHeading>What guides us</SectionHeading>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {pillars.map(({ Icon, title, desc }, i) => (
              <div key={title} className={`flex items-start gap-4 p-6 ${cardClass}`}>
                <IconBadge Icon={Icon} color={i % 2 ? "emerald" : "sky"} />
                <div>
                  <h3 className="text-lg! font-semibold! text-[#071c4d]!">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#1c2f5c]">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <CtaBanner
          title="Want to see BV in action?"
          description="Browse services and understand how purchases generate BV and growth."
          primary={{ label: "Explore Services", href: "/services" }}
          secondary={{ label: "Success Stories", href: "/about/success-stories" }}
        />
      </div>
    </div>
  );
}
