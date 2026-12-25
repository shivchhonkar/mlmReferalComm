import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { buttonClass, cardClass } from "@/app/_components/PageSections";
import CopyOrderId from "./CopyOrderId";

// Checkout currently offers UPI and payment-link orders only. Add steps here if cash or pay-later is enabled.
const upiSteps = [
  { title: "Order placed", desc: "We have received your order and payment screenshot." },
  { title: "Payment review", desc: "Our team checks your UPI payment proof." },
  { title: "Order confirmed", desc: "Your order status updates once the payment is verified." },
];

const paymentLinkSteps = [
  { title: "Order placed", desc: "We have received your order. There is nothing to pay yet." },
  { title: "Payment link added", desc: "Our team adds a unique payment link for this order (govt fee / variable amount)." },
  { title: "You pay", desc: "Pay once the link appears on your orders page." },
];

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams?: Promise<{ orderId?: string; payment?: string }>;
}) {
  const params = (await (searchParams ?? Promise.resolve({}))) as {
    orderId?: string;
    payment?: string;
  };
  const orderId = typeof params.orderId === "string" ? params.orderId : undefined;
  const steps = params.payment === "dynamic" ? paymentLinkSteps : upiSteps;

  return (
    <div className="bg-gradient-to-br from-sky-50 via-sky-100 to-sky-200">
      <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 sm:py-14">
        <div className={`p-5 sm:p-10 ${cardClass}`}>
          <div className="text-center">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-600 text-white ring-8 ring-emerald-100">
              <Check className="h-8 w-8" strokeWidth={3} aria-hidden="true" />
            </span>
            <h1 className="mt-6 text-3xl! font-bold! text-[#071c4d]!">
              Order <span className="text-emerald-600">placed</span>
            </h1>
            <p className="mt-2 text-[#1c2f5c]">Thank you! Here is what happens next.</p>
          </div>

          {orderId && (
            <div className="mt-6 flex items-center justify-between gap-3 rounded-xl border border-sky-100 bg-sky-50 py-2 pl-4 pr-2">
              <div className="min-w-0">
                <div className="text-xs text-[#1c2f5c]">Order ID</div>
                <div className="font-mono text-sm font-semibold text-[#071c4d] [overflow-wrap:anywhere]">{orderId}</div>
              </div>
              <CopyOrderId orderId={orderId} />
            </div>
          )}

          <ol className="mt-8">
            {steps.map(({ title, desc }, i) => (
              <li key={title} className="relative flex gap-4 pb-6 last:pb-0">
                {i < steps.length - 1 && (
                  <span className="absolute bottom-0 left-4 top-8 w-0.5 -translate-x-1/2 bg-sky-200" aria-hidden="true" />
                )}
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                    i === 0 ? "bg-emerald-600 text-white" : "border-2 border-sky-300 bg-white text-sky-700"
                  }`}
                >
                  {i === 0 ? (
                    <>
                      <Check className="h-4 w-4" strokeWidth={3} aria-hidden="true" />
                      <span className="sr-only">Done</span>
                    </>
                  ) : (
                    i + 1
                  )}
                </span>
                <div className="pt-1">
                  <div className="font-semibold text-[#071c4d]">{title}</div>
                  <p className="mt-0.5 text-sm leading-relaxed text-[#1c2f5c]">{desc}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/dashboard/orders" className={`sm:flex-1 ${buttonClass("success")}`}>
              View orders <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/services" className={`sm:flex-1 ${buttonClass("outline")}`}>
              Browse services
            </Link>
          </div>
        </div>

        <p className="mt-5 text-center text-sm text-[#1c2f5c]">
          Questions about your order?{" "}
          <Link prefetch={false} href="/contact" className="font-semibold text-sky-700 hover:underline">
            Contact us
          </Link>
        </p>
      </div>
    </div>
  );
}
