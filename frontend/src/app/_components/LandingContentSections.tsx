import { Fragment } from "react";
import Link from "next/link";
import { ArrowRight, Network, ShieldCheck, Store, Wallet } from "lucide-react";

const features = [
  {
    Icon: Store,
    color: "text-sky-600",
    title: "List Services Like a Marketplace",
    desc: "Create service listings and reach more customers with better visibility.",
  },
  {
    Icon: Network,
    color: "text-emerald-600",
    title: "Referral Network That Scales",
    desc: "Invite, refer and grow your network with clean tracking.",
  },
  {
    Icon: Wallet,
    color: "text-sky-600",
    title: "Commission & Payout Tracking",
    desc: "See referral history, commissions and payouts in one dashboard.",
  },
  {
    Icon: ShieldCheck,
    color: "text-emerald-600",
    title: "Reliable & Secure",
    desc: "Role-based access, secure auth and controlled admin management.",
  },
];

const steps = [
  { title: "Create account", desc: "Register as affiliate or customer.", color: "bg-sky-600" },
  { title: "Share & refer", desc: "Invite people to services.", color: "bg-emerald-600" },
  { title: "Earn commission", desc: "Track earnings in dashboard.", color: "bg-sky-600" },
];

function LaptopIllustration() {
  return (
    <svg viewBox="0 0 260 170" className="h-auto w-full max-w-[250px]" aria-hidden="true">
      {/* Plant */}
      <g className="fill-emerald-500">
        <path d="M226 112C216 84 222 60 236 46C246 68 242 92 230 112Z" />
        <path d="M228 114C234 92 246 80 260 78C258 98 246 110 232 116Z" className="fill-emerald-600" />
        <path d="M224 114C220 96 210 86 198 82C200 100 210 112 222 116Z" className="fill-emerald-600" />
      </g>
      <path d="M210 112H246L241 152H215Z" className="fill-white" />
      <path d="M232 112H246L241 152H230Z" className="fill-sky-100" />

      {/* Screen */}
      <rect x="34" y="14" width="164" height="112" rx="9" fill="#071c4d" />
      <rect x="41" y="21" width="150" height="98" rx="4" className="fill-sky-50" />
      <rect x="51" y="30" width="34" height="5" rx="2.5" className="fill-sky-300" />
      <rect x="51" y="39" width="22" height="4" rx="2" className="fill-sky-200" />
      <g className="fill-sky-600">
        <rect x="58" y="90" width="18" height="21" rx="2" />
        <rect x="88" y="78" width="18" height="33" rx="2" />
        <rect x="118" y="68" width="18" height="43" rx="2" />
      </g>
      <rect x="148" y="54" width="18" height="57" rx="2" className="fill-emerald-500" />
      <path d="M58 76L90 60L116 54L158 34M158 34L146 34M158 34L154 45" fill="none" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="stroke-sky-400" />

      {/* Base */}
      <path d="M22 128H210L228 148H4Z" className="fill-slate-300" />
      <path d="M38 131H194L202 140H30Z" className="fill-slate-400" />
      <path d="M4 148H228C228 154 224 156 218 156H14C8 156 4 154 4 148Z" className="fill-slate-400" />
    </svg>
  );
}

export default function LandingContentSections() {
  return (
    <section className="relative">
      <div className="mx-auto max-w-7xl px-4 pb-14 pt-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="flex items-center justify-center gap-6">
            <span className="hidden h-0.5 w-16 bg-emerald-500 md:block" aria-hidden="true" />
            <h2 className="text-2xl! font-bold! text-[#071c4d]! sm:text-3xl!">
              Everything you need to <span className="text-emerald-600">grow</span> with referrals
            </h2>
            <span className="hidden h-0.5 w-16 bg-emerald-500 md:block" aria-hidden="true" />
          </div>
          <p className="mt-3 text-[#1c2f5c]">
            A simple, professional platform for service providers, affiliates, and customers.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ Icon, color, title, desc }) => (
            <div
              key={title}
              className="rounded-2xl border border-sky-100 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <Icon className={`h-9 w-9 ${color}`} />
              <h3 className="mt-4 text-base! font-bold! leading-snug! text-[#071c4d]!">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#1c2f5c]">{desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid overflow-hidden rounded-3xl bg-gradient-to-r from-sky-100 to-sky-50 lg:grid-cols-[1.45fr_1fr]">
          <div className="p-6 sm:p-8">
            <h2 className="text-2xl! font-bold! text-[#071c4d]! sm:text-3xl!">Start earning in 3 simple steps</h2>
            <p className="mt-2 max-w-lg text-[#1c2f5c]">
              Register, share your referral code, and earn commission on every successful referral.
            </p>

            <ol className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-2">
              {steps.map(({ title, desc, color }, i) => (
                <Fragment key={title}>
                  {i > 0 && (
                    <li role="presentation" className="hidden pt-1.5 text-sky-400 sm:block">
                      <ArrowRight className="h-6 w-6" aria-hidden="true" />
                    </li>
                  )}
                  <li className="flex items-center gap-4 sm:flex-1 sm:flex-col sm:gap-2 sm:text-center">
                    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-semibold text-white ${color}`}>
                      {i + 1}
                    </span>
                    <span>
                      <span className="block font-semibold text-[#071c4d]">{title}</span>
                      <span className="block text-sm text-[#1c2f5c]">{desc}</span>
                    </span>
                  </li>
                </Fragment>
              ))}
            </ol>
          </div>

          <div className="flex flex-col items-center justify-center gap-6 bg-sky-200/60 p-6 sm:flex-row lg:rounded-tl-[7rem] lg:pl-10">
            <div className="shrink-0 text-center">
              <Link
                prefetch={false}
                href="/register"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-8 py-3 font-semibold text-white shadow-md shadow-emerald-600/25 transition hover:bg-emerald-700"
              >
                Get Started <ArrowRight className="h-4 w-4" />
              </Link>
              <div className="mt-3 text-xs text-[#1c2f5c]">
                Already have an account?{" "}
                <Link prefetch={false} href="/login" className="font-semibold text-sky-700 hover:underline">
                  Sign In
                </Link>
              </div>
            </div>
            <LaptopIllustration />
          </div>
        </div>
      </div>
    </section>
  );
}
