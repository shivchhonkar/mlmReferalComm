"use client";

import { useId } from "react";
import type { Category } from "@/store/slices/categorySlice";

export type Subcategory = {
  _id: string;
  name: string;
  slug: string;
  code: string;
  categoryId: string | { _id: string; name: string; code: string };
  sortOrder?: number;
  createdAt?: string;
};

export type FilterValues = {
  category: string;
  subcategory: string;
  priceMin: string;
  priceMax: string;
};

type ServiceFiltersProps = {
  readonly values: FilterValues;
  readonly onChange: (patch: Partial<FilterValues>) => void;
  readonly categories: Category[];
  /** Subcategories of the selected category */
  readonly subcategories: Subcategory[];
  readonly countByCategory: Record<string, number>;
  readonly totalCount: number;
};

const pricePresets = [
  { label: "Under ₹1,000", min: "", max: "1000" },
  { label: "₹1,000 – ₹5,000", min: "1000", max: "5000" },
  { label: "₹5,000 – ₹10,000", min: "5000", max: "10000" },
  { label: "Above ₹10,000", min: "10000", max: "" },
];

const pillClass = (active: boolean) =>
  `min-h-10 cursor-pointer rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${
    active
      ? "border-sky-600 bg-sky-600 text-white"
      : "border-sky-200 bg-white text-[#1c2f5c] hover:border-sky-400 hover:bg-sky-50"
  }`;

const labelClass = "mb-2 block text-sm font-bold text-[#071c4d]";
const selectClass =
  "h-11 cursor-pointer rounded-xl! border-sky-200! py-0! text-base! text-[#071c4d] disabled:cursor-not-allowed disabled:bg-slate-100! disabled:text-slate-500 sm:text-sm!";

/** Filter fields, shared by the desktop sidebar and the mobile sheet. */
export default function ServiceFilters({
  values,
  onChange,
  categories,
  subcategories,
  countByCategory,
  totalCount,
}: ServiceFiltersProps) {
  const id = useId();
  const minInvalid =
    values.priceMin !== "" && values.priceMax !== "" && Number(values.priceMin) > Number(values.priceMax);

  let subcategoryPlaceholder = "All Subcategories";
  if (!values.category) subcategoryPlaceholder = "Select a category first";
  else if (subcategories.length === 0) subcategoryPlaceholder = "No subcategories";

  return (
    <div className="space-y-5">
      <div>
        <label htmlFor={`${id}-category`} className={labelClass}>Category</label>
        <select
          id={`${id}-category`}
          value={values.category}
          onChange={(e) => onChange({ category: e.target.value, subcategory: "" })}
          className={selectClass}
        >
          <option value="">All Categories ({totalCount})</option>
          {categories.map((c) => (
            <option key={c._id} value={c._id}>
              {c.name} ({countByCategory[c._id] ?? 0})
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor={`${id}-subcategory`} className={labelClass}>Subcategory</label>
        <select
          id={`${id}-subcategory`}
          value={values.subcategory}
          onChange={(e) => onChange({ subcategory: e.target.value })}
          disabled={subcategories.length === 0}
          className={selectClass}
        >
          <option value="">{subcategoryPlaceholder}</option>
          {subcategories.map((sub) => (
            <option key={sub._id} value={sub._id}>{sub.name}</option>
          ))}
        </select>
      </div>

      <fieldset>
        <legend className={labelClass}>Price</legend>
        <div className="flex flex-wrap gap-2">
          {pricePresets.map(({ label, min, max }) => {
            const active = values.priceMin === min && values.priceMax === max;
            return (
              <button
                key={label}
                type="button"
                aria-pressed={active}
                onClick={() => onChange(active ? { priceMin: "", priceMax: "" } : { priceMin: min, priceMax: max })}
                className={pillClass(active)}
              >
                {label}
              </button>
            );
          })}
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3">
          {(
            [
              { key: "priceMin", label: "Min (₹)", placeholder: "0" },
              { key: "priceMax", label: "Max (₹)", placeholder: "Any" },
            ] as const
          ).map(({ key, label, placeholder }) => (
            <div key={key}>
              <label htmlFor={`${id}-${key}`} className="mb-1 block text-xs font-medium text-[#1c2f5c]">
                {label}
              </label>
              <input
                id={`${id}-${key}`}
                type="number"
                inputMode="numeric"
                min={0}
                value={values[key]}
                onChange={(e) => onChange({ [key]: e.target.value })}
                placeholder={placeholder}
                aria-invalid={minInvalid}
                className="h-11 rounded-xl! border-sky-200! text-base! text-[#071c4d] sm:text-sm!"
              />
            </div>
          ))}
        </div>
        {minInvalid && (
          <p role="alert" className="mt-2 text-xs font-medium text-red-700">
            Min price is higher than max price.
          </p>
        )}
      </fieldset>
    </div>
  );
}
