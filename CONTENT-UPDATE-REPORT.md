# Aurlynn website: content update against "Website Content and Build Spec v1"

Date: 4 December 2026
Scope: copy, page structure and SEO text on every page **except the home page**. Header, footer and mobile menu were not changed, because they appear on the home page (see section 4).

---

## 1. Summary

| | |
|---|---|
| Pages rewritten to the spec | 23 (Capabilities, Integrations, How It Works, Pricing, About, FAQ, Security & Trust, Use cases hub, 6 use-case pages, Industries hub, 10 industry pages) |
| New pages | 3: `/book-demo`, `/pilot`, `/languages` |
| Pages removed (now redirect) | `/contact`, `/b2b`, `/b2c`, and the 8 use-case pages the spec drops |
| Redirects added (301) | `/contact` and `/request-demo` → `/book-demo`; `/b2b` and `/b2c` → `/capabilities`; 8 retired use cases → `/use-cases` |
| Home page | Not changed. Its broken "Request a demo" buttons (`/request-demo`) now work through the redirect. |
| Build | `npm run build` passes; 31 pages generated |
| Browser check | 16 changed pages, at desktop (1440 px) and phone (390 px) widths: no script errors, no sideways scrolling, every heading visible |

**Rule used for tagged copy.** Where the spec writes the sentence and tags it `[Confirm]` or `[Legal review]`, the sentence is on the page and marked with a `CONFIRM` or `LEGAL` comment in the code. Where the spec gives only a blank (`[Add sourced statistic]`, `₹[range]`, `[Company location]`, `[time]`, retention period), or the whole answer is `[Confirm]`, the item is left off the page. Every item of both kinds is listed in section 5.

---

## 2. What changed, page by page

### Core pages
| Page | What changed |
|---|---|
| **Capabilities** `/capabilities` | New meta, H1 and subhead. 13 capability tabs replaced by the spec's 7 equal groups. Data-protection strip linking to `/security`. Pilot band, 3-question FAQ, final CTA. Removed the IVR/chatbot comparison, "Listen → Understand → Decide → Act → Escalate" model and B2B/B2C links (not in the spec). |
| **Integrations** `/integrations` | New meta, H1 and subhead. Named grid: Salesforce, HubSpot, Zoho CRM, Google Calendar, Outlook Calendar, API and webhooks. 3 integration cards. "During a call" flow diagram. "Using another tool?" block. Pilot band, FAQ, CTA. **Removed** the "Confirmed / Planned" badges, the 10-category explorer, and "No platforms confirmed yet". |
| **How It Works** `/how-it-works` | New meta, H1 and subhead. The 4 call steps (01 / 04), the Hinglish scene ("Mujhe kal shaam ka appointment chahiye…"), the "After the call" list, and the 5 go-live steps with small print. Pilot band, CTA. The 7-stage demo was replaced. |
| **Pricing** `/pricing` | New meta, H1 and subhead; "same business day" promise. 3 pricing cards. Pilot band straight after the cards, as the spec orders. What shapes your quote, and what every plan includes. **Savings estimator** in ₹: rounds each call up to the full minute and never shows Aurlynn's rate. 4-question pricing FAQ, CTA. No prices published. The old scope builder was removed. |
| **Book a demo** `/book-demo` (new) | Replaces `/contact`. H1, subhead and "What you'll see" list. Seven fields: name, work email, company, industry (10 + Other), languages (11, multi-select), monthly call volume, what the agent should do (6 + Not sure yet). Optional phone and message. Prefills from `?industry=`, `?lang=` and `?intent=` (tested with BFSI + Gujarati + pilot). Button "Book my demo". Same-day reply line, privacy line, pilot link and support email. |
| **Pilot programme** `/pilot` (new) | Meta, H1, subhead, fee-credit callout. Why 90 days. 4 steps. What's included. How success is measured. After the pilot. Who it suits. Pilot pricing with no price shown. Pilot FAQ. CTA "Talk about a pilot". |
| **Languages** `/languages` (new) | Meta, H1, subhead, "No language menu" chip. 11 tiles showing native script plus English name, each with the correct `lang` attribute, linking to `/book-demo?lang=…`. Mixed-language section, why it matters, links to the 10 industries, "Need another language?" block. Pilot band, 2-question FAQ, CTA. |

