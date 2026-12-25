import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, ChevronRight, type LucideIcon } from "lucide-react";

/** Shared building blocks for the public pages, matching the landing page design. */

type Crumb = { label: string; href?: string };

type PageHeroProps = {
  readonly title: string;
  readonly highlight?: string;
  readonly description: ReactNode;
  readonly crumbs: Crumb[];
  readonly children?: ReactNode;
  readonly aside?: ReactNode;
};

export function PageHero({ title, highlight, description, crumbs, children, aside }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-sky-50 via-sky-100 to-sky-200">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute -right-24 -top-48 h-[480px] w-[640px] rounded-full bg-sky-200/50" />
        <svg viewBox="0 0 200 180" preserveAspectRatio="none" className="absolute bottom-0 right-0 h-16 w-24 sm:h-28 sm:w-44">
          <path d="M200 0C170 80 90 90 0 180H200Z" className="fill-emerald-500/50" />
          <path d="M200 50C160 110 110 120 50 180H200Z" className="fill-emerald-600" />
        </svg>
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:px-8 lg:py-14">
        <div>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-[#1c2f5c]">
              {[{ label: "Home", href: "/" }, ...crumbs].map((crumb, i) => (
                <li key={crumb.label} className="flex items-center gap-1.5">
                  {i > 0 && <ChevronRight className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />}
                  {crumb.href ? (
                    <Link prefetch={false} href={crumb.href} className="hover:text-sky-700 hover:underline">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="font-semibold text-[#071c4d]">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          <h1 className="mt-4 text-4xl! font-bold! leading-[1.15]! tracking-tight text-[#071c4d]! sm:text-5xl!">
            {title} {highlight && <span className="text-emerald-600">{highlight}</span>}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#1c2f5c] sm:text-lg">{description}</p>
          {children && <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:gap-4">{children}</div>}
        </div>
        {aside}
      </div>
    </section>
  );
}

const buttonStyles = {
  primary: "bg-sky-600 text-white shadow-md shadow-sky-600/25 hover:bg-sky-700",
  success: "bg-emerald-600 text-white shadow-md shadow-emerald-600/25 hover:bg-emerald-700",
  outline: "border-2 border-sky-600 bg-white text-sky-700 hover:bg-sky-50",
};

export const buttonClass = (variant: keyof typeof buttonStyles = "primary") =>
  `inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-7 py-2.5 text-sm font-semibold transition ${buttonStyles[variant]}`;

export const cardClass = "rounded-2xl border border-sky-100 bg-white shadow-sm";

export function SectionHeading({ children, description }: { readonly children: ReactNode; readonly description?: string }) {
  return (
    <div className="text-center">
      <h2 className="text-2xl! font-bold! text-[#071c4d]! sm:text-3xl!">{children}</h2>
      {description && <p className="mt-2 text-[#1c2f5c]">{description}</p>}
    </div>
  );
}

export function IconBadge({ Icon, color = "sky" }: { readonly Icon: LucideIcon; readonly color?: "sky" | "emerald" }) {
  return (
    <span
      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${
        color === "sky" ? "bg-sky-100 text-sky-600" : "bg-emerald-100 text-emerald-600"
      }`}
    >
      <Icon className="h-6 w-6" aria-hidden="true" />
    </span>
  );
}

type CtaBannerProps = {
  readonly title: string;
  readonly description: string;
  readonly primary: { label: string; href: string };
  readonly secondary?: { label: string; href: string };
};

export function CtaBanner({ title, description, primary, secondary }: CtaBannerProps) {
  return (
    <section className="flex flex-col gap-6 rounded-3xl bg-gradient-to-r from-sky-100 to-sky-200/70 p-6 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
      <div>
        <h2 className="text-2xl! font-bold! text-[#071c4d]! sm:text-3xl!">{title}</h2>
        <p className="mt-2 max-w-xl text-[#1c2f5c]">{description}</p>
      </div>
      <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
        <Link prefetch={false} href={primary.href} className={buttonClass("success")}>
          {primary.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        {secondary && (
          <Link prefetch={false} href={secondary.href} className={buttonClass("outline")}>
            {secondary.label}
          </Link>
        )}
      </div>
    </section>
  );
}
