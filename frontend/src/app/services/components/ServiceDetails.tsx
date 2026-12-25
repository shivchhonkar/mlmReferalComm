"use client";

import type { Service } from "@/store/slices/serviceSlice";
import { formatServiceBvLabel, isDynamicLinkPayment } from "@/lib/servicePayment";
import CartControl from "./CartControl";
import ServiceImage from "./ServiceImage";
import ServicePrice from "./ServicePrice";
import Sheet from "./Sheet";

type ServiceDetailsProps = {
  readonly service: Service;
  readonly categoryName: string;
  readonly subcategoryName: string;
  readonly onClose: () => void;
};

export default function ServiceDetails({ service, categoryName, subcategoryName, onClose }: ServiceDetailsProps) {
  const status = service.status ?? "active";
  const rows = [
    { label: "Business Volume", value: formatServiceBvLabel(service) },
    { label: "Status", value: status === "active" ? "In Stock" : status.replaceAll("_", " ") },
    { label: "Category", value: categoryName },
    { label: "Subcategory", value: subcategoryName },
  ].filter((row) => row.value && row.value !== "—");

  return (
    <Sheet
      title={service.name}
      onClose={onClose}
      className="sm:max-w-3xl"
      footer={
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <ServicePrice service={service} />
          <div className="sm:w-56">
            <CartControl service={service} />
          </div>
        </div>
      }
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="aspect-[4/3] self-start overflow-hidden rounded-2xl border border-sky-100">
          <ServiceImage src={service.image} alt={service.name} />
        </div>
        <div>
          {service.shortDescription && <p className="mb-4 text-[#1c2f5c]">{service.shortDescription}</p>}
          <dl className="divide-y divide-sky-100 rounded-2xl bg-sky-50 px-4">
            {rows.map(({ label, value }) => (
              <div key={label} className="flex items-center justify-between gap-4 py-3 text-sm">
                <dt className="text-[#1c2f5c]">{label}</dt>
                <dd className="text-right font-semibold text-[#071c4d]">{value}</dd>
              </div>
            ))}
          </dl>
          {isDynamicLinkPayment(service.paymentType) && (
            <p className="mt-3 text-xs text-[#1c2f5c]">
              BV is calculated from the final order price when payment is confirmed.
            </p>
          )}
        </div>
      </div>
      {service.description && (
        <div className="mt-6">
          <h3 className="text-base! font-bold! text-[#071c4d]!">Description</h3>
          <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-[#1c2f5c]">{service.description}</p>
        </div>
      )}
    </Sheet>
  );
}