### Company and trust pages
| Page | What changed |
|---|---|
| **About** `/about` | New meta, H1 and subhead. "What we do", the 3 proposed principles, contact email. CTA: Book a demo plus "Start with a pilot". Removed "AI that talks…" and the brand-ladder copy. No named people. |
| **Security & Trust** `/security` | New meta, H1 and subhead. 7 sections: data in India, encryption, recording and consent, personal data controls, human oversight, compliance ("designed to help you meet your obligations", no certifications claimed), regulated industries. "Request our security overview" button (opens an email to support for now). Security FAQ, CTA. Removed the 10 "areas of control". |
| **FAQ** `/faq` | New meta and H1. 23 questions in 6 themes (Product, Languages, Setup and integrations, Pricing and pilot, Security and data, Outbound calling), with a topic menu and FAQPage structured data. The 40 old questions are gone, and with them the search box and "forty answers" copy. |

### Use cases (spec 8.1 to 8.8)
- **Hub** `/use-cases`: H1 "One voice agent. Six jobs.", 6 equal cards with icon, one-line outcome and "See how it works". Row of 10 industries. "Not sure which one fits?" block.
- **Six pages**, all on one template: hero with "Hear a sample call" and "Book a demo"; the problem; 4-step flow; 10 industry links; what you get after every call; fits your stack; when a person steps in (Follow-up shows the outbound rule instead); pilot band; FAQ; CTA. Each page uses its own meta title and description from the SEO table.
- **Removed:** inbound lead response, test-drive booking, site-visit booking, enquiry handling, customer feedback, survey, re-engagement, and CRM calling. All 8 redirect to `/use-cases`.

### Industries (spec 8.9 to 8.19)
- **Ten pages, one layout.** Every page has the same sections in the same order and at the same size. Hero with H1, subhead, language strip, "Hear a sample call" and "Book a demo" (`?industry=slug`). Sample-call card with the required label and small print. "Details the agent captured" card. 3 call types. How it fits your stack. Handled with care. Pilot band. Links to the 6 use cases. FAQ. CTA.
- **Removed:** "Why voice matters", "outcomes", "customer journey", "objections", and "High intent" or similar labels.
- **Industries hub** `/industries`: 10 equal tiles in alphabetical order, none selected by default, each with its outcome line and sample-call language. The tab view that opened on Automotive is gone.

### Shared pieces (used only by inner pages)
- **Final CTA band**: one button (Book a demo) and one text link to the pilot. No second competing button.
- **New components**: pilot band (identical everywhere), language strip, sample-call card.
- **FAQ block** link now reads "All questions" (it said "All 40 questions").
- **Heading animation fix** (`src/components/motion/Reveal.jsx`): section headings that wrapped to two lines never appeared. This affected most of the new copy. Home does not use this component.
- **Inner-page hero** (`PageHero.jsx`): the columns can no longer grow wider than a phone screen; the Languages hero was cut off at the right edge. Also fixed: with the "reduce motion" setting on, the page title and intro stayed invisible on every inner page.
- **Call card** (`ConversationCard.jsx`): with "reduce motion" on, it rendered differently on the server and in the browser and threw a React #418 error (How It Works).
- **Sitemap** `public/sitemap.xml`: now lists the 29 live pages. B2B, B2C, Contact and the 8 retired use cases are out; Languages, Pilot and Book a demo are in.
- **Data files** rewritten from the spec: `src/data/industries.js`, `useCases.js`, `faqs.js`, `capabilities.js`, `integrations.js`. New: `src/data/languages.js`.

---

## 3. Files touched

Changed: `next.config.mjs`, `public/sitemap.xml`, `src/components/motion/Reveal.jsx`, `src/components/sections/{CTABand,FAQSection,PageHero}.jsx`, `src/data/{capabilities,faqs,industries,integrations,useCases}.js`, `src/views/{About,Capabilities,FAQ,HowItWorks,Industries,IndustryPage,Integrations,Pricing,Security,UseCasePage,UseCases}.jsx`

New: `src/app/{book-demo,pilot,languages}/page.jsx`, `src/views/{BookDemo,Pilot,Languages}.jsx`, `src/components/sections/{PilotBand,LanguageStrip,SampleCall}.jsx`, `src/data/languages.js`

Deleted (staged with `git rm`): `src/app/{b2b,b2c,contact}/page.jsx`, `src/views/{B2B,B2C,Contact}.jsx`

**Not touched:** anything used by the home page (`src/views/Home.jsx`, `src/components/{hero,problem,workflow,industries,integrations,cta}/…`), plus `Navbar`, `Footer`, `MobileMenu`, `src/data/navigation.js`, `src/lib/site.js`, `layout.jsx` and `Seo.jsx`.

