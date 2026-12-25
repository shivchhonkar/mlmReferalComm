"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";

// These pages have their own background and bottom spacing, so the footer sits directly below them
const publicPages = [
  "/about",
  "/services",
  "/cart",
  "/checkout",
  "/contact",
  "/business-opportunity",
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password",
  "/terms",
  "/privacy",
];

export default function SiteFooter() {
  const pathname = usePathname();
  const isPublicPage = pathname === "/" || publicPages.some((p) => pathname === p || pathname.startsWith(`${p}/`));
  const iconBtn =
    "inline-flex items-center justify-center w-9 h-9 rounded-full border border-white/40 text-white hover:border-white hover:bg-white/10 transition";

  return (
    <footer className={`${isPublicPage ? "" : "mt-20 "}bg-[#071c4d] text-white`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <Image src="/brand/sambhariya-icon.png" alt="" width={64} height={64} />
              <div>
                <div className="font-serif text-3xl font-bold italic leading-none text-white">Sambhariya</div>
                <div className="mt-1.5 text-sm font-bold tracking-[0.2em] text-emerald-400">MARKETING</div>
              </div>
            </div>
            <p className="mt-3 text-sm text-sky-100 max-w-sm">
              Referral • Growth • Services Marketplace — list services, build your referral network,
              and earn commission on each successful referral.
            </p>

            <div className="mt-5 flex items-center gap-2">
              <Link href="#" className={iconBtn} aria-label="Facebook">
                <Facebook className="h-4 w-4" />
              </Link>
              <Link href="#" className={iconBtn} aria-label="Instagram">
                <Instagram className="h-4 w-4" />
              </Link>
              <Link href="#" className={iconBtn} aria-label="LinkedIn">
                <Linkedin className="h-4 w-4" />
              </Link>
              <Link href="#" className={iconBtn} aria-label="YouTube">
                <Youtube className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Links */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="lg:border-l lg:border-white/20 lg:pl-8">
              <h4 className="font-bold! text-white! mb-3">Platform</h4>
              <ul className="space-y-2 text-sm">
                <li><Link prefetch={false} href="/services" className="text-sky-100 hover:text-white transition-colors">Services</Link></li>
                <li><Link prefetch={false} href="/business-opportunity" className="text-sky-100 hover:text-white transition-colors">Opportunity</Link></li>
                <li><Link prefetch={false} href="/referrals" className="text-sky-100 hover:text-white transition-colors">Referrals</Link></li>
              </ul>
            </div>

            <div className="lg:border-l lg:border-white/20 lg:pl-8">
              <h4 className="font-bold! text-white! mb-3">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/about" className="text-sky-100 hover:text-white transition-colors">About</Link></li>
                <li><Link prefetch={false} href="/about/vision" className="text-sky-100 hover:text-white transition-colors">Vision</Link></li>
                <li><Link prefetch={false} href="/about/success-stories" className="text-sky-100 hover:text-white transition-colors">Success Stories</Link></li>
                <li><Link prefetch={false} href="/contact" className="text-sky-100 hover:text-white transition-colors">Contact</Link></li>
              </ul>
            </div>

            <div className="lg:border-l lg:border-white/20 lg:pl-8">
              <h4 className="font-bold! text-white! mb-3">Account</h4>
              <ul className="space-y-2 text-sm">
                <li><Link prefetch={false} href="/login" className="text-sky-100 hover:text-white transition-colors">Sign In</Link></li>
                <li><Link prefetch={false} href="/register" className="text-sky-100 hover:text-white transition-colors">Register</Link></li>
              </ul>
            </div>

            <div className="lg:border-l lg:border-white/20 lg:pl-8">
              <h4 className="font-bold! text-white! mb-3">Support</h4>
              <ul className="space-y-2 text-sm">
                <li><Link prefetch={false} href="/contact" className="text-sky-100 hover:text-white transition-colors">Help Center</Link></li>
                <li><Link prefetch={false} href="/privacy" className="text-sky-100 hover:text-white transition-colors">Privacy Policy</Link></li>
                <li><Link prefetch={false} href="/terms" className="text-sky-100 hover:text-white transition-colors">Terms</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/20 pt-6 flex flex-col sm:flex-row gap-3 items-center justify-between">
          <p className="text-sm text-sky-100">© 2026 Sambhariya Marketing. All rights reserved.</p>
          <div className="flex flex-col items-center sm:items-end gap-1">
            {/* <p className="text-xs text-gray-500">Built for referrals, growth & marketplace success.</p> */}
            <p className="text-xs text-sky-100">
              Designed & Developed by{" "}
              <a
                href="https://www.shribi.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-emerald-400 hover:text-emerald-300 hover:underline"
              >
                SHRIBI
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
