"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { motion } from "framer-motion";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/sections/Section";
import { Reveal } from "@/components/motion/Reveal";
import { Link } from "@/components/ui/Link";
import { industries, industryBySlug } from "@/data/industries";
import { useCases } from "@/data/useCases";
import { languages, languageByCode } from "@/data/languages";
import { site } from "@/lib/site";

const crumbs = [["Home", "/"], ["Book a demo", "/book-demo"]];
const volumes = ["Under 1,000", "1,000 to 10,000", "Over 10,000", "Not sure"];
const field = "mt-2 w-full rounded-2xl border border-border bg-white px-4 py-3 text-[0.95rem] outline-none transition-colors focus:border-accent";
const label = "text-[13px] font-medium";

const expect = [
  "A live call in your industry and language, including mixed speech like Hinglish",
  "How Aurlynn connects to your CRM and calendar",
  "A quote and a pilot plan for your call volume",
];

function WhatYoullSee({ className = "" }) {
  return (
    <div className={className}>
      <h2 className="h-section !text-[1.6rem]">What you'll see</h2>
      <ul className="mt-6 space-y-4">
        {expect.map((t) => (
          <li key={t} className="flex gap-3 text-[1rem] leading-relaxed">
            <Check size={17} aria-hidden className="mt-1 shrink-0 text-accent" />
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Spec section 6.1. Replaces /contact and /request-demo.
 * Prefills from ?industry=, ?lang=, ?phone= and ?intent= (quote, pilot or call).
 * The form still opens an email: spam protection, same-business-day routing, the instant
 * calendar picker and the post-submit sample player need a backend and are not built yet.
 */
export default function BookDemo() {
  const params = useSearchParams();
  const industryParam = industryBySlug[params.get("industry")]?.name ?? "";
  const langParam = languageByCode[params.get("lang")]?.name;
  const intent = params.get("intent");
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState({});

  const onSubmit = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const d = Object.fromEntries(form);
    const langs = form.getAll("languages");
    const next = {};
    if (!d.name?.trim()) next.name = "Please tell us your name.";
    if (!/^\S+@\S+\.\S+$/.test(d.email || "")) next.email = "Please enter a valid work email.";
    if (!d.company?.trim()) next.company = "Please tell us your company.";
    setErr(next);
    if (Object.keys(next).length) return;
    const body = [
      `Name: ${d.name}`,
      `Work email: ${d.email}`,
      `Company: ${d.company}`,
      `Industry: ${d.industry || "-"}`,
      `Languages needed: ${langs.join(", ") || "-"}`,
      `Monthly call volume: ${d.volume || "-"}`,
      `What should the agent do: ${d.usecase || "-"}`,
      `Phone: ${d.phone || "-"}`,
      intent ? `Interest: ${intent}` : null,
      "",
      d.message || "",
    ].filter((l) => l !== null).join("\n");
    const subject = intent === "pilot" ? "Aurlynn pilot enquiry" : intent === "quote" ? "Aurlynn quote request" : "Aurlynn demo request";
    window.location.href = `mailto:${site.supportEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <>
      <PageHero
        crumbs={crumbs}
        eyebrow="Book a demo"
        title="Hear Aurlynn handle your calls."
        lead="Book a demo. We'll show Aurlynn handling a call for your industry, in the language your customers speak."
        visual={<WhatYoullSee className="hidden rounded-2xl border border-border bg-white/80 p-7 backdrop-blur lg:block" />}
      />
      <Section tone="light" id="demo">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <form onSubmit={onSubmit} noValidate className="space-y-5 rounded-2xl border border-border bg-white p-6 shadow-[0_24px_60px_-34px_rgba(10,10,11,.2)] sm:p-9">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className={label} htmlFor="name">Name</label>
                  <input id="name" name="name" autoComplete="name" required aria-invalid={!!err.name} aria-describedby={err.name ? "name-err" : undefined} className={field} />
                  {err.name && <p id="name-err" className="mt-1.5 text-[12.5px] text-[#b3402a]">{err.name}</p>}
                </div>
                <div>
                  <label className={label} htmlFor="email">Work email</label>
                  <input id="email" name="email" type="email" autoComplete="email" required aria-invalid={!!err.email} aria-describedby={err.email ? "email-err" : undefined} className={field} />
                  {err.email && <p id="email-err" className="mt-1.5 text-[12.5px] text-[#b3402a]">{err.email}</p>}
                </div>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className={label} htmlFor="company">Company</label>
                  <input id="company" name="company" autoComplete="organization" required aria-invalid={!!err.company} aria-describedby={err.company ? "company-err" : undefined} className={field} />
                  {err.company && <p id="company-err" className="mt-1.5 text-[12.5px] text-[#b3402a]">{err.company}</p>}
                </div>
                <div>
                  <label className={label} htmlFor="industry">Industry</label>
                  <select id="industry" name="industry" defaultValue={industryParam} className={field}>
                    <option value="">Select an industry</option>
                    {industries.map((i) => <option key={i.slug}>{i.name}</option>)}
                    <option>Other</option>
                  </select>
                </div>
              </div>
              <fieldset>
                <legend className={label}>Languages needed</legend>
                <div className="mt-2 flex flex-wrap gap-2">
                  {languages.map((l) => (
                    <label key={l.code} className="cursor-pointer rounded-full border border-border bg-white px-3.5 py-1.5 text-[13.5px] transition-colors has-[:checked]:border-dark has-[:checked]:bg-dark has-[:checked]:text-white has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent">
                      <input type="checkbox" name="languages" value={l.name} defaultChecked={l.name === langParam} className="sr-only" />
                      {l.name} <span lang={l.code} className="opacity-70">{l.code === "en" ? "" : l.native}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className={label} htmlFor="volume">Monthly call volume</label>
                  <select id="volume" name="volume" defaultValue="" className={field}>
                    <option value="">Select a range</option>
                    {volumes.map((v) => <option key={v}>{v}</option>)}
                  </select>
                </div>
                <div>
                  <label className={label} htmlFor="usecase">What should the agent do?</label>
                  <select id="usecase" name="usecase" defaultValue="" className={field}>
                    <option value="">Select a use case</option>
                    {useCases.map((u) => <option key={u.slug}>{u.name}</option>)}
                    <option>Not sure yet</option>
                  </select>
                </div>
              </div>
              <div>
                <label className={label} htmlFor="phone">Phone number <span className="font-normal text-secondary">(optional)</span></label>
                <input id="phone" name="phone" type="tel" autoComplete="tel" defaultValue={params.get("phone") ?? ""} className={field} />
              </div>
              <div>
                <label className={label} htmlFor="message">Message <span className="font-normal text-secondary">(optional)</span></label>
                <textarea id="message" name="message" rows={4} className={field} />
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <button type="submit" className="group inline-flex h-12 items-center gap-2 rounded-full bg-dark px-7 text-sm font-medium text-white transition-[background-color,box-shadow] duration-300 hover:bg-[#2a2420] hover:shadow-[0_14px_34px_-12px_rgba(183,122,72,0.55)]">
                  Book my demo
                  <ArrowRight size={15} aria-hidden className="transition-transform group-hover:translate-x-0.5" />
                </button>
                <p className="text-[12.5px] text-secondary">We'll reply the same business day. No spam, no obligation.</p>
              </div>
              <p className="text-[12.5px] text-secondary">We use your details only to respond to your request.</p>
              {sent && (
                <motion.p role="status" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="flex items-start gap-2 rounded-2xl bg-[#7CF0C6]/25 p-4 text-[0.92rem]">
                  <Check size={16} aria-hidden className="mt-0.5 shrink-0" />
                  Thank you. Your email app should open with your request ready to send. If it doesn't, write to {site.supportEmail}.
                </motion.p>
              )}
            </form>
          </Reveal>
          <WhatYoullSee className="mt-12 lg:hidden" />
          <div className="mt-12 space-y-3 border-l-2 border-accent pl-4 text-[0.95rem] leading-relaxed text-secondary">
            <p>
              Ready to try it?{" "}
              <Link href="/pilot" className="underline underline-offset-4 hover:text-accent">Ask about our pilot programme</Link>.
            </p>
            <p>
              Existing customer or need support? Email{" "}
              <a className="underline underline-offset-4 hover:text-accent" href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