---

## 4. Left alone because it shows on the home page (needs your go-ahead)

These differ from the spec, but changing them would change the home page:

1. **Header**: still shows "Sign in" (spec: remove) and "See Aurlynn in Action" (spec: one "Book a demo" button). The spec's menu is Product · Solutions · Industries · Languages · Pricing; Languages is missing. Menu blurbs are now wrong: "14 high-intent workflows" (there are 6) and "40 answers" (there are 23).
2. **Footer**: still lists B2B, B2C and Contact (they redirect, so nothing breaks). The spec wants 5 columns: Product, Solutions, Industries, Company (with Pilot programme and Book a demo), and Legal. It also wants a LinkedIn link.
3. **Mobile menu**: "Sign in" button. The spec also wants a sticky bottom bar on phones with "Book a demo" and "Hear a sample".
4. **Home page itself**: the spec's section 5 is a full home rewrite. None of it was applied, as instructed.
5. **Site-wide head tags**: the spec asks for page language `en-IN` (now `en`) and the Twitter card `summary_large_image` (now `summary`). Both live in shared files the home page also uses.

---

## 5. Needs answers before launch

### 5a. On the page now, but the spec tags it [Confirm]. Please confirm or reword.
| Where | Copy |
|---|---|
| Capabilities, FAQ | "Choose a voice and persona": a set of voices, or fully custom? |
| Capabilities | Dashboard: which metrics does it show? |
| Integrations | CRM card says it writes records. Does it also **read** them? The hero says "reads from and writes to". |
| Pricing | What setup includes. "Included in every plan" list: confirm each item. |
| Pricing FAQ | Do ringing, hold and transfer time count as billable? Do unused minutes roll over? |
| How It Works | Order of the go-live steps and what the customer provides. How phone numbers connect. |
| Pilot | Mid-pilot review "around week 6". Each "What's included" item. "No obligation to continue". "Does not lock you into the annual plan". "Pilot more than one use case". "Any of the 11 languages". |
| Use case: Lead qualification | "You decide the qualifying questions, and we set them up with you." |
| Use case: Appointment booking | Written confirmation channel. Does it handle rescheduling? |
| Use case: Customer support | Which actions it can take through your API. Order and account lookups. |
| Use case: Follow-up | What can trigger a follow-up call. |
| Security | Personal data controls: masking, access roles, retention settings, deletion on request. |

### 5b. Left off the page until supplied
- **Statistics:** sourced statistic on every use-case "problem" section.
- **Captured-details values:** budget ₹[range] (Automotive, Real Estate), loan amount (BFSI), cover amount (Insurance), order #[ID] (Retail), current tool (SaaS), stay dates (Travel).
- **Questions left out:**
  - Concurrent-call capacity (Education, Retail)
  - Urgent and emergency calls (Healthcare)
  - Rescheduling (Appointment booking)
  - Retrying unanswered calls (Follow-up)
  - Adding languages or use cases later (Pricing)
  - Data after the pilot (Pilot)
  - Regional accents, and whether all languages are in every plan (Languages)
  - Do I need a developer? (Integrations)
- **Book a demo:** demo length ("[30]-minute"), and the reply cut-off time ("after [time] IST").
- **Security:** recording retention period, list of who can access data and sub-processors, security reporting email address.
- **About:** company location.
- **Integrations:** link to API and webhook docs (do they exist?).
- **How It Works:** the "Under the hood" section, which needs a measured reply speed (median and 95th percentile) `[Measure]`.
- **Proof strip:** the fifth item, "Replies in under [X] ms" `[Measure]`.

### 5c. Needs legal review (spec wording used as written)
- DPDP Act line (Security, FAQ): "designed to help you meet your obligations".
- No financial, medical or insurance advice: BFSI (RBI), Insurance (IRDAI), Healthcare.
- Outbound and follow-up rules: TRAI and Do Not Disturb (Follow-up page, FAQ).
- Privacy Policy and Terms of Use text (see section 6).

---

## 6. Not built yet: needs development, design or assets

