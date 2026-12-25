"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { apiFetch, readApiBody } from "@/lib/apiClient";
import { CircleCheck, LockKeyhole, Mail, Ticket, User, UserPlus } from "lucide-react";
import { useAppDispatch } from "@/store/hooks";
import { setUserProfile } from "@/store/slices/userSlice";
import { showSuccessToast, showErrorToast } from "@/lib/toast";
import { useNextPath } from "@/lib/nextPath";
import { AuthError, AuthField, AuthShell, SubmitButton, authInputClass, authLinkClass } from "@/components/auth/AuthShell";
import GoogleSignInButton from "@/components/auth/GoogleSignInButton";

const countryCodes = [
  { value: "+1", label: "+1 (US)" },
  { value: "+44", label: "+44 (UK)" },
  { value: "+91", label: "+91 (IN)" },
  { value: "+86", label: "+86 (CN)" },
  { value: "+81", label: "+81 (JP)" },
  { value: "+82", label: "+82 (KR)" },
  { value: "+65", label: "+65 (SG)" },
  { value: "+971", label: "+971 (AE)" },
  { value: "+61", label: "+61 (AU)" },
  { value: "+49", label: "+49 (DE)" },
  { value: "+33", label: "+33 (FR)" },
  { value: "+92", label: "+92 (PK)" },
  { value: "+880", label: "+880 (BD)" },
  { value: "+94", label: "+94 (LK)" },
  { value: "+977", label: "+977 (NP)" },
];

