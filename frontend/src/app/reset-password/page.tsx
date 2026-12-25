"use client";

import Link from "next/link";
import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { apiFetch, readApiBody } from "@/lib/apiClient";
import { KeyRound, LockKeyhole, Mail } from "lucide-react";
import { showSuccessToast, showErrorToast } from "@/lib/toast";
import { AuthError, AuthField, AuthShell, SubmitButton, authLinkClass } from "@/components/auth/AuthShell";

function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const emailParam = searchParams.get("email");
    if (emailParam) {
      setEmail(emailParam);
    }
  }, [searchParams]);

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
      // Validation
      if (!email.trim()) {
        fail("Please enter your email address");
        return;
      }

      if (!otp.trim() || otp.length !== 6) {
        fail("Please enter the 6-digit OTP sent to your email");
        return;
      }

      if (newPassword.length < 8) {
        fail("Password must be at least 8 characters long");
        return;
      }

      if (newPassword !== confirmPassword) {
        fail("Passwords do not match");
        return;
      }

      const res = await apiFetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          email: email.trim(), 
          otp: otp.trim(),
          newPassword 
        }),
      });

      const body = await readApiBody(res);
      const data = body.json as { error?: string; message?: string } | null;

      if (!res.ok) {
        const errorMsg = data?.error || data?.message || body.text || "Failed to reset password. Please try again.";
        fail(errorMsg);
        return;
      }

      showSuccessToast("Password reset successful! Redirecting to login...");

      // Redirect to login after 2 seconds
      setTimeout(() => {
        router.push("/login");
      }, 2000);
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
      title="Reset Password"
      description="Enter the OTP sent to your email and create a new password."
      back={{ label: "Back", href: "/forgot-password" }}
      footer={
        <>
          <p>
            Didn&apos;t receive OTP?{" "}
            <Link prefetch={false} href="/forgot-password" className={authLinkClass}>
              Resend
            </Link>
          </p>
          <p>
            Remember your password?{" "}
            <Link prefetch={false} href="/login" className={authLinkClass}>
              Sign in
            </Link>
          </p>
        </>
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
          required
        />
        <AuthField
          id="otp"
          label="OTP Code"
          Icon={KeyRound}
          value={otp}
          onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
          inputMode="numeric"
          autoComplete="one-time-code"
          placeholder="Enter 6-digit OTP"
          hint="Check your email for the 6-digit OTP code"
          required
        />
        <AuthField
          id="newPassword"
          label="New Password"
          Icon={LockKeyhole}
          type="password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          autoComplete="new-password"
          placeholder="Enter new password"
          hint="Must be at least 8 characters"
          minLength={8}
          required
        />
        <AuthField
          id="confirmPassword"
          label="Confirm New Password"
          Icon={LockKeyhole}
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          autoComplete="new-password"
          placeholder="Confirm new password"
          required
        />
        <AuthError message={error} />
        <SubmitButton loading={loading} loadingLabel="Resetting Password...">Reset Password</SubmitButton>
      </form>
    </AuthShell>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ResetPasswordForm />
    </Suspense>
  );
}