| Item | Why it isn't done |
|---|---|
| **Sample-call recordings and player** | No recordings exist in the spec's languages; the current audio files are US-English with dollar amounts and were not reused. Every sample spot shows the scenario, the required label and small print, plus "Recording and transcript coming soon". The player (play/pause, waveform scrubbing, one sample at a time, transcript in native script, Roman script and English) still has to be built. Native speakers must proofread every transcript. |
| **Privacy Policy `/privacy` and Terms `/terms`** | The spec says the legal outlines are in **section 11, but the PDF ends at section 10**. Section 12 (blockers and assets) is missing too. Not created, to avoid publishing unreviewed legal text. The Book a demo privacy line has no link until they exist. |
| **Demo form backend** | The form still opens the visitor's email app. Not built: spam protection, same-business-day routing, the instant calendar picker after submit, and the sample player for the chosen industry. |
| **"Tell us" mini-forms** | Languages and Integrations link to `/book-demo` instead of having their own short form. |
| **Noto Sans for Indian scripts** | Indic text uses the system font for now. Add Noto Sans for Devanagari, Bengali, Tamil, Telugu, Kannada, Malayalam, Gujarati, Gurmukhi and Odia, and test on a mid-range Android phone. |
| **SEO checklist (spec section 9)** | Not done: noindex on the Vercel preview site, OG image per page type, `en-IN`, Organization schema on the home page, Search Console and analytics events (demo submit, sample play, pilot click). |
| **FAQ accordion** | The spec wants the first few answers open; currently only the first one opens. |
| **Header dropdowns** | Need a keyboard-accessibility check, and Resources hidden until it has content (header, see section 4). |

---

## 7. Notes on the spec itself
- The PDF has 40 pages and stops after section 10; **sections 11 and 12 are missing**.
- The spec counts 29 pages in one place and 30 in others. The site now has 29 live pages, including the `/industries` hub, which the spec's sitemap doesn't mention but menus and breadcrumbs link to. With the two legal pages it would be 31.
- Industry sample languages are marked in the spec as proposals, to be replaced with the actual recordings.

---

## 8. How this was checked
- `npm run build` passes and ESLint is clean on every changed folder.
- Production server, headless Chrome, 16 changed pages at 1440 px and 390 px:
  - no script errors, no sideways scrolling
  - all headings visible after scrolling
  - Book a demo prefill works
  - estimator: 100 calls × 1.2 min shows 200 billable minutes
- All 29 sitemap URLs return 200. All 4 spec redirects and the retired use-case redirects return 301; query strings are kept.
- The rendered text of every changed page was scanned for the spec's banned words ("free", "compliant", "$", "Connected", "Slack", "High intent", "leading", "end-to-end"…). The only hits are wording the spec itself requires: the FAQ question "Is Aurlynn DPDP Act compliant?", "Not customer recordings", and "Run it on real calls".
- **Not tested:** Safari, Firefox, real phones, screen readers.

### End-to-end test (production build, headless Chrome): 51 of 52 checks pass
- **Every internal link:** crawled 44 links from every page, including the header, footer and home page. None is broken. The old `/contact`, `/request-demo`, `/b2b` and `/b2c` links, which the home page, header and footer still use, all 301 to the right page.
- **Every page in three passes:** desktop, phone, and desktop with reduced motion. No script errors (except the one below), no failed requests, no broken images, no sideways scrolling, every heading visible. Each page has one H1, a title and a description within the spec's length limits.
- **Header and mobile menu:** links, the Solutions dropdown, Escape closing the Industries dropdown, and the header CTA reaching Book a demo. Mobile menu opens, navigates, and unlocks page scroll.
- **Book a demo form:**
  - empty submit shows 3 errors and marks the fields; a bad email is rejected
  - a valid submit shows the thank-you message and opens an email carrying industry, languages, volume and use case
  - prefill works for good, bad and partial query strings, and from industry-page buttons
- **Estimator:**
  - rounds up (1.01 min → 2), but leaves whole minutes alone
  - empty and negative inputs show ₹0, never NaN
  - large numbers use Indian grouping (₹9,87,65,432)
  - never shows a rate
- **FAQ:** answers open and close, the topic menu jumps to its section, and the structured data holds 23 questions.
- **Anchor links:** "Hear a sample call" on industry pages, the use-case industry list, and tile → `/industries/bfsi#sample` all land on the right card.
- **Redirects, 404, history:** redirects keep the query string; unknown URLs return 404 with noindex; back and forward work.
- **Keyboard and language:** focus outline is visible, and all 11 language names carry their `lang` attribute.

**The one failure is on the home page, which was left untouched.** With reduced motion on, Home throws React error #418: the server and browser render different markup in the "problem" animation (`src/components/problem/demo/ProblemDemo.jsx` and `StageCalls.jsx` render elements only when motion is allowed). The fix is the same as for the call card: render the element always and hide it with CSS.
