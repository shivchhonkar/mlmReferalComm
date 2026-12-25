import { apiUrl } from "@/lib/apiClient";
import { PageHero } from "@/app/_components/PageSections";
import ServicesCategoryClient from "@/app/services/ServicesCategoryClient";
import { headers } from "next/headers";
import type { Service } from "@/store/slices/serviceSlice";
import type { Category } from "@/store/slices/categorySlice";

// import sampleData from "./sample.json";

export const runtime = "nodejs";

async function toAbsolute(url: string) {
  if (!url.startsWith("/")) return url;

  const h = await headers();
  const proto = h.get("x-forwarded-proto") ?? "http";
  const host = h.get("x-forwarded-host") ?? h.get("host");
  const origin = host ? `${proto}://${host}` : process.env.NEXT_PUBLIC_API_BASE_URL ?? "";

  return origin ? `${origin}${url}` : url;
}

async function getServices() {
  try {
    const url = apiUrl("/api/services");
    const absoluteUrl = await toAbsolute(url);

    const res = await fetch(absoluteUrl, { cache: "no-store" });
    if (!res.ok) return [];

    const data = await res.json();
    return (data.services as Service[]) || [];
  } catch {
    return [];
  }
}

async function getCategories() {
  try {
    const url = apiUrl("/api/categories");
    const absoluteUrl = await toAbsolute(url);
    const res = await fetch(absoluteUrl, { cache: "no-store" });
    if (!res.ok) return [];
    const data = await res.json();
    return (data.categories as Category[]) || [];
  } catch {
    return [];
  }
}

export type Subcategory = {
  _id: string;
  name: string;
  slug: string;
  code: string;
  categoryId: string | { _id: string; name: string; code: string };
  sortOrder?: number;
  createdAt?: string;
};

async function getSubcategories() {
  try {
    const url = apiUrl("/api/subcategories");
    const absoluteUrl = await toAbsolute(url);
    const res = await fetch(absoluteUrl, { cache: "no-store" });
    if (!res.ok) return [];
    const data = await res.json();
    return (data.subcategories as Subcategory[]) || [];
  } catch {
    return [];
  }
}

export default async function ServicesPage({
  searchParams,
}: {
  searchParams?: { serviceId?: string | string[] } | Promise<{ serviceId?: string | string[] }>;
}) {
  const [services, categories, subcategories] = await Promise.all([
    getServices(),
    getCategories(),
    getSubcategories(),
  ]);

  const resolvedSearchParams = await Promise.resolve(searchParams);
  const serviceIdParam = resolvedSearchParams?.serviceId;
  const selectedServiceId = Array.isArray(serviceIdParam) ? serviceIdParam[0] : serviceIdParam;

  const filteredServices = selectedServiceId
    ? services.filter((service) => {
        const sid = String(selectedServiceId).trim();
        return (
          String(service?._id ?? "") === sid ||
          String((service as Service & { id?: string }).id ?? "") === sid ||
          String(service?.slug ?? "") === sid
        );
      })
    : services;

  return (
    <div className="min-h-screen bg-sky-50/60">
      <PageHero
        title="Services"
        highlight="Marketplace"
        description={
          <>
            Browse services to generate{" "}
            <strong className="font-semibold text-[#071c4d]">Business Volume (BV)</strong> and grow your
            referral income.
          </>
        }
        crumbs={[{ label: "Services" }]}
      />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <ServicesCategoryClient
          services={filteredServices}
          categories={categories}
          subcategories={subcategories}
          isSingleService={Boolean(selectedServiceId)}
        />
      </div>
    </div>
  );
}
