"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Package, Search, SlidersHorizontal, X } from "lucide-react";

import { useAppDispatch } from "@/store/hooks";
import { setServices, type Service } from "@/store/slices/serviceSlice";
import { setCategories, type Category } from "@/store/slices/categorySlice";
import { buttonClass, cardClass } from "@/app/_components/PageSections";
import { formatINR } from "@/lib/format";
import ServiceDetails from "./components/ServiceDetails";
import ServiceFilters, { type FilterValues, type Subcategory } from "./components/ServiceFilters";
import ServicesGrid from "./components/ServicesGrid";
import Sheet from "./components/Sheet";

const noFilters: FilterValues = { category: "", subcategory: "", priceMin: "", priceMax: "" };

const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "rating", label: "Highest Rated" },
  { value: "date-new", label: "Newest First" },
  { value: "date-old", label: "Oldest First" },
] as const;

type SortBy = (typeof sortOptions)[number]["value"];

function getServiceCategoryId(service: Service): string {
  const raw = (service as any).categoryId;
  if (typeof raw === "object" && raw?._id) return String(raw._id);
  return String(raw ?? "");
}

function getServiceSubcategoryId(service: Service): string {
  const raw = (service as any).subcategoryId;
  if (typeof raw === "object" && raw?._id) return String(raw._id);
  return String(raw ?? "");
}

function normalizeText(value: unknown): string {
  return String(value ?? "").trim().toLowerCase();
}

const getCategoryId = (sub: Subcategory) =>
  typeof sub.categoryId === "object" ? sub.categoryId?._id : sub.categoryId;

const pluralize = (n: number) => `${n} ${n === 1 ? "service" : "services"}`;

