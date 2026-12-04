"use client";
import { languages } from "@/data/languages";

/**
 * The 11 native-script names in one row (spec section 4). Scrolls horizontally on mobile.
 * Each name carries its own lang attribute so screen readers pronounce it correctly.
 */
export function LanguageStrip({ className = "", dark = false }) {
  return (
    <ul aria-label="Supported languages" className={`flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] ${className}`}>
      {languages.map((l) => (
        <li key={l.code} className="shrink-0">
          <span
            lang={l.code}
            title={l.name}
            className={`inline-block whitespace-nowrap rounded-full border px-3.5 py-1.5 text-[13.5px] leading-[1.6] ${dark ? "border-white/15 text-white/80" : "border-border bg-white/70 text-foreground"}`}
          >
            {l.native}
          </span>
        </li>
      ))}
    </ul>
  );
}
