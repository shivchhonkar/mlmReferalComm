import Link from "next/link";
import { ArrowRight, BookOpen, Eye, Gem, ShieldCheck, Sprout, TrendingUp } from "lucide-react";
import { CtaBanner, IconBadge, PageHero, SectionHeading, buttonClass, cardClass } from "@/app/_components/PageSections";

const pillars = [
  { Icon: ShieldCheck, title: "Trust", desc: "Clear, verifiable income entries" },
  { Icon: TrendingUp, title: "Growth", desc: "BV compounding via repurchases" },
  { Icon: Gem, title: "Value", desc: "Fair, level-wise distribution" },
];

const values = [
  {
    Icon: Sprout,
    title: "Community first",
    desc: "We empower every member to grow through collaboration and a clear earning structure.",
  },
  {
    Icon: Eye,
    title: "Transparency",
    desc: "Every BV distribution and income calculation is designed to be clear and verifiable.",
  },
];

export default function OurStoryPage() {
  return (
    <div className="min-h-screen bg-sky-50/60">
      <PageHero
        title="Our"
        highlight="Story"
        description="Sambhariya Marketing is built around one idea: make referral rewards transparent and predictable through BV."
        crumbs={[{ label: "About", href: "/about" }, { label: "Our Story" }]}
        aside={
          <ul className="space-y-3">
            {pillars.map(({ Icon, title, desc }, i) => (
              <li key={title} className={`flex items-center gap-4 p-4 ${cardClass}`}>
                <IconBadge Icon={Icon} color={i % 2 ? "emerald" : "sky"} />
                <div>
                  <div className="font-semibold text-[#071c4d]">{title}</div>
                  <div className="text-sm text-[#1c2f5c]">{desc}</div>
                </div>
              </li>
            ))}
          </ul>
        }
      >
        <Link prefetch={false} href="/services" className={buttonClass("primary")}>
          View Services <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link prefetch={false} href="/about/vision" className={buttonClass("outline")}>
          Read Our Vision
        </Link>
      </PageHero>

      <div className="mx-auto max-w-7xl space-y-14 px-4 py-14 sm:px-6 lg:px-8">
        <section className={`mx-auto max-w-4xl overflow-hidden ${cardClass}`}>
          <div className="flex items-center gap-4 bg-[#062a6b] px-6 py-5 sm:px-10">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-600 text-white">
              <BookOpen className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="text-xl! font-semibold! text-white!">How it works</h2>
          </div>
          <div className="space-y-5 p-6 text-base leading-relaxed text-[#1c2f5c] sm:p-10">
            <p className="border-l-4 border-emerald-600 pl-4 text-lg font-semibold text-[#071c4d] sm:text-xl">
              Sambhariya Marketing is built around a simple yet powerful idea: reward community growth using Business
              Volume (BV) so every purchase can contribute to structured, level-wise income.
            </p>
            <p>
              Anyone can join, purchase services, and build a network while the system automatically tracks BV and
              distributes income along the upline.
            </p>
            <p>
              Our goal is to create a sustainable referral ecosystem where trust comes from clarity: users should be
              able to understand how income is calculated and where it is distributed.
            </p>
          </div>
        </section>

        <section>
          <SectionHeading>What we stand for</SectionHeading>
          <div className="mx-auto mt-8 grid max-w-4xl gap-5 md:grid-cols-2">
            {values.map(({ Icon, title, desc }, i) => (
              <div key={title} className={`flex items-start gap-4 p-6 ${cardClass}`}>
                <IconBadge Icon={Icon} color={i % 2 ? "sky" : "emerald"} />
                <div>
                  <h3 className="text-lg! font-semibold! text-[#071c4d]!">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#1c2f5c]">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <CtaBanner
          title="Want to explore services?"
          description="Browse our services and start generating BV."
          primary={{ label: "View Services", href: "/services" }}
          secondary={{ label: "Success Stories", href: "/about/success-stories" }}
        />
      </div>
    </div>
  );
}
