"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch, readApiBody } from "@/lib/apiClient";
import { useAppDispatch } from "@/store/hooks";
import { setUserProfile } from "@/store/slices/userSlice";
import { LockKeyhole, Mail } from "lucide-react";
import { showSuccessToast, showErrorToast } from "@/lib/toast";
import { useNextPath } from "@/lib/nextPath";
import { AuthError, AuthField, AuthShell, SubmitButton, authLinkClass } from "@/components/auth/AuthShell";
import GoogleSignInButton from "@/components/auth/GoogleSignInButton";

export default function LoginPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const nextPath = useNextPath();

  const [emailOrPhone, setEmailOrPhone] = useState("");
  const [password, setPassword] = useState("");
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
      // Validate input
      if (!emailOrPhone.trim()) {
        fail("Please enter your email address or phone number");
        return;
      }
      if (!password) {
        fail("Please enter your password");
        return;
      }

      // First check if user exists
      const checkRes = await apiFetch("/api/auth/check-exists", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ emailOrPhone: emailOrPhone.trim() }),
      });

      const checkBody = await readApiBody(checkRes);
      const checkData = checkBody.json as any;

      if (checkRes.ok && !checkData.exists) {
        const isEmail = emailOrPhone.includes('@');
        fail(`No account found with this ${isEmail ? 'email address' : 'phone number'}. Please check your details or register for a new account.`);
        return;
      }

      // Proceed with login
      const res = await apiFetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ emailOrPhone: emailOrPhone.trim(), password }),
      });

      const body = await readApiBody(res);
      const data = body.json as { error?: string; message?: string } | null;
      
      if (!res.ok) {
        // Extract user-friendly error message
        const errorMsg = data?.error || data?.message || body.text || "Login failed. Please check your credentials and try again.";
        fail(errorMsg);
        return;
      }

      showSuccessToast("Login successful! Redirecting...");

      // Give browser a beat to persist the cookie
      await new Promise((resolve) => setTimeout(resolve, 50));

      // Fetch /api/me to store profile + decide redirect
      let userRole = "user";
      try {
        const meRes = await apiFetch("/api/me");
        const meBody = await readApiBody(meRes);
        const meJson = meBody.json as any;
        if (meRes.ok) {
          dispatch(setUserProfile(meJson.user ?? null));
          userRole = meJson.user?.role ?? "user";
        }
      } catch {
        // ignore
      }

      // Go back to the page that sent the user here, otherwise redirect based on role - admin roles go to admin panel, others to dashboard
      const isAdminRole = ["super_admin", "admin", "moderator"].includes(userRole);
      router.push(nextPath ?? (isAdminRole ? "/dashboard/admin" : "/dashboard"));
      router.refresh();
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : String(err);
      fail(errorMsg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthShell
      Icon={LockKeyhole}
      title="Welcome Back"
      description="Sign in to access your dashboard."
      back={{ label: "Back to Home", href: "/" }}
      footer={
        <>
          <p>
            Don&apos;t have an account?{" "}
            <Link prefetch={false} href={nextPath ? `/register?next=${encodeURIComponent(nextPath)}` : "/register"} className={authLinkClass}>
              Create one now
            </Link>
          </p>
          <p className="text-xs">
            By signing in, you agree to our{" "}
            <Link prefetch={false} href="/terms" className="underline hover:text-sky-700">terms</Link> and{" "}
            <Link prefetch={false} href="/privacy" className="underline hover:text-sky-700">privacy policy</Link>.
          </p>
        </>
      }
    >
      <GoogleSignInButton redirectPath={nextPath ?? undefined} dividerLabel="or sign in with email or phone" />

      <form className="space-y-5" onSubmit={onSubmit}>
        <AuthField
          id="emailOrPhone"
          label="Email or Phone Number"
          Icon={Mail}
          value={emailOrPhone}
          onChange={(e) => setEmailOrPhone(e.target.value)}
          autoComplete="username"
          autoCapitalize="none"
          spellCheck={false}
          placeholder="Enter email or phone number"
          required
        />
        <AuthField
          id="password"
          label="Password"
          labelAside={
            <Link prefetch={false} href="/forgot-password" className={`text-sm ${authLinkClass}`}>
              Forgot password?
            </Link>
          }
          Icon={LockKeyhole}
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
          placeholder="Enter your password"
          required
        />
        <AuthError message={error} />
        <SubmitButton loading={loading} loadingLabel="Signing in...">Sign In</SubmitButton>
      </form>
    </AuthShell>
  );
}
