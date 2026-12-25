"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, CircleCheck, Copy, ImagePlus, Loader2, Mail, Phone, Smartphone, User } from "lucide-react";

import { formatINR } from "@/lib/format";
import { apiFetch, readApiBody } from "@/lib/apiClient";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { clearCart } from "@/store/slices/cartSlice";
import { showErrorToast, showSuccessToast } from "@/lib/toast";
import { formatServiceBvLabel, isDynamicLinkPayment } from "@/lib/servicePayment";
import type { CartItem } from "@/store/slices/cartSlice";
import { buttonClass } from "@/app/_components/PageSections";
import Sheet from "@/app/services/components/Sheet";
import { AuthField } from "@/components/auth/AuthShell";

const copyClass =
  "relative inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-sky-300 bg-white px-4 text-sm font-semibold text-sky-700 transition hover:bg-sky-50";

type CheckoutDrawerProps = {
  open: boolean;
  onClose: () => void;
};

type CheckoutForm = {
  fullName: string;
  mobile: string;
  email: string;
  address: string;
  notes: string;
};

function onlyDigits(value: string) {
  return value.replace(/\D/g, "");
}

function safeString(v: unknown) {
  return typeof v === "string" ? v : "";
}

export default function CheckoutDrawer({ open, onClose }: CheckoutDrawerProps) {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const cart = useAppSelector((s) => s.cart);
  const catalogServices = useAppSelector((s) => s.service.services);

  const items = useMemo(() => {
    return Object.values(cart.items).map((item) => {
      const svc = catalogServices.find((s) => s._id === item.id);
      if (!svc) return item;
      return {
        ...item,
        paymentType: item.paymentType ?? svc.paymentType,
        bvPercentage: item.bvPercentage ?? svc.bvPercentage,
        businessVolume: item.businessVolume ?? svc.businessVolume,
      } satisfies CartItem;
    });
  }, [cart.items, catalogServices]);

  const { isDynamicCheckout, cartMixedPaymentTypes } = useMemo(() => {
    let hasFixed = false;
    let hasDynamic = false;
    for (const it of items) {
      if (isDynamicLinkPayment(it.paymentType)) hasDynamic = true;
      else hasFixed = true;
    }
    const mixed = hasFixed && hasDynamic;
    return {
      cartMixedPaymentTypes: mixed,
      isDynamicCheckout: hasDynamic && !mixed,
    };
  }, [items]);

  // from userSlice
  const user = useAppSelector((s) => s.user.profile);

  const [loading, setLoading] = useState(false);

  // prevent overwriting user edits after they start typing
  const [didPrefill, setDidPrefill] = useState(false);

  const [form, setForm] = useState<CheckoutForm>({
    fullName: "",
    mobile: "",
    email: "",
    address: "",
    notes: "",
  });

  // Keep all payment methods available in code for future enablement.
  const [paymentMethod] = useState<"cash" | "upi" | "pay_later">("upi");
  const [paymentProofUrl, setPaymentProofUrl] = useState<string>("");
  const [proofUploading, setProofUploading] = useState(false);
  const [copiedField, setCopiedField] = useState<"upi" | "link" | null>(null);

  const globalUpiId = (process.env.NEXT_PUBLIC_UPI_ID ?? "").trim();
  const effectiveUpiId = useMemo(() => {
    const fromItem = items.map((i) => i.fixedUpiId?.trim()).find(Boolean);
    return (fromItem || globalUpiId).trim();
  }, [items, globalUpiId]);
  const upiPayLink = useMemo(() => {
    const amount = Number(cart.totalAmount || 0).toFixed(2);
    const params = new URLSearchParams({
      pa: effectiveUpiId || globalUpiId || "",
      pn: "Sambhariya Marketing",
      am: amount,
      cu: "INR",
      tn: `Order payment of ${formatINR(cart.totalAmount)}`,
    });
    return `upi://pay?${params.toString()}`;
  }, [cart.totalAmount, effectiveUpiId, globalUpiId]);

  const qrImageUrl = useMemo(
    () =>
      `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(upiPayLink)}`,
    [upiPayLink],
  );

  async function copyText(value: string, field: "upi" | "link") {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1500);
      showSuccessToast(field === "upi" ? "UPI ID copied" : "Payment link copied");
    } catch {
      showErrorToast("Unable to copy. Please copy manually.");
    }
  }

  useEffect(() => {
    if (!open) {
      setDidPrefill(false);
      setPaymentProofUrl("");
      return;
    }
    if (didPrefill) return;

    const profileName = safeString(user?.name);
    const profileEmail = safeString(user?.email);

    // If you later store mobile in profile, it'll prefill too:
    const profileMobile = safeString((user as any)?.mobile);

    setForm((prev) => ({
      ...prev,
      fullName: prev.fullName || profileName || "",
      email: prev.email || profileEmail || "",
      mobile: prev.mobile || (profileMobile ? onlyDigits(profileMobile).slice(0, 10) : ""),
    }));

    setDidPrefill(true);
  }, [open, didPrefill, user]);

  const canSubmit =
    items.length > 0 &&
    !cartMixedPaymentTypes &&
    form.fullName.trim().length >= 2 &&
    form.mobile.trim().length === 10 &&
    (isDynamicCheckout || paymentMethod !== "upi" || !!paymentProofUrl);

  async function handleProofUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      showErrorToast("Please select an image file (JPG, PNG, GIF, or WebP)");
      return;
    }
    setProofUploading(true);
    try {
      const formData = new FormData();
      formData.append("image", file);
      const res = await apiFetch("/api/upload/payment-proof", {
        method: "POST",
        body: formData,
        credentials: "include",
      });
      const body = await readApiBody(res);
      const data = body.json as { imageUrl?: string; error?: string };
      if (!res.ok) throw new Error(data?.error || "Upload failed");
      setPaymentProofUrl(data.imageUrl || "");
      showSuccessToast("Screenshot uploaded");
    } catch (err: any) {
      showErrorToast(err?.message || "Upload failed");
    } finally {
      setProofUploading(false);
      e.target.value = "";
    }
  }

  async function placeOrder() {
    if (!canSubmit) {
      if (cartMixedPaymentTypes) {
        showErrorToast("Cannot mix fixed UPI and dynamic payment link services in one order.");
      } else if (paymentMethod === "upi" && !paymentProofUrl && !isDynamicCheckout) {
        showErrorToast("Please upload your UPI payment screenshot to proceed.");
      } else {
        showErrorToast("Please fill name and 10-digit mobile number.");
      }
      return;
    }

    setLoading(true);
    try {
      const isCashPaid = paymentMethod === "cash";
      const isUpi = !isDynamicCheckout && paymentMethod === "upi";
      const isDynamic = isDynamicCheckout;
      const payload = {
        user: {
          id: (user as any)?.id || user?._id || undefined,
          email: user?.email || undefined,
          referralCode: user?.referralCode || undefined,
          role: user?.role || undefined,
        },
        customer: {
          fullName: form.fullName.trim(),
          mobile: form.mobile.trim(),
          email: form.email.trim() || undefined,
          address: form.address.trim() || undefined,
          notes: form.notes.trim() || undefined,
        },
        items: items.map((i) => ({
          id: i.id,
          name: i.name,
          price: i.price,
          quantity: i.quantity,
          businessVolume: i.businessVolume ?? 0,
          bv: i.businessVolume ?? 0,
        })),
        totals: {
          totalQuantity: cart.totalQuantity,
          totalAmount: cart.totalAmount,
        },
        payment: {
          mode: isDynamic ? "DYNAMIC_LINK" : isCashPaid ? "CASH" : isUpi ? "UPI" : "COD",
          status: isCashPaid ? "PAID" : "PENDING",
          ...(isUpi && paymentProofUrl && { proofUrl: paymentProofUrl }),
        },
        paymentMode: isDynamic ? "DYNAMIC_LINK" : isCashPaid ? "CASH" : isUpi ? "UPI" : "COD",
        paymentStatus: isCashPaid ? "PAID" : "PENDING",
        ...(isUpi && paymentProofUrl && { paymentProofUrl }),
      };

      const res = await apiFetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      // ✅ readApiBody is NOT generic in your project
      const body = await readApiBody(res);
      const data = body.json as any;

      if (!res.ok) {
        throw new Error(
          data?.message || data?.error || body.text || "Failed to create order"
        );
      }

      const orderId = data?.order?.id || data?.orderId || data?.id;

      dispatch(clearCart());
      showSuccessToast("Order placed successfully!");

      onClose();
      const successQs = new URLSearchParams();
      if (orderId) successQs.set("orderId", String(orderId));
      if (isDynamicCheckout) successQs.set("payment", "dynamic");
      const qs = successQs.toString();
      router.push(`/checkout/success${qs ? `?${qs}` : ""}`);
    } catch (err: any) {
      showErrorToast(err?.message || "Checkout failed");
    } finally {
      setLoading(false);
    }
  }

  if (!open) return null;

  const showUpi = !isDynamicCheckout && !cartMixedPaymentTypes && paymentMethod === "upi";
  const isPriceOnRequest = (item: CartItem) => isDynamicLinkPayment(item.paymentType) && !(item.price > 0);
  const totalLabel =
    items.some(isPriceOnRequest) && cart.totalAmount <= 0 ? "Price on request" : formatINR(cart.totalAmount);

  const missing = [
    form.fullName.trim().length < 2 && "your full name",
    form.mobile.trim().length !== 10 && "a 10-digit mobile number",
    showUpi && !paymentProofUrl && "your payment screenshot",
  ].filter((m): m is string => Boolean(m));

  return (
    <Sheet
      title="Checkout"
      onClose={() => !loading && onClose()}
      className="sm:max-w-2xl"
      footer={
        <>
          {!canSubmit && missing.length > 0 && (
            <p className="mb-3 text-sm text-[#1c2f5c]" role="status">
              <span className="font-semibold text-[#071c4d]">Still needed:</span> {missing.join(", ")}
            </p>
          )}
          <div className="flex items-center gap-3">
            <button
              type="button"
              disabled={loading}
              onClick={onClose}
              className={`cursor-pointer disabled:cursor-not-allowed disabled:opacity-60 max-sm:hidden! ${buttonClass("outline")}`}
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={!canSubmit || loading}
              onClick={placeOrder}
              className={`flex-1 cursor-pointer disabled:cursor-not-allowed disabled:opacity-60 ${buttonClass("success")}`}
            >
              {loading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> Placing Order...
                </>
              ) : (
                "Place Order"
              )}
            </button>
          </div>
        </>
      }
    >
      <div className="space-y-8 text-sm text-[#1c2f5c]">
        <section className="rounded-2xl bg-sky-50 p-4 sm:p-5">
          <h3 className="text-base! font-bold! text-[#071c4d]!">Order Summary</h3>
          <ul className="mt-3 space-y-3">
            {items.map((i) => (
              <li key={i.id} className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="font-semibold text-[#071c4d] [overflow-wrap:anywhere]">{i.name}</div>
                  <div className="mt-0.5 text-xs">
                    Qty: {i.quantity} • {isPriceOnRequest(i) ? "Price on request" : `${formatINR(i.price)} each`} •{" "}
                    {formatServiceBvLabel(i)}
                  </div>
                </div>
                {!isPriceOnRequest(i) && (
                  <div className="shrink-0 font-semibold text-[#071c4d]">{formatINR(i.price * i.quantity)}</div>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-sky-200 pt-3 text-[#071c4d]">
            <span className="font-semibold">Total</span>
            <span className="text-lg font-bold">{totalLabel}</span>
          </div>
        </section>

        <section>
          <h3 className="text-base! font-bold! text-[#071c4d]!">1. Your details</h3>
          {user?.email && (
            <p className="mt-1 text-xs [overflow-wrap:anywhere]">
              Logged in as <span className="font-semibold">{user.email}</span>
            </p>
          )}
          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            <AuthField
              id="checkoutName"
              label="Full Name *"
              Icon={User}
              value={form.fullName}
              onChange={(e) => setForm((s) => ({ ...s, fullName: e.target.value }))}
              autoComplete="name"
              placeholder="Enter your name"
              required
            />
            <AuthField
              id="checkoutMobile"
              label="Mobile Number *"
              Icon={Phone}
              type="tel"
              inputMode="numeric"
              value={form.mobile}
              onChange={(e) => setForm((s) => ({ ...s, mobile: onlyDigits(e.target.value).slice(0, 10) }))}
              autoComplete="tel-national"
              placeholder="10-digit number"
              hint="We'll contact you on this number if needed."
              required
            />
            <div className="sm:col-span-2">
              <AuthField
                id="checkoutEmail"
                label={<>Email <span className="font-normal">(optional)</span></>}
                Icon={Mail}
                type="email"
                value={form.email}
                onChange={(e) => setForm((s) => ({ ...s, email: e.target.value }))}
                autoComplete="email"
                placeholder="Enter your email"
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="checkoutNotes" className="mb-1.5 block font-semibold text-[#071c4d]">
                Notes <span className="font-normal">(optional)</span>
              </label>
              <textarea
                id="checkoutNotes"
                value={form.notes}
                onChange={(e) => setForm((s) => ({ ...s, notes: e.target.value }))}
                rows={2}
                className="resize-none rounded-xl! border-sky-200! text-base! text-[#071c4d] placeholder:text-slate-500 focus:border-sky-600! sm:text-sm!"
                placeholder="Timing, call before visit, etc."
              />
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-base! font-bold! text-[#071c4d]!">2. Payment</h3>
          {cartMixedPaymentTypes && (
            <p className="mt-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-800">
              Your cart mixes fixed UPI and dynamic payment link services. Please checkout them in separate orders.
            </p>
          )}
          {isDynamicCheckout && (
            <div className="mt-3 rounded-xl border border-sky-200 bg-sky-50 p-4">
              <p className="font-semibold text-[#071c4d]">Nothing to pay now</p>
              <p className="mt-1">
                After placing the order, our team will add a unique payment link (govt fee / variable amount). You can
                pay once the link appears in your orders.
              </p>
            </div>
          )}

          {showUpi && (
            <div className="mt-3 space-y-5 rounded-2xl border border-sky-200 p-4 sm:p-5">
              <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-start">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={qrImageUrl}
                  alt="UPI payment QR"
                  className="h-44 w-44 shrink-0 rounded-xl border border-sky-100 bg-white object-contain p-2"
                />
                <div className="w-full min-w-0 space-y-3">
                  <p>
                    <span className="block font-semibold text-[#071c4d]">Pay {formatINR(cart.totalAmount)} by UPI</span>
                    Scan the QR code with any UPI app, or pay to this UPI ID:
                  </p>
                  <p className="rounded-lg bg-sky-50 px-3 py-2.5 font-semibold text-[#071c4d] [overflow-wrap:anywhere]">
                    {effectiveUpiId}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {/* A phone can't scan its own screen */}
                    <a href={upiPayLink} className={`w-full sm:hidden! ${buttonClass("primary")}`}>
                      <Smartphone className="h-4 w-4" aria-hidden="true" /> Open UPI app
                    </a>
                    <button type="button" onClick={() => copyText(effectiveUpiId, "upi")} className={copyClass}>
                      {copiedField === "upi" ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                      {copiedField === "upi" ? "Copied" : "Copy UPI ID"}
                    </button>
                    <button type="button" onClick={() => copyText(upiPayLink, "link")} className={copyClass}>
                      {copiedField === "link" ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                      {copiedField === "link" ? "Copied" : "Copy payment link"}
                    </button>
                  </div>
                </div>
              </div>

              <div className="border-t border-sky-100 pt-5">
                <p className="font-semibold text-[#071c4d]">UPI Payment Screenshot *</p>
                <p className="mt-1">Upload payment proof. Your order will be confirmed after admin verification.</p>
                {paymentProofUrl && (
                  <p className="mt-3 flex items-center gap-2 font-semibold text-emerald-700" role="status">
                    <CircleCheck className="h-5 w-5" aria-hidden="true" /> Screenshot uploaded
                  </p>
                )}
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <label
                    className={`${proofUploading ? "cursor-wait opacity-60" : "cursor-pointer"} ${copyClass} focus-within:ring-2 focus-within:ring-sky-600`}
                  >
                    {proofUploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ImagePlus className="h-4 w-4" />}
                    {proofUploading ? "Uploading..." : paymentProofUrl ? "Change" : "Upload screenshot"}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleProofUpload}
                      className="sr-only"
                      disabled={proofUploading}
                    />
                  </label>
                  {paymentProofUrl && (
                    <button
                      type="button"
                      onClick={() => setPaymentProofUrl("")}
                      className="min-h-11 cursor-pointer px-2 font-semibold hover:text-red-700 hover:underline"
                    >
                      Remove
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </section>
      </div>
    </Sheet>
  );
}
