"use client";
import { Reveal, TextReveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Link } from "@/components/ui/Link";
import { Waveform } from "@/components/visuals/Waveform";

/**
 * Closing call to action. Spec section 4: one headline, one button (Book a demo)
 * and one text link to the pilot page. No second competing button.
 */
export function CTABand({
  title = "Hear what your phone line could sound like.",
  text = "Book a demo, or start with a pilot on one use case, live in as little as 2 days.",
  primary = { label: "Book a demo", href: "/book-demo" },
  link = { label: "Learn about the pilot programme", href: "/pilot" },
}) {
  return (
    <section aria-labelledby="final-cta" className="on-dark section-x relative overflow-hidden bg-dark py-[clamp(4rem,8vw,8rem)] text-white">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 flex h-40 items-end justify-center opacity-40">
        <Waveform bars={64} height={120} color="var(--accent)" className="w-full max-w-5xl" />
      </div>
      <div className="relative mx-auto max-w-3xl text-center">
        <Reveal>
          <p className="eyebrow-sm mb-5 !text-accent-light">Conversation → Intelligence → Action</p>
        </Reveal>
        <TextReveal as="h2" text={title} className="h-section" />
        <Reveal delay={0.15}>
          <p className="lead mx-auto mt-5 max-w-[48ch]">{text}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
            <Button href={primary.href} variant="light" arrow>
              {primary.label}
            </Button>
            {link && (
              <Link href={link.href} className="text-sm text-white/80 underline decoration-accent-light underline-offset-4 hover:text-white">
                {link.label}
              </Link>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
