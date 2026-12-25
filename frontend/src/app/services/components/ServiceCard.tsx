"use client";

import { useState } from "react";
import { BadgePercent, Heart, Sparkles } from "lucide-react";
import type { Service } from "@/store/slices/serviceSlice";
import { formatServiceBvLabel, isDynamicLinkPayment } from "@/lib/servicePayment";
import CartControl from "./CartControl";
import ServiceImage from "./ServiceImage";
import ServicePrice, { hasDiscount } from "./ServicePrice";

interface ServiceCardProps {
  service: Service;
  onSelect?: (service: Service) => void;
}

const badgeClass = "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold text-white shadow-sm";

export default function ServiceCard({ service, onSelect }: ServiceCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false);

  const discountPercent = hasDiscount(service)
    ? Math.round(((service.originalPrice! - service.price) / service.originalPrice!) * 100)
    : 0;
  const status = service.status || "active";

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-sky-100 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative aspect-[16/10] overflow-hidden bg-sky-50">
        <ServiceImage src={service.image} alt={service.name} />

        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          {service.isFeatured && (
            <span className={`${badgeClass} bg-orange-600`}>
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> Featured
            </span>
          )}
          {isDynamicLinkPayment(service.paymentType) && (
            <span className={`${badgeClass} bg-sky-700`}>Payment link</span>
          )}
          {discountPercent > 0 && (
            <span className={`${badgeClass} bg-red-600`}>
              <BadgePercent className="h-3.5 w-3.5" aria-hidden="true" /> {discountPercent}% OFF
            </span>
          )}
        </div>
      </div>

      {/* Sits above the card-wide details button */}
      <button
        type="button"
        onClick={() => setIsWishlisted((v) => !v)}
        className="absolute right-3 top-3 z-20 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/95 shadow-sm transition hover:shadow-md"
        aria-label={`Wishlist ${service.name}`}
        aria-pressed={isWishlisted}
      >
        <Heart className={`h-5 w-5 transition-colors ${isWishlisted ? "fill-red-500 text-red-500" : "text-slate-500"}`} />
      </button>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-base! font-bold! leading-snug! text-[#071c4d]!">
          {/* after:inset-0 makes the whole card open the details */}
          <button
            type="button"
            onClick={() => onSelect?.(service)}
            className="line-clamp-2 cursor-pointer text-left after:absolute after:inset-0 after:z-10 after:rounded-2xl group-hover:text-sky-700 focus-visible:outline-none! focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-sky-600"
          >
            {service.name}
          </button>
        </h3>

        {service.shortDescription && (
          <p className="mt-1.5 line-clamp-2 text-sm text-[#1c2f5c]">{service.shortDescription}</p>
        )}

        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-medium">
          <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-emerald-800">
            {formatServiceBvLabel(service)}
          </span>
          <span
            className={`rounded-full px-2.5 py-1 ${
              status === "active" ? "bg-sky-100 text-sky-800" : "bg-slate-100 text-slate-700"
            }`}
          >
            {status === "active" ? "In Stock" : status.replaceAll("_", " ")}
          </span>
        </div>

        <div className="mt-auto pt-4">
          <ServicePrice service={service} />
          <div className="relative z-20 mt-3">
            <CartControl service={service} />
          </div>
        </div>
      </div>
    </article>
  );
}
