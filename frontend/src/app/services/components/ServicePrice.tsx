import { formatINR } from "@/lib/format";
import { isDynamicLinkPayment } from "@/lib/servicePayment";
import type { Service } from "@/store/slices/serviceSlice";

export const isPriceOnRequest = (service: Service) =>
  isDynamicLinkPayment(service.paymentType) && !(service.price > 0);

export const hasDiscount = (service: Service) =>
  typeof service.originalPrice === "number" && service.originalPrice > service.price;

export default function ServicePrice({ service }: { readonly service: Service }) {
  if (isPriceOnRequest(service)) {
    return <span className="text-lg font-bold text-[#071c4d]">Price on request</span>;
  }
  return (
    <span className="flex flex-wrap items-baseline gap-x-2">
      <span className="text-xl font-bold text-[#071c4d]">{formatINR(service.price ?? 0)}</span>
      {hasDiscount(service) && (
        <span className="text-sm text-slate-500 line-through">{formatINR(service.originalPrice!)}</span>
      )}
    </span>
  );
}