export default function RegisterPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const nextPath = useNextPath();

  const [name, setName] = useState("");
  const [fullName, setFullName] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [referralCode, setReferralCode] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [otpTimer, setOtpTimer] = useState(0);
  const [sendingOtp, setSendingOtp] = useState(false);
  const [verifyingOtp, setVerifyingOtp] = useState(false);

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function sendSignupOtp() {
    if (!mobile.trim()) {
      showErrorToast("Please enter mobile number first");
      return;
    }
    setSendingOtp(true);
    try {
      const res = await apiFetch("/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mobile: mobile.trim(), countryCode }),
      });
      const body = await readApiBody(res);
      const data = body.json as { success?: boolean; error?: string; otp?: string };
      if (!res.ok || !data?.success) {
        showErrorToast(data?.error || "Failed to send OTP");
        return;
      }
      setOtpSent(true);
      setOtpVerified(false);
      setOtp("");
      setOtpTimer(60);
      if (data?.otp) {
        showSuccessToast(`OTP sent (testing): ${data.otp}`);
      } else {
        showSuccessToast("OTP sent successfully");
      }
    } catch (e) {
      showErrorToast(e instanceof Error ? e.message : "Failed to send OTP");
    } finally {
      setSendingOtp(false);
    }
  }

  // A verified OTP only counts for the number it was sent to
  function resetOtp() {
    setOtp("");
    setOtpSent(false);
    setOtpVerified(false);
    setOtpTimer(0);
  }

  async function verifySignupOtp() {
    if (otp.length !== 6) {
      showErrorToast("Please enter 6-digit OTP");
      return;
    }
    setVerifyingOtp(true);
    try {
      const res = await apiFetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mobile: mobile.trim(), otp }),
      });
      const body = await readApiBody(res);
      const data = body.json as { success?: boolean; error?: string };
      if (!res.ok || !data?.success) {
        showErrorToast(data?.error || "Invalid OTP");
        setOtpVerified(false);
        return;
      }
      setOtpVerified(true);
      showSuccessToast("OTP verified");
    } catch (e) {
      showErrorToast(e instanceof Error ? e.message : "Failed to verify OTP");
      setOtpVerified(false);
    } finally {
      setVerifyingOtp(false);
    }
  }

  useEffect(() => {
    if (otpTimer <= 0) return;
    const id = setTimeout(() => setOtpTimer((p) => Math.max(0, p - 1)), 1000);
    return () => clearTimeout(id);
  }, [otpTimer]);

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
      // Validate fields before checking existence
      if (!mobile.trim()) {
        fail("Please enter your mobile number");
        return;
      }
      if (!email.trim()) {
        fail("Please enter your email address");
        return;
      }
      if (!name.trim()) {
        fail("Please enter your name");
        return;
      }
      if (!fullName.trim()) {
        fail("Please enter your full name");
        return;
      }
      if (password.length < 8) {
        fail("Password must be at least 8 characters long");
        return;
      }
      if (!acceptedTerms) {
        fail("Please accept the terms and conditions");
        return;
      }

      // Check if mobile already exists
      const checkMobileRes = await apiFetch("/api/auth/check-exists", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ emailOrPhone: mobile.trim() }),
      });

      const checkMobileBody = await readApiBody(checkMobileRes);
      const checkMobileData = checkMobileBody.json as any;

      if (checkMobileRes.ok && checkMobileData.exists) {
        fail(`The mobile number ${mobile} is already registered. Please use a different number or login to your existing account.`);
        return;
      }

      // Check if email already exists
      const checkEmailRes = await apiFetch("/api/auth/check-exists", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ emailOrPhone: email.trim() }),
      });

      const checkEmailBody = await readApiBody(checkEmailRes);
      const checkEmailData = checkEmailBody.json as any;

      if (checkEmailRes.ok && checkEmailData.exists) {
        fail(`The email address ${email} is already registered. Please use a different email or login to your existing account.`);
        return;
      }

      // Proceed with registration
      const res = await apiFetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          name, 
          fullName, 
          mobile, 
          email: email.trim(), 
          password, 
          referralCode, 
          acceptedTerms,
          countryCode
        }),
      });

      const body = await readApiBody(res);
      const data = body.json as { error?: string; message?: string } | null;
      
      if (!res.ok) {
        // Extract user-friendly error message
        const errorMsg = data?.error || data?.message || body.text || "Registration failed. Please check your information and try again.";
        fail(errorMsg);
        return;
      }

      showSuccessToast("Registration successful! Redirecting...");

      // Give browser a beat to persist the cookie (if your backend sets cookie)
      await new Promise((resolve) => setTimeout(resolve, 50));

      let userRole = "user";
      try {
        const meRes = await apiFetch("/api/me");
        const meBody = await readApiBody(meRes);
        const meJson = meBody.json as { user?: any } | null;
        if (meRes.ok) {
          dispatch(setUserProfile(meJson?.user ?? null));
          userRole = meJson?.user?.role ?? "user";
        }
      } catch {
        // ignore
      }

      router.push(nextPath ?? (userRole === "admin" ? "/dashboard/admin" : "/dashboard"));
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
      Icon={UserPlus}
      title="Join Sambhariya Marketing"
      description="Start earning together with your network."
      back={{ label: "Back to Home", href: "/" }}
      footer={
        <p>
          Already have an account?{" "}
          <Link prefetch={false} href={nextPath ? `/login?next=${encodeURIComponent(nextPath)}` : "/login"} className={authLinkClass}>
            Sign in
          </Link>
        </p>
      }
    >
      <GoogleSignInButton redirectPath={nextPath ?? undefined} referralCode={referralCode} dividerLabel="or register with email" />

      <form className="space-y-5" onSubmit={onSubmit}>
        <AuthField
          id="name"
          label="Name"
          Icon={User}
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoComplete="nickname"
          placeholder="Enter your name"
          required
        />
        <AuthField
          id="fullName"
          label="Full Name (as per documents)"
          Icon={User}
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          autoComplete="name"
          placeholder="Enter your full legal name"
          required
        />

        <div>
          <label htmlFor="mobile" className="mb-1.5 block text-sm font-semibold text-[#071c4d]">
            Mobile Number
          </label>
          <div className="flex gap-2">
            <select
              aria-label="Country code"
              value={countryCode}
              onChange={(e) => {
                setCountryCode(e.target.value);
                resetOtp();
              }}
              autoComplete="tel-country-code"
              className={`w-28! shrink-0 px-3! ${authInputClass}`}
            >
              {countryCodes.map(({ value, label }) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
            <input
              id="mobile"
              value={mobile}
              onChange={(e) => {
                setMobile(e.target.value);
                resetOtp();
              }}
              type="tel"
              autoComplete="tel-national"
              required
              placeholder="Mobile number"
              pattern="[0-9]{10,15}"
              title="10 to 15 digits, without spaces"
              className={`min-w-0 flex-1 ${authInputClass}`}
            />
          </div>

          <div className="mt-2 rounded-xl border border-sky-100 bg-sky-50 p-3">
            {otpVerified ? (
              <p className="flex items-center gap-2 text-sm font-semibold text-emerald-700">
                <CircleCheck className="h-5 w-5" aria-hidden="true" /> Mobile number verified
              </p>
            ) : (
              <>
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs text-[#1c2f5c]">
                    <span className="block text-sm font-semibold text-[#071c4d]">Verify with OTP (optional)</span>
                    You can sign up without verifying.
                  </p>
                  <button
                    type="button"
                    onClick={sendSignupOtp}
                    disabled={sendingOtp || otpTimer > 0 || !mobile.trim()}
                    className="min-h-11 shrink-0 cursor-pointer rounded-lg border border-sky-600 bg-white px-3 text-sm font-semibold text-sky-700 hover:bg-sky-50 disabled:cursor-not-allowed disabled:border-slate-300 disabled:text-slate-500"
                  >
                    {sendingOtp ? "Sending..." : otpTimer > 0 ? `Resend in ${otpTimer}s` : otpSent ? "Resend OTP" : "Send OTP"}
                  </button>
                </div>
                {otpSent && (
                  <div className="mt-3 flex gap-2">
                    <input
                      aria-label="6-digit OTP"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                      onKeyDown={(e) => {
                        // Enter here should verify the OTP, not submit the whole form
                        if (e.key !== "Enter") return;
                        e.preventDefault();
                        if (!verifyingOtp) verifySignupOtp();
                      }}
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      placeholder="Enter 6-digit OTP"
                      className={`min-w-0 flex-1 ${authInputClass}`}
                    />
                    <button
                      type="button"
                      onClick={verifySignupOtp}
                      disabled={verifyingOtp || otp.length !== 6}
                      className="shrink-0 cursor-pointer rounded-xl bg-emerald-600 px-4 text-sm font-semibold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {verifyingOtp ? "Verifying..." : "Verify"}
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>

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
          id="password"
          label="Password"
          Icon={LockKeyhole}
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="new-password"
          placeholder="Min. 8 characters"
          hint="Use at least 8 characters (recommended: mix letters + numbers)."
          minLength={8}
          required
        />
        <AuthField
          id="referralCode"
          label={
            <>
              Referral Code <span className="font-normal text-[#1c2f5c]">(Optional)</span>
            </>
          }
          Icon={Ticket}
          value={referralCode}
          onChange={(e) => setReferralCode(e.target.value)}
          autoComplete="off"
          placeholder="Enter referral code"
          hint="Join your referrer’s network to start earning together."
        />

        <div className="flex items-start gap-3 rounded-xl border border-sky-100 bg-sky-50 p-4 text-sm text-[#1c2f5c]">
          <input
            id="acceptedTerms"
            className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-emerald-600"
            type="checkbox"
            checked={acceptedTerms}
            onChange={(e) => setAcceptedTerms(e.target.checked)}
            required
          />
          {/* New tab, so the details typed above are not lost */}
          <label htmlFor="acceptedTerms" className="cursor-pointer">
            I accept the{" "}
            <Link prefetch={false} href="/terms" target="_blank" className={authLinkClass}>Terms &amp; Conditions</Link>{" "}
            and{" "}
            <Link prefetch={false} href="/privacy" target="_blank" className={authLinkClass}>Privacy Policy</Link>
          </label>
        </div>

        <AuthError message={error} />
        <SubmitButton loading={loading} loadingLabel="Creating your account...">Create Account</SubmitButton>
      </form>
    </AuthShell>
  );
}
