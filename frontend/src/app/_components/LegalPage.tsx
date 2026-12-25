import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, CalendarDays, ChevronDown } from "lucide-react";
import { PageHero, cardClass } from "./PageSections";

export type LegalSection = { id: string; title: string; body: ReactNode };

type LegalPageProps = {
  readonly title: string;
  readonly highlight: string;
  readonly description: string;
  readonly updated: string;
  readonly sections: LegalSection[];
  readonly related: { label: string; href: string };
};

function Contents({ sections }: { readonly sections: LegalSection[] }) {
  return (
    <ol className="space-y-0.5">
      {sections.map(({ id, title }, i) => (
        <li key={id}>
          <a
            href={`#${id}`}
            className="flex gap-2 rounded-lg px-3 py-2.5 text-sm text-[#1c2f5c] hover:bg-sky-50 hover:text-sky-700 lg:py-1.5"
          >
            <span className="w-5 shrink-0 text-right font-semibold text-sky-700">{i + 1}.</span>
            {title}
          </a>
        </li>
      ))}
    </ol>
  );
}

/** Terms and privacy: a contents list beside (or, on phones, above) numbered, linkable sections. */
export function LegalPage({ title, highlight, description, updated, sections, related }: LegalPageProps) {
  return (
    <div className="min-h-screen bg-sky-50/60">
      <PageHero title={title} highlight={highlight} description={description} crumbs={[{ label: `${title} ${highlight}` }]}>
        <p className="inline-flex items-center gap-2 self-start rounded-full bg-white px-4 py-2 text-sm font-medium text-[#071c4d]">
          <CalendarDays className="h-4 w-4 text-sky-600" aria-hidden="true" />
          Last updated: {updated}
        </p>
      </PageHero>

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[18rem_1fr] lg:gap-10 lg:px-8 lg:py-14">
        <details className={`group lg:hidden ${cardClass}`}>
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between px-5 py-3 font-semibold text-[#071c4d] [&::-webkit-details-marker]:hidden">
            On this page
            <ChevronDown className="h-5 w-5 text-sky-600 transition group-open:rotate-180" aria-hidden="true" />
          </summary>
          <nav aria-label="On this page" className="border-t border-sky-100 p-2">
            <Contents sections={sections} />
          </nav>
        </details>

        <nav
          aria-label="On this page"
          className={`sticky top-28 hidden max-h-[calc(100vh-8rem)] overflow-y-auto p-4 lg:block ${cardClass}`}
        >
          <p className="px-3 pb-2 font-semibold text-[#071c4d]">On this page</p>
          <Contents sections={sections} />
        </nav>

        <div className="min-w-0">
          <article className={`divide-y divide-sky-100 px-5 sm:px-10 ${cardClass}`}>
            {sections.map(({ id, title: heading, body }, i) => (
              <section key={id} id={id} className="scroll-mt-28 py-7 sm:py-8">
                <h2 className="text-xl! font-bold! text-[#071c4d]!">
                  <span className="text-sky-600">{i + 1}.</span> {heading}
                </h2>
                <div className="mt-3 max-w-3xl space-y-3 text-base leading-relaxed text-[#1c2f5c] [&_strong]:text-[#071c4d] [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
                  {body}
                </div>
              </section>
            ))}
          </article>

          <Link
            prefetch={false}
            href={related.href}
            className={`mt-6 flex items-center justify-between gap-4 p-5 font-semibold text-[#071c4d] hover:border-sky-300 hover:text-sky-700 ${cardClass}`}
          >
            <span>
              <span className="block text-sm font-normal text-[#1c2f5c]">Also read</span>
              {related.label}
            </span>
            <ArrowRight className="h-5 w-5 text-sky-600" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
