"use client";

import { useMemo, useState } from "react";
import { Clock, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { IconBadge, PageHero, buttonClass, cardClass } from "@/app/_components/PageSections";
import { apiFetch } from "@/lib/apiClient";
import { showSuccessToast, showErrorToast } from "@/lib/toast";

const fieldClass =
  "mt-2 rounded-xl! border-sky-200! px-4! py-3! text-base! text-[#071c4d] placeholder:text-slate-500 focus:border-sky-600! sm:text-sm!";
const labelClass = "block text-sm font-semibold text-[#071c4d]";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const contact = useMemo(
    () => ({
      email: process.env.NEXT_PUBLIC_EMAIL,
      phone: process.env.NEXT_PUBLIC_PHONE,
      hours: process.env.NEXT_PUBLIC_BUSINESS_HOURS,
      addressLine: process.env.NEXT_PUBLIC_LOCATION,
    }),
    []
  );

  const resetForm = () =>
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await apiFetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        showSuccessToast("Thanks! Your message has been sent successfully.");
        resetForm();
      } else {
        const errorData = await response.json().catch(() => ({}));
        showErrorToast(errorData?.error || "Failed to send message. Please try again.");
      }
    } catch (error) {
      console.error("Contact form submission error:", error);
      showErrorToast("Network error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const phoneHref = `tel:${contact.phone?.replaceAll(/\s/g, "")}`;

  const details = [
    { Icon: Mail, label: "Email", value: contact.email, href: `mailto:${contact.email}` },
    { Icon: Phone, label: "Phone", value: contact.phone, href: phoneHref },
    { Icon: Clock, label: "Business Hours", value: contact.hours },
    { Icon: MapPin, label: "Location", value: contact.addressLine },
  ].filter((item) => item.value);

  return (
    <div className="min-h-screen bg-sky-50/60">
      <PageHero
        title="Contact"
        highlight="Us"
        description="Have questions about services, referrals, or marketplace setup? Send a message and we’ll respond soon."
        crumbs={[{ label: "Contact" }]}
      >
        <a href={phoneHref} className={buttonClass("primary")}>
          <Phone className="h-4 w-4" aria-hidden="true" /> Call now
        </a>
        <a href={`mailto:${contact.email}`} className={buttonClass("outline")}>
          <Mail className="h-4 w-4" aria-hidden="true" /> Email us
        </a>
      </PageHero>

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 px-4 py-14 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:px-8">
        <section className={`p-6 sm:p-8 ${cardClass}`}>
          <h2 className="text-2xl! font-bold! text-[#071c4d]!">Send us a message</h2>
          <p className="mt-1 text-sm text-[#1c2f5c]">Share your query and our team will get back to you.</p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className={labelClass}>Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={fieldClass}
                  placeholder="Your full name"
                  required
                  autoComplete="name"
                />
              </div>
              <div>
                <label htmlFor="email" className={labelClass}>Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={fieldClass}
                  placeholder="you@example.com"
                  required
                  autoComplete="email"
                />
              </div>
            </div>

            <div>
              <label htmlFor="subject" className={labelClass}>Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className={fieldClass}
                placeholder="How can we help you?"
                required
              />
            </div>

            <div>
              <label htmlFor="message" className={labelClass}>Message</label>
              {/* The API rejects messages shorter than 10 characters */}
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={6}
                minLength={10}
                aria-describedby="message-hint"
                className={fieldClass}
                placeholder="Tell us more about how we can assist you..."
                required
              />
              <p id="message-hint" className="mt-1 text-xs text-[#1c2f5c]">At least 10 characters.</p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <button
                type="submit"
                disabled={isSubmitting}
                className={`${buttonClass("success")} shrink-0 cursor-pointer disabled:cursor-not-allowed disabled:opacity-60`}
              >
                {isSubmitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Send className="h-4 w-4" aria-hidden="true" />
                )}
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
              <p className="text-xs text-[#1c2f5c]">
                By submitting, you agree to be contacted back regarding your query.
              </p>
            </div>
          </form>
        </section>

        <div className="space-y-6">
          <section className={`p-6 sm:p-8 ${cardClass}`}>
            <h2 className="text-2xl! font-bold! text-[#071c4d]!">Get in Touch</h2>
            <p className="mt-1 text-sm text-[#1c2f5c]">Reach out via email/phone or during business hours.</p>
            <ul className="mt-6 space-y-5">
              {details.map(({ Icon, label, value, href }, i) => (
                <li key={label} className="flex items-center gap-4">
                  <IconBadge Icon={Icon} color={i % 2 ? "emerald" : "sky"} />
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[#071c4d]">{label}</div>
                    {href ? (
                      <a href={href} className="text-sm text-sky-700 [overflow-wrap:anywhere] hover:underline">{value}</a>
                    ) : (
                      <div className="text-sm text-[#1c2f5c]">{value}</div>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl bg-[#062a6b] p-6 text-white sm:p-8">
            <h2 className="text-lg! font-bold! text-white!">Need faster support?</h2>
            <p className="mt-2 text-sm text-sky-100">For urgent queries, call us during business hours.</p>
            <a href={phoneHref} className={`mt-5 ${buttonClass("success")}`}>
              <Phone className="h-4 w-4" aria-hidden="true" /> {contact.phone}
            </a>
          </section>
        </div>
      </div>
    </div>
  );
}
