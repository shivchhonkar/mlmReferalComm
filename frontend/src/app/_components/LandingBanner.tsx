import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChartNoAxesCombined, Clock, Handshake, Users } from "lucide-react";

// Positions are percentages of the square network graphic.
const members = [
  { src: "/brand/network/member-2.webp", x: 19, y: 25, size: 17 },
  { src: "/brand/network/member-4.webp", x: 78, y: 17, size: 16 },
  { src: "/brand/network/member-3.webp", x: 9, y: 56, size: 16 },
  { src: "/brand/network/member-5.webp", x: 82, y: 76, size: 19 },
];

const badges = [
  { Icon: ChartNoAxesCombined, x: 47, y: 10, size: 13, color: "bg-sky-600" },
  { Icon: Handshake, x: 91, y: 46, size: 16, color: "bg-emerald-600" },
  { Icon: Users, x: 29, y: 84, size: 16, color: "bg-sky-600" },
];

const center = { x: 50, y: 48, size: 38 };

const place = ({ x, y, size }: { x: number; y: number; size: number }) => ({
  left: `${x}%`,
  top: `${y}%`,
  width: `${size}%`,
});

function NetworkGraphic() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[460px]" aria-hidden="true">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full text-sky-500">
        <circle cx={center.x} cy={center.y} r="37" fill="none" stroke="currentColor" strokeWidth="0.3" strokeDasharray="1.4 1.4" opacity="0.6" />
        {[...members, ...badges].map((node) => (
          <line
            key={`${node.x}-${node.y}`}
            x1={center.x}
            y1={center.y}
            x2={node.x}
            y2={node.y}
            stroke="currentColor"
            strokeWidth="0.45"
            strokeDasharray="1.2 1"
          />
        ))}
      </svg>

      {members.map((m) => (
        <div
          key={m.src}
          style={place(m)}
          className="absolute aspect-square -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-[3px] border-white bg-sky-100 shadow-lg shadow-sky-900/15"
        >
          <Image src={m.src} alt="" fill sizes="90px" className="object-cover" />
        </div>
      ))}

      {badges.map(({ Icon, color, ...pos }) => (
        <div
          key={`${pos.x}-${pos.y}`}
          style={place(pos)}
          className={`absolute flex aspect-square -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-white shadow-lg shadow-sky-900/20 ${color}`}
        >
          <Icon className="h-1/2 w-1/2" />
        </div>
      ))}

      <div
        style={place(center)}
        className="absolute aspect-square -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-[6px] border-white bg-sky-100 shadow-xl shadow-sky-900/20"
      >
        <Image src="/brand/network/member-1.webp" alt="" fill sizes="180px" className="object-cover" />
      </div>
    </div>
  );
}

function Backdrop() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <div className="absolute -right-24 -top-40 h-[620px] w-[720px] rounded-full bg-sky-200/50" />

      {/* Skyline */}
      <svg viewBox="0 0 300 90" className="absolute bottom-0 left-[36%] hidden h-24 text-sky-300/40 lg:block" fill="currentColor">
        <path d="M0 90V56h16V90zM20 90V38h14V90zM38 90V66h18V90zM60 90V26h16V90zM80 90V48h14V90zM98 90V12h18V90zM120 90V40h16V90zM140 90V2h14V90zM158 90V32h20V90zM182 90V20h14V90zM200 90V52h18V90zM222 90V30h16V90zM242 90V44h14V90zM260 90V62h20V90zM284 90V50h14V90z" />
      </svg>

      {/* Corner waves */}
      <svg viewBox="0 0 80 110" preserveAspectRatio="none" className="absolute bottom-0 left-0 hidden h-28 w-20 sm:block">
        <path d="M0 0C10 60 40 95 80 110H0Z" className="fill-emerald-500/30" />
        <path d="M0 40C12 78 36 100 66 110H0Z" className="fill-emerald-500/40" />
      </svg>
      <svg viewBox="0 0 200 180" preserveAspectRatio="none" className="absolute bottom-0 right-0 h-28 w-32 sm:h-44 sm:w-56">
        <path d="M200 0C170 80 90 90 0 180H200Z" className="fill-emerald-500/50" />
        <path d="M200 50C160 110 110 120 50 180H200Z" className="fill-emerald-600" />
      </svg>
    </div>
  );
}

/** Default hero, shown whenever the admin has not published any slider images. */
export default function LandingBanner() {
  return (
    <div className="relative isolate overflow-hidden bg-gradient-to-br from-sky-50 via-sky-100 to-sky-200">
      <Backdrop />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:px-8 lg:py-10">
        <div>
          <h1 className="text-4xl! font-bold! leading-[1.15]! tracking-tight text-[#071c4d]! sm:text-5xl!">
            Build Smarter Networks.{" "}
            <span className="block text-emerald-600">
              Scale Without{" "}
              <span className="relative inline-block">
                Limits.
                <svg viewBox="0 0 120 8" preserveAspectRatio="none" className="absolute -bottom-1.5 left-0 h-2 w-full" aria-hidden="true">
                  <path d="M1 6C35 1 80 1 119 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </span>
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#1c2f5c] sm:text-lg">
            A modern infrastructure platform designed for scalable growth, real-time performance
            tracking, and automated distribution.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
            {[
              { Icon: Users, value: "10,000+", label: "Active Users" },
              { Icon: Clock, value: "24/7", label: "Dedicated Support" },
            ].map(({ Icon, value, label }, i) => (
              <div key={label} className={`flex items-center gap-3 ${i > 0 ? "sm:border-l sm:border-sky-300 sm:pl-6" : ""}`}>
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/70 text-sky-600 shadow-sm">
                  <Icon className="h-7 w-7" />
                </div>
                <div>
                  <div className="text-2xl font-bold leading-tight text-[#071c4d]">{value}</div>
                  <div className="text-sm text-[#1c2f5c]">{label}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <Link
              prefetch={false}
              href="/register"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-600 px-8 py-3.5 font-semibold text-white shadow-md shadow-sky-600/25 transition hover:bg-sky-700"
            >
              Create Account <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              prefetch={false}
              href="/login"
              className="inline-flex items-center justify-center rounded-xl border-2 border-sky-600 bg-white px-10 py-3 font-semibold text-sky-700 transition hover:bg-sky-50"
            >
              Sign In
            </Link>
          </div>
        </div>

        <NetworkGraphic />
      </div>
    </div>
  );
}
