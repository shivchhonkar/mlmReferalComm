import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  ChartNoAxesColumnIncreasing,
  ChevronRight,
  Gauge,
  GraduationCap,
  House,
  ShieldCheck,
  TrendingUp,
  Users,
} from "lucide-react";

const highlights = [
  { Icon: ShieldCheck, title: "Trusted", desc: "Verified listings" },
  { Icon: Users, title: "Community", desc: "Referral network" },
  { Icon: ChartNoAxesColumnIncreasing, title: "Earnings", desc: "Track commissions" },
];

const categories = [
  { Icon: House, title: "Home Services", value: "1,250+ providers", width: "67%" },
  { Icon: GraduationCap, title: "Education & Coaching", value: "480+ providers", width: "40%" },
  { Icon: BriefcaseBusiness, title: "Business Solutions", value: "760+ providers", width: "52%" },
];

export default function LandingHero() {
  return (
    <section className="relative overflow-hidden">
      {/* Leaf accent */}
      <svg viewBox="0 0 40 120" className="pointer-events-none absolute left-0 top-4 hidden h-32 fill-emerald-500/25 2xl:block" aria-hidden="true">
        <path d="M0 0C16 10 14 34 0 44Z" />
        <path d="M0 62C4 34 20 24 34 24C36 46 20 62 0 66Z" />
        <path d="M0 112C2 84 20 68 40 68C38 94 22 110 0 112Z" />
      </svg>

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <h2 className="text-3xl! font-bold! leading-tight! tracking-tight text-[#071c4d]! sm:text-4xl!">
            Grow your business with{" "}
            <span className="text-emerald-600 sm:block">referrals &amp; trusted services.</span>
          </h2>

          <div className="mt-5 max-w-xl space-y-4 text-base leading-relaxed text-[#1c2f5c]">
            <p>
              Sambhariya Marketing helps you list services, build a referral network, and earn
              commission on every successful referral—simple, transparent, and scalable.
            </p>
            <p>
              Instead of spending heavily on marketing, you can grow your business through trusted
              recommendations from people who share your services with others.
            </p>
            <p>
              Anyone can join the platform, refer services, and earn a commission whenever a
              referral turns into a successful deal. The process is easy and transparent—service
              providers get more leads, and referrers get rewarded for connecting the right people.
              It&apos;s a smart and scalable way to grow business together.
            </p>
          </div>

          <div className="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-6">
            <Link
              prefetch={false}
              href="/register"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-sky-600 px-7 py-3 text-sm font-semibold text-white shadow-md shadow-sky-600/25 transition hover:bg-sky-700"
            >
              Become an Affiliate <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              prefetch={false}
              href="/services"
              className="inline-flex items-center justify-center gap-1.5 rounded-full px-2 py-3 text-sm font-semibold text-sky-700 transition hover:text-sky-800 hover:underline"
            >
              Explore Services <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {highlights.map(({ Icon, title, desc }) => (
              <div key={title} className="flex items-center gap-3 rounded-2xl border border-sky-100 bg-white p-4 shadow-sm">
                <Icon className="h-7 w-7 shrink-0 text-emerald-600" />
                <div className="text-sm leading-snug">
                  <div className="font-semibold text-[#071c4d]">{title}</div>
                  <div className="text-[#1c2f5c]">{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Marketplace snapshot */}
        <div className="overflow-hidden rounded-3xl bg-[#062a6b] shadow-xl shadow-sky-900/10 ring-1 ring-sky-100">
          <div className="flex items-center gap-4 px-6 py-5 text-white">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sky-600">
              <ChartNoAxesColumnIncreasing className="h-5 w-5" />
            </div>
            <h3 className="font-semibold! text-white! text-lg!">Marketplace Snapshot</h3>
            <TrendingUp className="ml-auto h-12 w-16 text-sky-400" aria-hidden="true" />
          </div>

          <div className="rounded-t-3xl bg-white p-5 sm:p-6">
            <ul className="space-y-5">
              {categories.map(({ Icon, title, value, width }) => (
                <li key={title} className="flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-sky-100 text-sky-600">
                    <Icon className="h-7 w-7" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold leading-snug text-[#071c4d]">{title}</div>
                    <div className="text-sm text-[#1c2f5c]">{value}</div>
                    <div className="mt-2 h-2 rounded-full bg-sky-100" aria-hidden="true">
                      <div className="h-2 rounded-full bg-emerald-600" style={{ width }} />
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-6 border-t border-sky-100 pt-5">
              <div className="font-semibold text-[#071c4d]">Referral Earnings</div>
              <div className="mt-0.5 text-sm text-[#1c2f5c]">Earn commission on every successful referral.</div>
            </div>

            <Link
              prefetch={false}
              href="/dashboard"
              className="group mt-4 flex items-center gap-4 rounded-2xl bg-emerald-100/70 p-4 transition hover:bg-emerald-100"
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white">
                <Gauge className="h-7 w-7" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold text-[#071c4d]">Affiliate Dashboard</span>
                <span className="block text-sm text-[#1c2f5c]">Track referrals &amp; payouts</span>
              </span>
              <ArrowRight className="h-5 w-5 shrink-0 text-[#071c4d] transition group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
