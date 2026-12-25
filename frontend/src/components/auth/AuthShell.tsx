"use client";

import { useId, useState, type InputHTMLAttributes, type ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, CircleAlert, Eye, EyeOff, Layers, LoaderCircle, Users, type LucideIcon } from "lucide-react";
import { buttonClass, cardClass } from "@/app/_components/PageSections";

/** Shared layout and form controls for the sign in, sign up and password pages. */

const highlights = [
  { title: "Transparent BV", desc: "Clear income distribution", Icon: Eye },
  { title: "Community Growth", desc: "Referral-first platform", Icon: Users },
  { title: "Scalable System", desc: "Built for long-term use", Icon: Layers },
];

export const authLinkClass = "font-semibold text-sky-700 hover:underline";

type AuthShellProps = {
  readonly Icon: LucideIcon;
  readonly title: string;
  readonly description: string;
  readonly back: { label: string; href: string };
  readonly children: ReactNode;
  readonly footer: ReactNode;
};

export function AuthShell({ Icon, title, description, back, children, footer }: AuthShellProps) {
  return (
    <div className="bg-gradient-to-br from-sky-50 via-sky-100 to-sky-200">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-12 px-4 py-6 sm:px-6 sm:py-10 lg:grid-cols-[1fr_28rem] lg:px-8 lg:py-14">
        <aside className="hidden lg:sticky lg:top-32 lg:block">
          <p className="text-4xl font-bold leading-tight tracking-tight text-[#071c4d]">
            Grow together with <span className="text-emerald-600">Sambhariya Marketing</span>
          </p>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-[#1c2f5c]">
            Start earning together with your network.
          </p>
          <ul className="mt-8 max-w-md space-y-3">
            {highlights.map(({ title: label, desc, Icon: ItemIcon }) => (
              <li key={label} className={`flex items-center gap-4 p-4 ${cardClass}`}>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sky-100 text-sky-600">
                  <ItemIcon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-semibold text-[#071c4d]">{label}</span>
                  <span className="block text-sm text-[#1c2f5c]">{desc}</span>
                </span>
              </li>
            ))}
          </ul>
        </aside>

        <div className="mx-auto w-full min-w-0 max-w-md">
          <Link
            prefetch={false}
            href={back.href}
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#1c2f5c] hover:text-sky-700"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {back.label}
          </Link>

          <div className={`mt-2 p-5 sm:p-8 ${cardClass}`}>
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sky-600 text-white">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h1 className="text-2xl! font-bold! text-[#071c4d]!">{title}</h1>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#1c2f5c]">{description}</p>

            <div className="mt-6">{children}</div>
            <div className="mt-6 space-y-2 border-t border-sky-100 pt-5 text-center text-sm text-[#1c2f5c]">{footer}</div>
          </div>

          <p className="mt-4 text-center text-sm text-[#1c2f5c]">
            Need help?{" "}
            <Link prefetch={false} href="/contact" className={authLinkClass}>
              Contact us
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export const authInputClass =
  "h-12 rounded-xl! border-sky-200! text-base! text-[#071c4d] placeholder:text-slate-500 focus:border-sky-600! sm:text-sm!";

type AuthFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "id" | "className"> & {
  readonly id: string;
  readonly label: ReactNode;
  readonly Icon: LucideIcon;
  readonly hint?: ReactNode;
  /** Shown on the right of the label, e.g. "Forgot password?" */
  readonly labelAside?: ReactNode;
};

export function AuthField({ id, label, Icon, hint, labelAside, type = "text", ...input }: AuthFieldProps) {
  const [visible, setVisible] = useState(false);
  const hintId = useId();
  const isPassword = type === "password";

  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-semibold text-[#071c4d]">
          {label}
        </label>
        {labelAside}
      </div>
      <div className="relative">
        <Icon
          className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-sky-600"
          aria-hidden="true"
        />
        <input
          id={id}
          type={isPassword && visible ? "text" : type}
          aria-describedby={hint ? hintId : undefined}
          className={`${authInputClass} pl-12! ${isPassword ? "pr-12!" : ""}`}
          {...input}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            aria-label={visible ? "Hide password" : "Show password"}
            className="absolute right-0.5 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-[#1c2f5c] hover:text-sky-700"
          >
            {visible ? <EyeOff className="h-5 w-5" aria-hidden="true" /> : <Eye className="h-5 w-5" aria-hidden="true" />}
          </button>
        )}
      </div>
      {hint && (
        <p id={hintId} className="mt-1.5 text-xs text-[#1c2f5c]">
          {hint}
        </p>
      )}
    </div>
  );
}

/** Stays on screen after the toast has gone. The toast already announces it to screen readers. */
export function AuthError({ message }: { readonly message: string | null }) {
  if (!message) return null;
  return (
    <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
      <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <p className="min-w-0 [overflow-wrap:anywhere]">{message}</p>
    </div>
  );
}

type SubmitButtonProps = { readonly loading: boolean; readonly loadingLabel: string; readonly children: ReactNode };

export function SubmitButton({ loading, loadingLabel, children }: SubmitButtonProps) {
  return (
    <button
      type="submit"
      disabled={loading}
      className={`w-full cursor-pointer disabled:cursor-not-allowed disabled:opacity-60 ${buttonClass("success")}`}
    >
      {loading && <LoaderCircle className="h-5 w-5 animate-spin" aria-hidden="true" />}
      {loading ? loadingLabel : children}
    </button>
  );
}
