import Link from "next/link";
import { ArrowRight, BookOpen, Eye, Layers, Quote, Star, Target, Users } from "lucide-react";
import { CtaBanner, IconBadge, PageHero, SectionHeading, buttonClass, cardClass } from "@/app/_components/PageSections";

const cards = [
  {
    href: "/about/story",
    title: "Our Story",
    desc: "Learn how Sambhariya Marketing was built to empower communities through transparent reward systems.",
    Icon: BookOpen,
  },
  {
    href: "/about/vision",
    title: "Vision",
    desc: "Explore our vision for a transparent, scalable platform that rewards network growth.",
    Icon: Target,
  },
  {
    href: "/about/success-stories",
    title: "Success Stories",
    desc: "Read inspiring stories from our thriving community members.",
    Icon: Star,
  },
];

const values = [
  { title: "Transparent BV", desc: "Clear income distribution", Icon: Eye },
  { title: "Community Growth", desc: "Referral-first platform", Icon: Users },
  { title: "Scalable System", desc: "Built for long-term use", Icon: Layers },
];

const leadershipMessage = [
  "Sambhariya Group ने एक ऐसे सिस्टम की शुरुआत की है जहाँ हर इंसान की मेहनत को सम्मान मिलता है और उसकी पहचान सिर्फ़ एक ग्राहक बनकर नहीं रह जाती। यहाँ हर व्यक्ति को एक वैल्यू पार्टनर माना जाता है। आज Sambhariya Group को देशभर के लोग तेजी से अपनाने लगे हैं। वजह साफ़ है— यह प्लेटफ़ॉर्म पारदर्शी है, सुरक्षित है और सबसे महत्वपूर्ण—कमाई को स्थायी बनाता है।",
  "हम उन सभी लोगों का दिल से आभार व्यक्त करते हैं जिन्होंने Sambhariya Group पर भरोसा किया, प्लेटफ़ॉर्म को अपनाया और इसे घर-घर तक पहुँचाने में मदद की। आपका भरोसा ही हमारी सबसे बड़ी ताकत है।",
  "अब हमारी आप सभी से एक ही अपील है— जितने ज़्यादा लोगों को Sambhariya Group से जोड़ेंगे, उतनी ही आपकी फ़्यूचर इनकम मजबूत होती जाएगी। यह सिर्फ़ एक रेफ़रल सिस्टम नहीं, बल्कि आपके परिवार के लिए एक दीर्घकालिक फाइनेंशियल सिक्योरिटी प्लान है।",
  "आज ही अपना नेटवर्क बढ़ाइए, ज्यादा से ज्यादा लोगों को रेफर कीजिए और भविष्य के लिए अपनी फिक्स्ड कमाई सुनिश्चित कीजिए। Sambhariya Group के साथ कदम बढ़ाइए— क्योंकि यहां ग्राहक नहीं, परिवार बनता हैं।",
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-sky-50/60">
      <PageHero
        title="About"
        highlight="Sambhariya"
        description="Discover our mission, vision, and the success stories that define our community."
        crumbs={[{ label: "About" }]}
        aside={
          <ul className="space-y-3">
            {values.map(({ title, desc, Icon }, i) => (
              <li key={title} className={`flex items-center gap-4 p-4 ${cardClass}`}>
                <IconBadge Icon={Icon} color={i % 2 ? "emerald" : "sky"} />
                <div>
                  <div className="font-semibold text-[#071c4d]">{title}</div>
                  <div className="text-sm text-[#1c2f5c]">{desc}</div>
                </div>
              </li>
            ))}
          </ul>
        }
      >
        <Link prefetch={false} href="/register" className={buttonClass("primary")}>
          Create Account <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link prefetch={false} href="/services" className={buttonClass("outline")}>
          Browse Services
        </Link>
      </PageHero>

      <div className="mx-auto max-w-7xl space-y-14 px-4 py-14 sm:px-6 lg:px-8">
        <section className={`mx-auto max-w-4xl overflow-hidden ${cardClass}`}>
          <div className="flex items-center gap-4 bg-[#062a6b] px-6 py-5 sm:px-10">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-600 text-white">
              <Quote className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="text-xl! font-semibold! text-white!">Message from Leadership</h2>
          </div>
          <div className="p-6 sm:p-10">
            <div lang="hi" className="space-y-4 text-base leading-loose text-[#1c2f5c]">
              {leadershipMessage.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-8 border-l-4 border-emerald-600 pl-4">
              <div lang="hi" className="text-sm text-[#1c2f5c]">भवदीय</div>
              <div className="text-lg font-bold text-[#071c4d]">PK Sambhariya</div>
              <div className="text-sm text-[#1c2f5c]">Managing Director Sambhariya Group</div>
            </div>
          </div>
        </section>

        <section>
          <SectionHeading description="Learn more about our story, vision, and community achievements.">
            Explore <span className="text-emerald-600">More</span>
          </SectionHeading>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {cards.map(({ href, title, desc, Icon }, i) => (
              <Link
                key={href}
                href={href}
                prefetch={false}
                className={`group flex flex-col p-6 transition hover:-translate-y-0.5 hover:shadow-md ${cardClass}`}
              >
                <IconBadge Icon={Icon} color={i % 2 ? "emerald" : "sky"} />
                <h3 className="mt-5 text-lg! font-bold! text-[#071c4d]!">{title}</h3>
                <p className="mb-5 mt-2 text-sm leading-relaxed text-[#1c2f5c]">{desc}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700">
                  Explore {title}
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <CtaBanner
          title="Ready to get started?"
          description="Join the platform and explore services that generate BV and growth."
          primary={{ label: "Create Account", href: "/register" }}
          secondary={{ label: "Browse Services", href: "/services" }}
        />
      </div>
    </div>
  );
}
