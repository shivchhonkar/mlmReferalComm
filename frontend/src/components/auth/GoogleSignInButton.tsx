"use client";

import { GoogleLogin, type CredentialResponse } from "@react-oauth/google";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { signInWithGoogle } from "@/lib/googleAuth";
import { apiFetch, readApiBody } from "@/lib/apiClient";
import { useAppDispatch } from "@/store/hooks";
import { setUserProfile } from "@/store/slices/userSlice";
import { showErrorToast } from "@/lib/toast";

type GoogleSignInButtonProps = {
  redirectPath?: string;
  referralCode?: string;
  /** Text for the "or" line below the button; hidden along with the button when Google is not set up */
  dividerLabel?: string;
};

export default function GoogleSignInButton({
  redirectPath = "/dashboard",
  referralCode = "",
  dividerLabel,
}: GoogleSignInButtonProps) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [busy, setBusy] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  // Google draws its button at a fixed pixel width, so fit it to the card (its limits are 200 to 400)
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) =>
      setWidth(Math.min(400, Math.max(200, Math.floor(entry.contentRect.width)))),
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const clientId = (process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "").trim();
  if (!clientId) {
    return null;
  }

  const finishLogin = async () => {
    await new Promise((resolve) => setTimeout(resolve, 50));
    let userRole = "user";
    try {
      const meRes = await apiFetch("/api/me");
      const meBody = await readApiBody(meRes);
      const meJson = meBody.json as { user?: { role?: string } } | null;
      if (meRes.ok && meJson?.user) {
        dispatch(setUserProfile(meJson.user as Parameters<typeof setUserProfile>[0]));
        userRole = meJson.user.role ?? "user";
      }
    } catch {
      // ignore
    }
    const isAdminRole = ["super_admin", "admin", "moderator"].includes(userRole);
    router.push(isAdminRole ? "/dashboard/admin" : redirectPath);
    router.refresh();
  };

  const handleSuccess = async (response: CredentialResponse) => {
    if (!response.credential) {
      showErrorToast("Google sign-in was cancelled");
      return;
    }

    setBusy(true);
    try {
      const result = await signInWithGoogle(response.credential);

      if ("success" in result && result.success) {
        await finishLogin();
        return;
      }

      if ("requiresProfile" in result && result.requiresProfile) {
        sessionStorage.setItem("google_pending_token", result.pendingToken);
        const params = new URLSearchParams({ redirect: redirectPath });
        if (result.profile.email) params.set("email", result.profile.email);
        if (result.profile.name) params.set("name", result.profile.name);
        if (referralCode.trim()) params.set("referralCode", referralCode.trim());
        router.push(`/auth/google/complete?${params.toString()}`);
      }
    } catch (err: unknown) {
      showErrorToast(err instanceof Error ? err.message : "Google sign-in failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className={`w-full ${busy ? "pointer-events-none opacity-60" : ""}`}>
      <div ref={containerRef} className="flex min-h-11 justify-center">
        {width > 0 && (
          <GoogleLogin
            onSuccess={handleSuccess}
            onError={() => showErrorToast("Google sign-in failed. Please try again.")}
            useOneTap={false}
            theme="outline"
            size="large"
            text="continue_with"
            shape="rectangular"
            width={String(width)}
          />
        )}
      </div>
      {dividerLabel && (
        <div className="my-5 flex items-center gap-3 text-xs font-medium text-[#1c2f5c]">
          <span className="h-px flex-1 bg-sky-200" />
          {dividerLabel}
          <span className="h-px flex-1 bg-sky-200" />
        </div>
      )}
    </div>
  );
}
