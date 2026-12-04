"use client";
import { Section, SectionHead } from "./Section";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Link } from "@/components/ui/Link";

const steps = ["Pick one use case", "Go live in as little as 2 days", "Review the results together at the mid-point and at day 90"];

/** Pilot band. Spec section 4: identical on every page where it appears. */
export function PilotBand({ tone = "alt" }) {
  return (
    <Section tone={tone} label="Pilot programme">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div>
          <SectionHead eyebrow="Pilot programme" title="Start small. Prove it on your own calls.">
            Run a paid 90-day pilot on one use case with your real customers, and decide with your own numbers. Your pilot fee is credited towards your annual plan if you continue.
          </SectionHead>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Button href="/book-demo?intent=pilot" arrow>
              Talk about a pilot
            </Button>
            <Link href="/pilot" className="text-sm underline decoration-accent underline-offset-4 hover:text-accent">
              Learn about the pilot programme
            </Link>
          </div>
        </div>
        <Stagger as="ol" className="grid gap-3">
          {steps.map((s, n) => (
            <StaggerItem as="li" key={s} className="border-card flex items-center gap-5 rounded-2xl p-5">
              <span className="mono grid size-9 shrink-0 place-items-center rounded-full border border-accent text-[12px] text-accent">{n + 1}</span>
              <span className="font-[family-name:var(--font-sora)] text-[1.02rem] font-medium leading-snug">{s}</span>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </Section>
  );
}