export default function ServicesCategoryClient({
  services,
  categories,
  subcategories = [],
  isSingleService = false,
}: {
  services: Service[];
  categories: Category[];
  subcategories?: Subcategory[];
  /** True when the page was opened from a link to one service (?serviceId=) */
  isSingleService?: boolean;
}) {
  const dispatch = useAppDispatch();

  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState<FilterValues>(noFilters);
  const [sortBy, setSortBy] = useState<SortBy>("featured");
  const [showSidebar, setShowSidebar] = useState(true);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const { category: selectedCategory, subcategory: selectedSubcategory, priceMin, priceMax } = filters;
  const updateFilters = (patch: Partial<FilterValues>) => setFilters((prev) => ({ ...prev, ...patch }));

  useEffect(() => {
    dispatch(setServices(services));
    dispatch(setCategories(categories));
  }, [dispatch, services, categories]);

  const subcategoriesForCategory = useMemo(
    () => (selectedCategory ? subcategories.filter((s) => getCategoryId(s) === selectedCategory) : []),
    [subcategories, selectedCategory]
  );

  const countByCategory = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const service of services) {
      const id = getServiceCategoryId(service);
      counts[id] = (counts[id] ?? 0) + 1;
    }
    return counts;
  }, [services]);

  const filteredServices = useMemo(() => {
    let result = services;

    const q = searchTerm.trim().toLowerCase();
    if (q) {
      result = result.filter(
        (s) => s.name.toLowerCase().includes(q) || s.shortDescription?.toLowerCase().includes(q)
      );
    }

    if (selectedCategory) {
      result = result.filter((s) => getServiceCategoryId(s) === selectedCategory);
    }

    if (selectedSubcategory) {
      const selectedSub = subcategories.find((s) => s._id === selectedSubcategory);
      const selectedTokens = new Set(
        [
          selectedSubcategory,
          selectedSub?.name,
          selectedSub?.slug,
          selectedSub?.code,
        ]
          .map((v) => normalizeText(v))
          .filter(Boolean)
      );

      result = result.filter((s) => {
        const raw = (s as any).subcategoryId;
        const serviceTokens = new Set<string>();
        serviceTokens.add(normalizeText(getServiceSubcategoryId(s)));

        if (typeof raw === "string") serviceTokens.add(normalizeText(raw));
        if (typeof raw === "object" && raw) {
          serviceTokens.add(normalizeText((raw as any)._id));
          serviceTokens.add(normalizeText((raw as any).name));
          serviceTokens.add(normalizeText((raw as any).slug));
          serviceTokens.add(normalizeText((raw as any).code));
        }

        for (const token of selectedTokens) {
          if (token && serviceTokens.has(token)) return true;
        }
        return false;
      });
    }

    const min = priceMin !== "" ? parseFloat(priceMin) : null;
    const max = priceMax !== "" ? parseFloat(priceMax) : null;
    if (min !== null && !Number.isNaN(min)) {
      result = result.filter((s) => s.price >= min);
    }
    if (max !== null && !Number.isNaN(max)) {
      result = result.filter((s) => s.price <= max);
    }

    switch (sortBy) {
      case "price-low":
        return [...result].sort((a, b) => a.price - b.price);
      case "price-high":
        return [...result].sort((a, b) => b.price - a.price);
      case "rating":
        return [...result].sort(
          (a, b) => ((b as any).rating || 0) - ((a as any).rating || 0)
        );
      case "date-new":
        return [...result].sort((a, b) => {
          const da = (a as any).createdAt ? new Date((a as any).createdAt).getTime() : 0;
          const db = (b as any).createdAt ? new Date((b as any).createdAt).getTime() : 0;
          return db - da;
        });
      case "date-old":
        return [...result].sort((a, b) => {
          const da = (a as any).createdAt ? new Date((a as any).createdAt).getTime() : 0;
          const db = (b as any).createdAt ? new Date((b as any).createdAt).getTime() : 0;
          return da - db;
        });
      case "featured":
      default:
        return [...result].sort(
          (a, b) =>
            (Boolean((b as any).isFeatured) ? 1 : 0) - (Boolean((a as any).isFeatured) ? 1 : 0)
        );
    }
  }, [services, searchTerm, selectedCategory, selectedSubcategory, subcategories, priceMin, priceMax, sortBy]);

  // Browse by category by default; searching, filtering or sorting gives one flat list
  // so results stay in the order the visitor asked for.
  const sections = useMemo(() => {
    const isBrowsing =
      !searchTerm.trim() && !selectedCategory && sortBy === "featured" && categories.length > 0;
    if (!isBrowsing) return [{ id: "results", name: "", services: filteredServices }];

    const categoryIds = new Set(categories.map((c) => c._id));
    return [
      ...categories.map((c) => ({
        id: c._id,
        name: c.name,
        services: filteredServices.filter((s) => getServiceCategoryId(s) === c._id),
      })),
      {
        id: "uncategorized",
        name: "Other Services",
        // Includes services whose category no longer exists
        services: filteredServices.filter((s) => !categoryIds.has(getServiceCategoryId(s))),
      },
    ].filter((section) => section.services.length > 0);
  }, [searchTerm, selectedCategory, sortBy, categories, filteredServices]);

  const getCategoryName = (service: Service) => {
    const raw = (service as any).categoryId;
    if (typeof raw === "object" && raw?.name) return String(raw.name);
    const categoryId = getServiceCategoryId(service);
    return categories.find((c) => c._id === categoryId)?.name || String(raw || "—");
  };
  const getSubcategoryName = (service: Service) => {
    const raw = (service as any).subcategoryId;
    if (typeof raw === "object" && raw?.name) return String(raw.name);
    const subId = getServiceSubcategoryId(service);
    const byId = subcategories.find((s) => s._id === subId)?.name;
    if (byId) return byId;
    if (typeof raw === "string") {
      const rawNorm = normalizeText(raw);
      const byOther =
        subcategories.find(
          (s) =>
            normalizeText(s.name) === rawNorm ||
            normalizeText(s.slug) === rawNorm ||
            normalizeText(s.code) === rawNorm
        )?.name || raw;
      return byOther;
    }
    return "—";
  };

  const priceLabel = () => {
    if (priceMin && priceMax) return `${formatINR(Number(priceMin))} – ${formatINR(Number(priceMax))}`;
    return priceMin ? `From ${formatINR(Number(priceMin))}` : `Up to ${formatINR(Number(priceMax))}`;
  };

  // Active filters, each removable on its own
  const chips = [
    selectedCategory && {
      label: categories.find((c) => c._id === selectedCategory)?.name ?? "Category",
      clear: () => updateFilters({ category: "", subcategory: "" }),
    },
    selectedSubcategory && {
      label: subcategories.find((s) => s._id === selectedSubcategory)?.name ?? "Subcategory",
      clear: () => updateFilters({ subcategory: "" }),
    },
    (priceMin || priceMax) && {
      label: priceLabel(),
      clear: () => updateFilters({ priceMin: "", priceMax: "" }),
    },
  ].filter((chip) => !!chip);

  const hasSearch = searchTerm.trim() !== "";
  const clearAll = () => {
    setFilters(noFilters);
    setSearchTerm("");
  };

  const filterCountBadge = chips.length > 0 && (
    <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-emerald-600 px-1 text-xs font-bold text-white">
      {chips.length}
    </span>
  );

  const filterFields = (
    <ServiceFilters
      values={filters}
      onChange={updateFilters}
      categories={categories}
      subcategories={subcategoriesForCategory}
      countByCategory={countByCategory}
      totalCount={services.length}
    />
  );

  return (
    <div className="lg:flex lg:items-start lg:gap-8">
      {/* Desktop filters */}
      <aside
        id="service-filters"
        aria-label="Filters"
        className={`sticky top-20 hidden max-h-[calc(100dvh-6rem)] w-72 shrink-0 overflow-y-auto p-5 ${
          showSidebar ? "lg:block" : ""
        } ${cardClass}`}
      >
        <div className="mb-5 flex min-h-8 items-center justify-between">
          <h2 className="flex items-center gap-2 text-lg! font-bold! text-[#071c4d]!">
            <SlidersHorizontal className="h-5 w-5 text-sky-600" aria-hidden="true" /> Filters
          </h2>
          <div className="flex items-center gap-2">
            {chips.length > 0 && (
              <button
                type="button"
                onClick={() => setFilters(noFilters)}
                className="cursor-pointer text-sm font-semibold text-sky-700 hover:underline"
              >
                Reset
              </button>
            )}
            <button
              type="button"
              onClick={() => setShowSidebar(false)}
              className="-mr-2 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#1c2f5c] transition hover:bg-sky-50"
              aria-label="Hide filters"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
        {filterFields}
      </aside>

      <div className="min-w-0 flex-1">
        {isSingleService && (
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-sky-100 px-5 py-3 text-sm text-[#1c2f5c]">
            <span>You&apos;re viewing a service shared with you.</span>
            <Link prefetch={false} href="/services" className="font-semibold text-sky-700 hover:underline">
              View all services
            </Link>
          </div>
        )}

        {/* Toolbar */}
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setShowSidebar((v) => !v)}
            aria-expanded={showSidebar}
            aria-controls="service-filters"
            className="hidden h-12 cursor-pointer items-center gap-2 rounded-xl border border-sky-200 bg-white px-5 text-sm font-semibold text-[#071c4d] transition hover:bg-sky-50 lg:inline-flex"
          >
            <SlidersHorizontal className="h-4 w-4 text-sky-600" aria-hidden="true" />
            {showSidebar ? "Hide filters" : "Show filters"}
            {filterCountBadge}
          </button>

          <div className="relative w-full sm:w-auto sm:flex-1">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-sky-600"
              aria-hidden="true"
            />
            <input
              type="text"
              role="searchbox"
              enterKeyHint="search"
              aria-label="Search services"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search services..."
              className="h-12 rounded-xl! border-sky-200! pl-12! pr-12! text-base! text-[#071c4d] sm:text-sm!"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm("")}
                className="absolute right-0 top-0 flex h-12 w-12 cursor-pointer items-center justify-center text-slate-500 hover:text-[#071c4d]"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setShowMobileFilters(true)}
            aria-haspopup="dialog"
            className="inline-flex h-12 flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border border-sky-200 bg-white px-5 text-sm font-semibold text-[#071c4d] transition hover:bg-sky-50 sm:flex-none lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4 text-sky-600" aria-hidden="true" />
            Filters
            {filterCountBadge}
          </button>

          <select
            aria-label="Sort services"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortBy)}
            className="h-12 w-auto! min-w-0 flex-1 cursor-pointer rounded-xl! border-sky-200! py-0! text-sm font-semibold text-[#071c4d] sm:flex-none"
          >
            {sortOptions.map(({ value, label }) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </div>

        {/* Result count + active filters */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <p className="mr-2 text-sm text-[#1c2f5c]" aria-live="polite">
            {filteredServices.length === services.length
              ? pluralize(services.length)
              : `Showing ${filteredServices.length} of ${pluralize(services.length)}`}
          </p>
          {chips.map(({ label, clear }) => (
            <button
              key={label}
              type="button"
              onClick={clear}
              aria-label={`Remove filter: ${label}`}
              className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full bg-sky-100 px-3 text-sm font-medium text-sky-800 transition hover:bg-sky-200"
            >
              {label} <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ))}
          {chips.length + (hasSearch ? 1 : 0) > 1 && (
            <button
              type="button"
              onClick={clearAll}
              className="min-h-9 cursor-pointer px-2 text-sm font-semibold text-sky-700 hover:underline"
            >
              Clear all
            </button>
          )}
        </div>

        {/* Results */}
        {filteredServices.length > 0 ? (
          <div className="mt-6 space-y-10">
            {sections.map((section) => (
              <section key={section.id}>
                {section.name && (
                  <div className="mb-4 flex items-baseline justify-between gap-4">
                    <h2 className="text-xl! font-bold! text-[#071c4d]!">{section.name}</h2>
                    <span className="shrink-0 text-sm text-[#1c2f5c]">{pluralize(section.services.length)}</span>
                  </div>
                )}
                <ServicesGrid
                  services={section.services}
                  onSelectService={setSelectedService}
                  wide={!showSidebar}
                />
              </section>
            ))}
          </div>
        ) : (
          <div className={`mt-6 px-6 py-14 text-center ${cardClass}`}>
            <Package className="mx-auto h-12 w-12 text-sky-300" aria-hidden="true" />
            <h2 className="mt-4 text-lg! font-bold! text-[#071c4d]!">No services found</h2>
            <p className="mx-auto mt-1 max-w-md text-sm text-[#1c2f5c]">
              {hasSearch || chips.length > 0
                ? "Try a different search, or remove some filters."
                : "Check back soon for new services."}
            </p>
            {(hasSearch || chips.length > 0) && (
              <button type="button" onClick={clearAll} className={`mt-5 cursor-pointer ${buttonClass("primary")}`}>
                Clear search and filters
              </button>
            )}
          </div>
        )}
      </div>

      {showMobileFilters && (
        <Sheet
          title="Filters"
          onClose={() => setShowMobileFilters(false)}
          footer={
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setFilters(noFilters)}
                disabled={chips.length === 0}
                className={`cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 ${buttonClass("outline")}`}
              >
                Reset
              </button>
              <button
                type="button"
                onClick={() => setShowMobileFilters(false)}
                className={`flex-1 cursor-pointer ${buttonClass("primary")}`}
              >
                Show {pluralize(filteredServices.length)}
              </button>
            </div>
          }
        >
          {filterFields}
        </Sheet>
      )}

      {selectedService && (
        <ServiceDetails
          service={selectedService}
          categoryName={getCategoryName(selectedService)}
          subcategoryName={getSubcategoryName(selectedService)}
          onClose={() => setSelectedService(null)}
        />
      )}
    </div>
  );
}
