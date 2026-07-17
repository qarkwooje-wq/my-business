"use client";

import { Film, Mail, Instagram } from "lucide-react";
import { siteConfig, footerData } from "@/lib/data";

export function SiteFooter() {
  return (
    <footer className="border-t border-clay-100 bg-paper-soft">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">

        <div className="mt-14 grid gap-10 sm:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-clay-500 text-paper">
                <Film className="h-3.5 w-3.5" strokeWidth={1.75} />
              </span>
              <span className="font-display text-base font-bold text-ink">{siteConfig.name}</span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-soft">
              {footerData.orgName}. 수집된 정보는 서비스 개선 목적에만 사용됩니다.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-faint">문의</p>
            <ul className="mt-4 space-y-2 text-sm text-ink-soft">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-clay-500" /> {footerData.contactEmail}
              </li>
              <li>{footerData.region}</li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-faint">페이지</p>
            <ul className="mt-4 space-y-2 text-sm text-ink-soft">
              {footerData.links.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:text-clay-600 inline-flex items-center gap-1.5">
                    {link.label === "인스타그램" && <Instagram className="h-3.5 w-3.5" />}
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-12 font-accent italic text-xs text-ink-faint">
          © 2026 {siteConfig.name}.
        </p>
      </div>
    </footer>
  );
}
