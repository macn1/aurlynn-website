// Source: Website Content and Build Spec v1, sections 6 and 7.3. Keep answers in sync with visible page content.
// "CONFIRM" / "LEGAL" comments mark answers the spec tags [Confirm] or [Legal review].
// Questions whose whole answer is still [Confirm] in the spec are left out until answered.
export const faqCategories = ["Product", "Languages", "Setup and integrations", "Pricing and pilot", "Security and data", "Outbound calling"];

export const faqs = [
  { c: "Product", q: "What is Aurlynn?", a: "AI voice agents that answer, qualify, book and follow up on calls, in English and 10 Indian languages." },
  { c: "Product", q: "What can the agent do on a call?", a: "Qualify leads, book appointments into your calendar, answer questions from your approved information, update your CRM and hand off to a person when needed." },
  { c: "Product", q: "Does it replace my team?", a: "It takes routine calls so your team can focus on the conversations that need a person." },
  // CONFIRM: voice and persona scope.
  { c: "Product", q: "Can I choose the voice?", a: "Yes, you can choose a voice and persona." },
  { c: "Product", q: "What if the agent can't handle a call?", a: "It hands off to a person with a full call summary, so the customer never repeats themselves." },

  { c: "Languages", q: "Which languages are supported?", a: "English, Hindi, Bengali, Tamil, Telugu, Kannada, Malayalam, Marathi, Gujarati, Punjabi and Odia." },
  { c: "Languages", q: "Do callers have to pick a language?", a: "No. The agent detects the caller's language automatically." },
  { c: "Languages", q: "Does it understand Hinglish or Tanglish?", a: "Yes. Aurlynn follows mixed-language speech in all supported languages." },

  { c: "Setup and integrations", q: "How long does it take to go live?", a: "As little as 2 days for standard workflows with supported integrations." },
  { c: "Setup and integrations", q: "Which tools does it connect to?", a: "Salesforce, HubSpot, Zoho CRM, Google Calendar, Outlook Calendar, and any system with an API or webhooks." },
  { c: "Setup and integrations", q: "Can I use it in my own mobile app?", a: "Yes, through the mobile app SDK." },

  { c: "Pricing and pilot", q: "How is Aurlynn priced?", a: "Per minute of call time. Your monthly plan includes a bundle of minutes, with a one-time setup fee." },
  { c: "Pricing and pilot", q: "How are minutes counted?", a: "Calls are billed per minute, rounded up to the full minute. A 70-second call is billed as 2 minutes." },
  { c: "Pricing and pilot", q: "Is there a contract?", a: "Plans run on an annual contract, with a quarterly payment option." },
  { c: "Pricing and pilot", q: "Can I try it first?", a: "Yes, with a paid 90-day pilot on one use case. The pilot fee is credited towards your annual plan if you continue." },
  { c: "Pricing and pilot", q: "How do I get a quote?", a: "Book a demo or request a quote. We reply the same business day." },

  { c: "Security and data", q: "Where is my data stored?", a: "In India." },
  { c: "Security and data", q: "Is it encrypted?", a: "Yes, in transit and at rest." },
  { c: "Security and data", q: "Are calls recorded?", a: "Recordings are available, with recording consent prompts and personal data controls." },
  // LEGAL: DPDP wording needs legal review before launch.
  { c: "Security and data", q: "Is Aurlynn DPDP Act compliant?", a: "Aurlynn is designed to help you meet your obligations under the DPDP Act." },
  { c: "Security and data", q: "Does the agent give medical, financial or legal advice?", a: "No. It answers routine questions and hands off the rest." },

  { c: "Outbound calling", q: "Can Aurlynn make outbound calls?", a: "Yes, follow-up calls to people who've already enquired or given consent." },
  { c: "Outbound calling", q: "Does it make cold calls?", a: "No." },
];

// Page-level FAQ sets (spec sections 6.2 to 6.7).
export const faqSets = {
  pricing: [
    // CONFIRM: what setup includes.
    { q: "Why is there a setup fee?", a: "Setup covers configuring your agent: call flows, languages, integrations and testing, so you can go live in as little as 2 days." },
    // CONFIRM: whether ringing, hold and transfer time count.
    { q: "What counts as a billable minute?", a: "Calls are billed per minute, rounded up to the full minute. For example, a 70-second call is billed as 2 minutes." },
    // CONFIRM: whether unused minutes roll over.
    { q: "What if I use fewer or more minutes than my plan includes?", a: "Your plan includes a monthly bundle of minutes. If you use more, extra minutes are billed at your per-minute rate." },
    { q: "Is there a long-term contract?", a: "Plans run on an annual contract, with a quarterly payment option. To try Aurlynn first, start with a paid pilot on one use case." },
  ],
  pilot: [
    { q: "Why is the pilot paid?", a: "A paid pilot means we both commit: we set it up properly and review it with you. The fee is credited towards your annual plan if you continue." },
    { q: "How long is it?", a: "90 days." },
    // CONFIRM
    { q: "Will I have to sign the annual contract?", a: "No. The pilot is a separate, shorter commitment." },
    // CONFIRM
    { q: "What if it doesn't work out?", a: "You can stop at the end of the pilot with no obligation to continue." },
    // CONFIRM
    { q: "Can I pilot more than one use case?", a: "We start with one so results are clear. Talk to us if you need more." },
    // CONFIRM: any limit on languages.
    { q: "Which languages can I use in the pilot?", a: "Any of the 11, chosen at the start." },
  ],
  languages: [
    { q: "Can callers switch language mid-call?", a: "Yes. Aurlynn follows mixed-language speech such as Hinglish and Tanglish in all supported languages." },
    { q: "How does Aurlynn pick the language for a call?", a: "The agent detects the caller's language automatically, so there's no \"press 1 for Hindi\" menu. If the caller switches language mid-call, it follows." },
  ],
  capabilities: [
    // CONFIRM: voice and persona scope.
    { q: "Can I choose the voice?", a: "Yes, you can choose a voice and persona." },
    { q: "Can it answer only from approved information?", a: "Yes, from the knowledge base you provide." },
    { q: "Are calls recorded?", a: "Recordings are available, with consent prompts and data controls." },
  ],
  integrations: [
    { q: "How long does an integration take?", a: "As little as 2 days for standard workflows." },
    { q: "Is data safe in transit?", a: "Yes, encrypted in transit and at rest." },
  ],
  security: faqs.filter((f) => f.c === "Security and data"),
};
