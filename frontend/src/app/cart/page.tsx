"use client";

import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, ChevronRight, Minus, Plus, ShieldCheck, ShoppingCart, Trash2, Undo2 } from "lucide-react";

import CheckoutDrawer from "./CheckoutDrawer";
import { buttonClass, cardClass } from "@/app/_components/PageSections";
import ServiceImage from "@/app/services/components/ServiceImage";

import { formatINR } from "@/lib/format";
import { formatServiceBvLabel, isDynamicLinkPayment } from "@/lib/servicePayment";
import { apiFetch, readApiBody } from "@/lib/apiClient";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import type { CartItem, CartState } from "@/store/slices/cartSlice";
import { clearCart, hydrateCart, removeItem, updateQty } from "@/store/slices/cartSlice";
import { setServices } from "@/store/slices/serviceSlice";
import { showErrorToast } from "@/lib/toast";

const stepClass = "flex h-11 w-11 cursor-pointer items-center justify-center text-sky-700 transition hover:bg-sky-100";

const isPriceOnRequest = (item: CartItem) => isDynamicLinkPayment(item.paymentType) && !(item.price > 0);

/**
 * ✅ Only this component uses useSearchParams()
 * ✅ Parent wraps this component with <Suspense />
 */
function CartCheckoutParamHandler({
  onOpenCheckout,
}: {
  onOpenCheckout: () => void;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const user = useAppSelector((s) => s.user.profile);

  // Auto open checkout when user returns from login/register with ?checkout=1
  useEffect(() => {
    const shouldOpen = searchParams.get("checkout") === "1";
    if (!shouldOpen || !user) return;
    onOpenCheckout();
    // Drop the parameter, or checkout would open again every time the user closes it
    router.replace("/cart", { scroll: false });
  }, [searchParams, user, onOpenCheckout, router]);

  // If user visits /cart?checkout=1 but not logged in -> redirect to login
  useEffect(() => {
    const shouldOpen = searchParams.get("checkout") === "1";
    if (shouldOpen && !user) {
      const next = encodeURIComponent("/cart?checkout=1");
      router.replace(`/login?next=${next}`);
    }
  }, [searchParams, user, router]);

  return null;
}

export default function CartPage() {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const cart = useAppSelector((s) => s.cart);
  const user = useAppSelector((s) => s.user.profile);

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
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const openCheckout = useCallback(() => setCheckoutOpen(true), []);

  // The saved cart loads in the browser, so don't flash "empty" before it arrives
  const [ready, setReady] = useState(false);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- runs once, together with the cart loading
    setReady(true);
  }, []);

  // The cart as it was before the last removal, for "Undo"
  const [removed, setRemoved] = useState<{ label: string; cart: CartState } | null>(null);

  function handleRemove(item: CartItem) {
    setRemoved({ label: `${item.name} was removed.`, cart });
    dispatch(removeItem({ id: item.id }));
  }

  function handleQuantity(item: CartItem, quantity: number) {
    setRemoved(null);
    dispatch(updateQty({ id: item.id, quantity }));
  }

  function handleClear() {
    setRemoved({ label: "Your cart was cleared.", cart });
    dispatch(clearCart());
  }

  function handleUndo() {
    if (removed) dispatch(hydrateCart(removed.cart));
    setRemoved(null);
  }

  const priceOnRequest = items.some(isPriceOnRequest);
  // Hide a ₹0 total when the only price is still to be quoted
  const totalLabel = priceOnRequest && cart.totalAmount <= 0 ? "Price on request" : formatINR(cart.totalAmount);

  useEffect(() => {
    if (catalogServices.length > 0) return;
    let cancelled = false;
    async function loadCatalog() {
      try {
        const res = await apiFetch("/api/services");
        const body = await readApiBody(res);
        if (cancelled || !res.ok) return;
        const list = (body.json as { services?: unknown[] })?.services ?? [];
        dispatch(setServices(list as Parameters<typeof setServices>[0]));
      } catch {
        // Optional enrichment for BV labels on direct /cart visits.
      }
    }
    loadCatalog();
    return () => {
      cancelled = true;
    };
  }, [catalogServices.length, dispatch]);

  function handleCheckoutClick() {
    if (!user) {
      showErrorToast("Please login or signup to continue checkout.");
      const next = encodeURIComponent("/cart?checkout=1");
      router.push(`/login?next=${next}`);
      return;
    }
    setCheckoutOpen(true);
  }

  return (
    <div className="min-h-screen bg-sky-50/60">
      {/* ✅ REQUIRED: Suspense boundary for useSearchParams */}
      <Suspense fallback={null}>
        <CartCheckoutParamHandler onOpenCheckout={openCheckout} />
      </Suspense>

      <section className="bg-gradient-to-br from-sky-50 via-sky-100 to-sky-200">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-end sm:justify-between sm:px-6 lg:px-8">
          <div>
            <nav aria-label="Breadcrumb">
              <ol className="flex items-center gap-1.5 text-sm text-[#1c2f5c]">
                <li>
                  <Link prefetch={false} href="/" className="hover:text-sky-700 hover:underline">Home</Link>
                </li>
                <li className="flex items-center gap-1.5">
                  <ChevronRight className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />
                  <span aria-current="page" className="font-semibold text-[#071c4d]">Cart</span>
                </li>
              </ol>
            </nav>
            <h1 className="mt-3 text-3xl! font-bold! tracking-tight text-[#071c4d]! sm:text-4xl!">
              Your <span className="text-emerald-600">Cart</span>
            </h1>
            <p className="mt-2 text-[#1c2f5c]">Review your selected services and proceed when you’re ready.</p>
          </div>
          <Link
            prefetch={false}
            href="/services"
            className="inline-flex min-h-11 items-center gap-2 self-start text-sm font-semibold text-sky-700 hover:underline sm:self-auto"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Continue Shopping
          </Link>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <div role="status">
          {removed && (
            <div className={`mb-6 flex items-center justify-between gap-4 py-2 pl-5 pr-2 text-sm text-[#071c4d] ${cardClass}`}>
              <span className="min-w-0 [overflow-wrap:anywhere]">{removed.label}</span>
              <button
                type="button"
                onClick={handleUndo}
                className="inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-2 rounded-lg px-3 font-semibold text-sky-700 hover:bg-sky-50"
              >
                <Undo2 className="h-4 w-4" aria-hidden="true" /> Undo
              </button>
            </div>
          )}
        </div>

        {!ready ? (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_22rem]" aria-hidden="true">
            <div className={`h-44 animate-pulse ${cardClass}`} />
            <div className={`h-64 animate-pulse ${cardClass}`} />
          </div>
        ) : items.length === 0 ? (
          <div className={`mx-auto max-w-2xl px-6 py-12 text-center ${cardClass}`}>
            <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-sky-100 text-sky-600">
              <ShoppingCart className="h-9 w-9" aria-hidden="true" />
            </span>
            <h2 className="mt-6 text-2xl! font-bold! text-[#071c4d]!">Your Cart is Empty</h2>
            <p className="mx-auto mt-2 max-w-md text-[#1c2f5c]">
              Browse services and start earning through referrals and trusted providers.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link prefetch={false} href="/services" className={buttonClass("success")}>
                Explore Services <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link prefetch={false} href="/" className={buttonClass("outline")}>
                Go to Home
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1fr_22rem] lg:gap-8">
            <section aria-label="Services in your cart">
              <div className="mb-2 flex items-center justify-between">
                <h2 className="text-lg! font-bold! text-[#071c4d]!">
                  {cart.totalQuantity} {cart.totalQuantity === 1 ? "item" : "items"}
                </h2>
                <button
                  type="button"
                  onClick={handleClear}
                  className="min-h-11 cursor-pointer text-sm font-semibold text-[#1c2f5c] hover:text-red-700 hover:underline"
                >
                  Clear Cart
                </button>
              </div>

              <ul className="space-y-4">
                {items.map((item) => (
                  <li key={item.id} className={`p-4 sm:p-5 ${cardClass}`}>
                    <div className="flex gap-4">
                      <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-sky-100 sm:h-28 sm:w-28 [&_svg]:h-8 [&_svg]:w-8">
                        <ServiceImage src={catalogServices.find((s) => s._id === item.id)?.image} alt="" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="text-base! font-semibold! text-[#071c4d]! [overflow-wrap:anywhere] sm:text-lg!">
                          <Link
                            prefetch={false}
                            href={`/services?serviceId=${encodeURIComponent(item.id)}`}
                            className="hover:text-sky-700 hover:underline"
                          >
                            {item.name}
                          </Link>
                        </h3>
                        <div className="mt-1.5 flex flex-wrap items-center gap-2">
                          <span className="text-sm text-[#1c2f5c]">
                            {isPriceOnRequest(item) ? "Price on request" : `${formatINR(item.price)} each`}
                          </span>
                          <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
                            {formatServiceBvLabel(item)}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-sky-100 pt-4">
                      <div className="flex items-center gap-1 sm:gap-3">
                        <div className="flex items-center overflow-hidden rounded-xl border border-sky-200 bg-sky-50">
                          <button
                            type="button"
                            className={`${stepClass} disabled:cursor-not-allowed disabled:text-slate-400 disabled:hover:bg-transparent`}
                            onClick={() => handleQuantity(item, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                            aria-label="Decrease quantity"
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <span className="min-w-8 text-center font-bold text-[#071c4d]" aria-live="polite">
                            <span className="sr-only">Quantity </span>
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            className={stepClass}
                            onClick={() => handleQuantity(item, item.quantity + 1)}
                            aria-label="Increase quantity"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemove(item)}
                          aria-label={`Remove ${item.name}`}
                          className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-lg px-2 text-sm font-semibold text-[#1c2f5c] hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" /> Remove
                        </button>
                      </div>
                      {!isPriceOnRequest(item) && (
                        <div className="ml-auto text-lg font-bold text-[#071c4d]">
                          <span className="sr-only">Subtotal </span>
                          {formatINR(item.price * item.quantity)}
                        </div>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-label="Order summary" className={`p-5 sm:p-6 lg:sticky lg:top-28 ${cardClass}`}>
              <h2 className="text-lg! font-bold! text-[#071c4d]!">Order Summary</h2>
              <dl className="mt-4 space-y-3 text-sm text-[#1c2f5c]">
                <div className="flex justify-between gap-4">
                  <dt>Items</dt>
                  <dd className="font-semibold text-[#071c4d]">{cart.totalQuantity}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-t border-sky-100 pt-3">
                  <dt className="text-base font-semibold text-[#071c4d]">Subtotal</dt>
                  <dd className="text-xl font-bold text-[#071c4d]">{totalLabel}</dd>
                </div>
              </dl>

              <p className="mt-4 rounded-xl bg-sky-50 p-4 text-sm leading-relaxed text-[#1c2f5c]">
                <span className="block font-semibold text-[#071c4d]">How payment works</span>
                {items.some((item) => isDynamicLinkPayment(item.paymentType))
                  ? "Place your order first. Our team then adds a payment link to it, which you'll find in your orders."
                  : "Pay by UPI at checkout and upload the payment screenshot. Your order is confirmed once we verify it."}
              </p>

              <button
                type="button"
                onClick={handleCheckoutClick}
                className={`mt-5 w-full cursor-pointer max-lg:hidden! ${buttonClass("success")}`}
              >
                Proceed to Checkout <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <p className="mt-4 flex items-center justify-center gap-2 text-xs text-[#1c2f5c]">
                <ShieldCheck className="h-4 w-4 text-emerald-600" aria-hidden="true" /> Reliable &amp; Secure
              </p>
            </section>
          </div>
        )}
      </div>

      {/* Phones and tablets: keep the total and checkout within reach */}
      {ready && items.length > 0 && (
        <div className="sticky bottom-0 z-30 border-t border-sky-200 bg-white px-4 py-3 shadow-[0_-4px_16px_rgba(7,28,77,0.08)] sm:px-6 lg:hidden">
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0">
              <div className="text-xs text-[#1c2f5c]">Subtotal</div>
              <div className="font-bold text-[#071c4d]">{totalLabel}</div>
            </div>
            <button type="button" onClick={handleCheckoutClick} className={`cursor-pointer px-6! ${buttonClass("success")}`}>
              Checkout <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      <CheckoutDrawer open={checkoutOpen} onClose={() => setCheckoutOpen(false)} />
    </div>
  );
}
