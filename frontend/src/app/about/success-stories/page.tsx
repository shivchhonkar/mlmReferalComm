import { IndianRupee, Quote, Users } from "lucide-react";
import { CtaBanner, PageHero, cardClass } from "@/app/_components/PageSections";

type Story = {
  name: string;
  roleLine: string;
  quote: string;
  earned: string;
  referrals: string;
};

const stories: Story[] = [
  {
    name: "Rajiv Kapoor",
    roleLine: "Top Network Leader • Level 7",
    quote:
      "With consistent mentoring and transparent BV tracking, I scaled my downline faster than expected and built predictable monthly income.",
    earned: "₹1,50,000",
    referrals: "180+",
  },
  {
    name: "Chaitanya",
    roleLine: "Growth Champion • Level 6",
    quote:
      "The platform made it easy to focus on team growth. Real-time reports helped me make better decisions and improve conversions.",
    earned: "₹1,20,000",
    referrals: "140+",
  },
  {
    name: "Radhika",
    roleLine: "Community Builder • Level 5",
    quote:
      "I started part-time and still saw strong results. Clear income logs and downline insights gave me full confidence in the process.",
    earned: "₹95,000",
    referrals: "110+",
  },
  {
    name: "Shivam Sharma",
    roleLine: "Rising Performer • Level 5",
    quote:
      "The referral structure is simple and scalable. Once my team became active, my monthly earnings started growing steadily.",
    earned: "₹90,000",
    referrals: "105+",
  },
];

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("");

export default function SuccessStoriesPage() {
  return (
    <div className="min-h-screen bg-sky-50/60">
      <PageHero
        title="Success"
        highlight="Stories"
        description="Inspiring journeys from our community members—focused on clarity, trust, and sustainable growth."
        crumbs={[{ label: "About", href: "/about" }, { label: "Success Stories" }]}
      />

      <div className="mx-auto max-w-7xl space-y-14 px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          {stories.map((s, i) => (
            <figure key={s.name} className={`relative flex flex-col p-6 transition hover:shadow-md sm:p-8 ${cardClass}`}>
              <Quote className="absolute right-6 top-6 h-10 w-10 text-sky-100" aria-hidden="true" />

              <figcaption className="flex items-center gap-4 pr-12">
                <span
                  className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-lg font-bold text-white ${
                    i % 2 ? "bg-emerald-600" : "bg-sky-600"
                  }`}
                  aria-hidden="true"
                >
                  {initials(s.name)}
                </span>
                <span>
                  <span className="block text-lg font-bold text-[#071c4d]">{s.name}</span>
                  <span className="block text-sm text-[#1c2f5c]">{s.roleLine}</span>
                </span>
              </figcaption>

              <blockquote className="mb-6 mt-5 leading-relaxed text-[#1c2f5c]">“{s.quote}”</blockquote>

              <dl className="mt-auto grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-emerald-50 p-4">
                  <dt className="flex items-center gap-1.5 text-xs text-[#1c2f5c]">
                    <IndianRupee className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" /> Earned
                  </dt>
                  <dd className="mt-1 text-lg font-bold text-[#071c4d] sm:text-xl">{s.earned}</dd>
                </div>
                <div className="rounded-xl bg-sky-50 p-4">
                  <dt className="flex items-center gap-1.5 text-xs text-[#1c2f5c]">
                    <Users className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" /> Referrals
                  </dt>
                  <dd className="mt-1 text-lg font-bold text-[#071c4d] sm:text-xl">{s.referrals}</dd>
                </div>
              </dl>
            </figure>
          ))}
        </div>

        <CtaBanner
          title="Ready to write your success story?"
          description="Join members building networks and earning through a clear BV model."
          primary={{ label: "Get Started", href: "/register" }}
          secondary={{ label: "Browse Services", href: "/services" }}
        />
      </div>
    </div>
  );
}
