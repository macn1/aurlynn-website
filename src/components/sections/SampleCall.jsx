"use client";
import { AudioLines } from "lucide-react";
import { Waveform } from "@/components/visuals/Waveform";
import { sampleCaption, sampleSmallPrint } from "@/data/languages";

/**
 * Sample-call card with the labelling the spec requires everywhere a sample appears (section 2).
 * Recordings and transcripts are not supplied yet, so this shows the scenario only.
 * Replace with the full sample-call player (spec section 4) once the audio exists.
 */
export function SampleCall({ language, code, scenario, className = "" }) {
  return (
    <div id="sample" className={`scroll-mt-28 overflow-hidden rounded-2xl border border-border bg-white shadow-[0_24px_60px_-30px_rgba(10,10,11,.2)] ${className}`}>
      <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="grid size-7 place-items-center rounded-full bg-dark text-white">
            <AudioLines size={13} aria-hidden />
          </span>
          <div>
            <p className="text-[13px] font-medium leading-none">Sample call</p>
            <p className="mono mt-1 text-[10px] uppercase tracking-[0.14em] text-secondary">{sampleCaption(language)}</p>
          </div>
        </div>
        <Waveform bars={14} height={22} color="var(--accent)" className="w-16" />
      </div>
      <div className="p-5">
        <p className="mono text-[10px] uppercase tracking-[0.14em] text-accent">Scenario</p>
        <p className="mt-2 text-[1.02rem] leading-relaxed" lang="en">{scenario}</p>
        <p className="mt-4 rounded-xl bg-background-secondary px-3.5 py-2.5 text-[13px] text-secondary">
          Recording and transcript coming soon{code && code !== "en" ? " (native script, Roman script and English)" : ""}.
        </p>
      </div>
      <p className="border-t border-border px-4 py-2.5 text-[11.5px] leading-snug text-secondary">{sampleSmallPrint}</p>
    </div>
  );
}
