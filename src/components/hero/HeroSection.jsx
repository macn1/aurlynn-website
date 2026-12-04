"use client";
import { useEffect, useRef } from "react";
import { AudioLines } from "lucide-react";
import { gsap, ScrollTrigger } from "@/lib/animation/gsap";
import { heroMotion } from "@/lib/animation/heroMotion";
import { HeroArt } from "./HeroArt";
import { IndustryDiscs, IndustryLabel, useIndustryHover } from "./IndustryCarousel";
import { Button } from "@/components/ui/Button";
function HeroSection() {
  const root = useRef(null);
  const stage = useRef(null);
  const hover = useIndustryHover();
  // In short desktop windows, shrink the art and move it down so the carousel clears the buttons.
  useEffect(() => {
    const sec = root.current;
    const box = stage.current;
    const mq = window.matchMedia("(hover: hover) and (min-width: 1024px)");
    const cta = sec.querySelector("[data-hero='cta']")?.parentElement;
    const fit = () => {
      box.style.removeProperty("--fit-w");
      box.style.removeProperty("--fit-top");
      if (!mq.matches || !cta) return;
      const u = Math.min(window.innerWidth / 100, 15);
      const width = 91.2 * u;
      // the art's top inside the section (the stage is anchored to the section's bottom)
      const top = box.offsetTop + 30.85 * u;
      // art is 3:1; ball top and bottom sit at 4% and 26.6% of the art width below its top
      const ctaBottom = cta.offsetTop + cta.offsetHeight;
      const ballTop = Math.max(top + 0.04 * width, ctaBottom + 10);
      const room = sec.clientHeight - 28 - ballTop;
      const w = Math.max(60 * u, Math.min(width, room / 0.226));
      if (w === width && ballTop === top + 0.04 * width) return;
      box.style.setProperty("--fit-w", `${w}px`);
      box.style.setProperty("--fit-top", `${ballTop - 0.04 * w - box.offsetTop}px`);
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(sec);
    mq.addEventListener("change", fit);
    return () => {
      ro.disconnect();
      mq.removeEventListener("change", fit);
    };
  }, []);
  useEffect(() => {
    let onMove = null;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set("[data-hero]", { opacity: 1 });
        gsap.set("[data-hero-line]", { yPercent: 0, y: 0 });
        heroMotion.wave = 1;
        return;
      }
      gsap.timeline({ defaults: { ease: "power3.out" }, delay: 0.15 }).fromTo("[data-hero='eyebrow']", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.7 }, 0.2).fromTo(
        "[data-hero-line]",
        { yPercent: 110 },
        { yPercent: 0, duration: 1, ease: "power4.out", stagger: 0.14 },
        0.4
      ).fromTo("[data-hero='copy']", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.8 }, 1).fromTo("[data-hero='cta']", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.1 }, 1.2);
      gsap.timeline({ delay: 0.9 }).fromTo(
        "[data-hero='art']",
        { opacity: 0, scale: 0.92, transformOrigin: "50% 60%" },
        { opacity: 1, scale: 1, duration: 1.8, ease: "expo.out" },
        0
      ).to(heroMotion, { wave: 1, duration: 1.6, ease: "power2.out" }, 0.9);
      ScrollTrigger.create({
        trigger: root.current,
        start: "top top",
        end: "bottom top",
        scrub: 0.6,
        onUpdate: (self) => {
          heroMotion.scroll = self.progress;
        }
      });
      gsap.to(stage.current, {
        yPercent: 8,
        scale: 0.9,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true }
      });
      if (window.matchMedia("(pointer: fine)").matches) {
        const moveX = gsap.quickTo("[data-hero='art']", "x", { duration: 1.2, ease: "power3.out" });
        const moveY = gsap.quickTo("[data-hero='art']", "y", { duration: 1.2, ease: "power3.out" });
        onMove = (e) => {
          moveX((e.clientX / window.innerWidth - 0.5) * -10);
          moveY((e.clientY / window.innerHeight - 0.5) * -5);
        };
        window.addEventListener("pointermove", onMove, { passive: true });
      }
    }, root);
    return () => {
      if (onMove) window.removeEventListener("pointermove", onMove);
      ctx.revert();
      heroMotion.wave = 0;
      heroMotion.scroll = 0;
    };
  }, []);
  return <section
    ref={root}
    aria-labelledby="hero-heading"
    className="relative isolate h-[var(--hero-h)] overflow-hidden hero-bg [--hero-h:max(100svh,730px)] md:[--hero-h:max(100svh,520px)]"
  >
      <div ref={stage} className="absolute inset-x-0 bottom-0 top-0 -z-10 md:top-auto md:h-[calc(var(--u)*63)]">
        <HeroArt under={<IndustryDiscs {...hover} />} over={<IndustryLabel {...hover} />} />
      </div>
      {
    /* Dissolve the hero into the page background so there is no seam below it. */
  }
      <div
    aria-hidden
    className="pointer-events-none absolute inset-x-0 bottom-0 -z-[5] h-[calc(var(--u)*5)] bg-gradient-to-b from-transparent to-background"
  />

      {/* only the text and buttons take the pointer, so the ball underneath stays hoverable */}
      <div className="pointer-events-none relative z-10 flex flex-col items-center px-5 pt-[calc(var(--nav-h)+var(--u)*2.6)] text-center md:pt-[calc(var(--u)*7.9)]">
        <p data-hero="eyebrow" className="pointer-events-auto hero-eyebrow">
          The Conversational AI Platform
        </p>
        <h1 id="hero-heading" className="pointer-events-auto hero-title mx-auto mt-[calc(var(--u)*1.75)] max-w-4xl">
          <span className="block overflow-hidden pb-[0.1em]">
            <span data-hero-line className="block">
              Every caller
            </span>
          </span>
          <span className="-mt-[0.1em] block overflow-hidden pb-[0.14em]">
            <span data-hero-line className="block">
              <span className="ink-text">deserves an answer.</span>
            </span>
          </span>
        </h1>
        <p
    data-hero="copy"
    className="pointer-events-auto mx-auto mt-7 max-w-2xl font-[family-name:var(--font-inter)] text-base leading-relaxed text-[#55555c] sm:text-lg"
  >
          Aurlynn voice agents answer, qualify, book and follow up on every call, in seconds and around the clock, so no
          customer is left waiting.
        </p>
        <div className="pointer-events-auto mt-9 flex flex-wrap items-center justify-center gap-3">
          <div data-hero="cta">
            <Button href="/request-demo" arrow icon={<AudioLines aria-hidden size={15} />}>
              Request a Demo
            </Button>
          </div>
          <div data-hero="cta">
            <Button
    href="/capabilities"
    variant="outline"
  >
              Explore the Platform
            </Button>
          </div>
        </div>
      </div>
    </section>;
}
export {
  HeroSection
};
