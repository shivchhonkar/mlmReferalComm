"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch, readApiBody } from "@/lib/apiClient";
import { KeyRound, Mail } from "lucide-react";
import { showSuccessToast, showErrorToast } from "@/lib/toast";
import { AuthError, AuthField, AuthShell, SubmitButton, authLinkClass } from "@/components/auth/AuthShell";

export default function ForgotPasswordPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Toasts disappear, so keep the message on the page too.
  function fail(message: string) {
    setError(message);
    showErrorToast(message);
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (!email.trim()) {
        fail("Please enter your email address");
        return;
      }

      const res = await apiFetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });

      const body = await readApiBody(res);
      const data = body.json as { error?: string; message?: string } | null;

      if (!res.ok) {
        const errorMsg = data?.error || data?.message || body.text || "Failed to send OTP. Please try again.";
        fail(errorMsg);
        return;
      }

      showSuccessToast("OTP has been sent to your email!");

      // Redirect to reset password page with email
      router.push(`/reset-password?email=${encodeURIComponent(email.trim())}`);
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : String(err);
      fail(errorMsg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthShell
      Icon={KeyRound}
      title="Forgot Password?"
      description="Enter your email address and we'll send you an OTP to reset your password."
      back={{ label: "Back to Login", href: "/login" }}
      footer={
        <p>
          Remember your password?{" "}
          <Link prefetch={false} href="/login" className={authLinkClass}>
            Sign in
          </Link>
        </p>
      }
    >
      <form onSubmit={onSubmit} className="space-y-5">
        <AuthField
          id="email"
          label="Email Address"
          Icon={Mail}
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          placeholder="you@example.com"
          hint="Next, you'll enter the 6-digit OTP and choose a new password."
          required
        />
        <AuthError message={error} />
        <SubmitButton loading={loading} loadingLabel="Sending OTP...">Send OTP</SubmitButton>
      </form>
    </AuthShell>
  );
}
