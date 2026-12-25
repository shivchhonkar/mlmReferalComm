"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { Phone, MessagesSquare, Megaphone } from "lucide-react";
import { apiFetch, readApiBody } from "@/lib/apiClient";

function AnnouncementMarquee({ text }: { readonly text: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLSpanElement>(null);
  const [shouldScroll, setShouldScroll] = useState(false);
  const [duration, setDuration] = useState(18);

  useEffect(() => {
    const container = containerRef.current;
    const measure = measureRef.current;
    if (!container || !measure) return;

    const update = () => {
      const overflow = measure.scrollWidth > container.clientWidth;
      setShouldScroll(overflow);
      if (overflow) {
        const seconds = Math.max(12, Math.min(40, measure.scrollWidth / 28));
        setDuration(seconds);
      }
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(container);
    return () => observer.disconnect();
  }, [text]);

  return (
    <div ref={containerRef} className="min-w-0 flex-1 overflow-hidden" aria-label={text}>
      <div
        className={shouldScroll ? "announcement-marquee-track" : "inline-flex"}
        style={shouldScroll ? ({ "--marquee-duration": `${duration}s` } as React.CSSProperties) : undefined}
      >
        <span ref={measureRef} className="whitespace-nowrap font-medium">
          {text}
        </span>
        {shouldScroll ? (
          <span className="whitespace-nowrap px-8 font-medium" aria-hidden="true">
            {text}
          </span>
        ) : null}
      </div>
    </div>
  );
}

function Announcement({ text }: { readonly text: string }) {
  return (
    <div className="flex min-w-0 items-center gap-2 text-xs text-white">
      <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-white/20">
        <Megaphone className="h-3 w-3" />
      </span>
      <span className="shrink-0 text-[10px] font-bold uppercase tracking-wide text-white/80">
        Announcement
      </span>
      <AnnouncementMarquee text={text} />
    </div>
  );
}

type TopStripProps = {
  readonly phone?: string;
  readonly whatsappNumber?: string;
  readonly showWhatsApp?: boolean;
  readonly facebookUrl?: string;
  readonly instagramUrl?: string;
  readonly linkedinUrl?: string;
  readonly youtubeUrl?: string;
  readonly timeZone?: string;
};

export default function TopStrip({
  phone = "+91 80457 86127",
  whatsappNumber,
  showWhatsApp = true,
  facebookUrl = 'https://www.facebook.com/',
  instagramUrl = 'https://www.instagram.com/',
  linkedinUrl = 'https://www.linkedin.com/',
  youtubeUrl = 'https://www.youtube.com/',
  timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone,
}: TopStripProps) {
  const [now, setNow] = useState<Date>(() => new Date());
  const [mounted, setMounted] = useState(false);
  const [notification, setNotification] = useState<{ message: string; isActive: boolean }>({
    message: "",
    isActive: false,
  });

  useEffect(() => {
    setMounted(true);
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    let cancelled = false;
    async function loadNotification() {
      try {
        const res = await apiFetch("/api/notification");
        const body = await readApiBody(res);
        if (!res.ok || cancelled) return;
        const data = (body.json as any)?.notification;
        if (!cancelled && data) {
          setNotification({
            message: typeof data.message === "string" ? data.message : "",
            isActive: !!data.isActive,
          });
        }
      } catch {
        // Silent fail to avoid breaking top strip.
      }
    }
    loadNotification();
    return () => {
      cancelled = true;
    };
  }, []);

  const formatted = useMemo(() => {
    return new Intl.DateTimeFormat(undefined, {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "2-digit",
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
      timeZone,
    }).format(now);
  }, [now, timeZone]);

  // The full date is too long to fit beside the phone number on phones
  const formattedShort = useMemo(
    () =>
      new Intl.DateTimeFormat(undefined, {
        weekday: "short",
        month: "short",
        day: "2-digit",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
        timeZone,
      }).format(now),
    [now, timeZone],
  );

  const activeNotification = useMemo(() => {
    if (!notification.isActive) return "";
    const msg = notification.message.trim();
    return msg.length > 0 ? msg : "";
  }, [notification.isActive, notification.message]);

  const socialItemClass =
    "inline-flex items-center justify-center w-8 h-8 rounded-full transition-colors " +
    "hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60";

  return (
    <div className="w-full text-white">
      {/* Brand strip */}
      <div className="bg-[#071c4d]">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="flex h-10 items-center justify-between gap-4">
            {/* Left: Phone + WhatsApp */}
            <div className="flex min-w-0 flex-1 items-center gap-3 text-sm">
             <a
                href={`tel:${phone.replaceAll(/\s+/g, "")}`}
                className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold hover:underline underline-offset-4"
                aria-label="Call phone number"
              >
                <Phone className="h-3 w-3" />
                <span className="whitespace-nowrap text-[11px] sm:text-sm">{phone}</span>
              </a>


              {showWhatsApp && whatsappNumber ? (
                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="hidden sm:inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold hover:bg-white/25 transition-colors"
                  aria-label="Chat on WhatsApp"
                >
                  <MessagesSquare className="h-4 w-4" />
                  WhatsApp
                </a>
              ) : null}

              {activeNotification ? (
                <div className="hidden min-w-0 max-w-[560px] flex-1 rounded-full border border-white/25 bg-white/10 px-3 py-1 lg:block">
                  <Announcement text={activeNotification} />
                </div>
              ) : null}
            </div>

            {/* Right: Social + Date Time */}
            <div className="flex shrink-0 items-center gap-3">
              {/* Social icons */}
              <div className="hidden md:flex items-center gap-1">
                {facebookUrl !== "#" && (
                  <Link href={facebookUrl} target="_blank" rel="noreferrer" className={socialItemClass} aria-label="Facebook">
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                  </Link>
                )}
                {instagramUrl !== "#" && (
                  <Link href={instagramUrl} target="_blank" rel="noreferrer" className={socialItemClass} aria-label="Instagram">
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                  </Link>
                )}
                {linkedinUrl !== "#" && (
                  <Link href={linkedinUrl} target="_blank" rel="noreferrer" className={socialItemClass} aria-label="LinkedIn">
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                  </Link>
                )}
                {youtubeUrl !== "#" && (
                  <Link href={youtubeUrl} target="_blank" rel="noreferrer" className={socialItemClass} aria-label="YouTube">
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                  </Link>
                )}
              </div>

              {/* Date time */}
              <div className="text-[11px] sm:text-sm whitespace-nowrap font-semibold opacity-95" suppressHydrationWarning>
                {mounted ? (
                  <>
                    <span className="sm:hidden">{formattedShort}</span>
                    <span className="hidden sm:inline">{formatted}</span>
                  </>
                ) : '\u00A0'}
              </div>
            </div>
          </div>

          {/* Phones and tablets: announcement gets its own full-width row */}
          {activeNotification ? (
            <div className="border-t border-white/15 py-1.5 lg:hidden">
              <Announcement text={activeNotification} />
            </div>
          ) : null}
        </div>
      </div>
      {/* subtle separator */}
      <div className="h-px bg-black/10" />
    </div>
  );
}
