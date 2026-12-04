// Source: Website Content and Build Spec v1, sections 5.5, 8.2 to 8.8 and 9 (SEO table).
// Six use cases. Do not claim lead scoring. Post-call outputs are the call summary, transcript,
// recording, CRM fields and dashboard. "CONFIRM" comments mark copy the spec tags [Confirm].
export const useCases = [
  {
    slug: "ai-lead-qualification", name: "Lead qualification", icon: "UserCheck",
    card: "Reach every new lead promptly, ask the right questions and pass sales only the ones that are ready.",
    title: "AI Voice Agent for Lead Qualification in India | Aurlynn",
    meta: "Answer or call every new lead promptly, ask your qualifying questions and pass sales only the leads that are ready. In English and 10 Indian languages.",
    h1: "Qualify every lead while they're still interested.",
    lead: "Aurlynn answers or calls every new lead promptly, asks the questions your team would ask and passes sales only the leads that are ready.",
    problem: "Leads go cold while they wait for a callback, and your sales team spends time on people who were never going to buy.",
    steps: [
      "A lead comes in, by phone or from your CRM.",
      "Aurlynn answers or calls in the lead's own language.",
      "It asks your qualifying questions, such as need, budget and timeline, and handles basic questions.",
      "Your team gets a summary and the structured details, and a next step is booked.",
    ],
    handoff: "Ready leads, pricing negotiation and anything outside your approved answers go to your sales team with a full summary.",
    faq: [
      // CONFIRM: setup process for qualifying questions.
      { q: "Who decides the qualifying questions?", a: "You do, and we set them up with you." },
      { q: "Can it call leads from my CRM?", a: "Yes, follow-up calls to people who've already enquired." },
      { q: "Which languages?", a: "English and 10 Indian languages, including mixed speech." },
    ],
  },
  {
    slug: "ai-sales-assistant", name: "Sales assistant", icon: "MessagesSquare",
    card: "Answer product questions, handle first objections and move buyers towards a meeting or a purchase.",
    title: "AI Voice Sales Assistant for India | Aurlynn",
    meta: "Answer product questions, handle first objections and move buyers towards a meeting or purchase, in English and 10 Indian languages.",
    h1: "A sales assistant that never tires of the same questions.",
    lead: "Aurlynn answers product questions, handles first objections and moves buyers towards a meeting, a visit or a purchase.",
    problem: "Prospects ask the same questions again and again, and every unanswered one is a reason to look elsewhere.",
    steps: [
      "A prospect calls with a question.",
      "Aurlynn answers from the product information you approve in your knowledge base.",
      "It handles common first objections in the prospect's language.",
      "It books a meeting or a visit, or passes the prospect to a salesperson with a summary.",
    ],
    handoff: "Custom quotes, negotiation and closing stay with your sales team.",
    faq: [
      { q: "Can it answer detailed product questions?", a: "It answers from the knowledge base you provide and hands off anything else." },
      { q: "Can it book meetings?", a: "Yes, into your Google or Outlook Calendar." },
      { q: "Will it make promises I haven't approved?", a: "No, it works from what you've approved." },
    ],
  },
  {
    slug: "ai-appointment-booking", name: "Appointment booking", icon: "CalendarCheck",
    card: "Book, confirm, reschedule and remind, so fewer slots go empty and fewer people forget.",
    title: "AI Voice Agent for Appointment Booking in India | Aurlynn",
    meta: "Book, confirm and remind callers using your Google or Outlook Calendar, in English and 10 Indian languages. Fewer empty slots, fewer forgotten visits.",
    h1: "Fill your calendar without lifting a phone.",
    lead: "Aurlynn books, confirms and reminds, so fewer slots go empty and fewer people forget.",
    problem: "Every missed call is a slot that stays empty, and every no-show is a slot that goes to waste.",
    steps: [
      "A caller or an existing lead asks for a time.",
      "Aurlynn checks availability in your Google or Outlook Calendar.",
      // CONFIRM: written confirmation channel.
      "It books the slot and confirms the details on the call.",
      // CONFIRM: rescheduling.
      "It follows up with a reminder call and handles rescheduling.",
    ],
    handoff: "Special requests, complex schedules and anything the calendar can't resolve go to your staff.",
    // Spec question "Can it reschedule?" is left out until confirmed.
    faq: [
      { q: "Which calendars does it work with?", a: "Google Calendar and Outlook Calendar." },
      { q: "Can it send reminders?", a: "Yes, follow-up calls." },
    ],
  },
  {
    slug: "ai-customer-support", name: "Customer support", icon: "LifeBuoy",
    card: "Resolve common questions and requests on the first call, and pass the rest to your team with full context.",
    title: "AI Voice Agent for Customer Support in India | Aurlynn",
    meta: "Resolve routine support calls on the first try and hand off the rest to your team with a full summary, in English and 10 Indian languages.",
    h1: "Resolve routine calls on the first try.",
    lead: "Aurlynn answers common questions and handles routine requests, and passes everything else to your team with the full story.",
    problem: "Routine questions fill your team's day and keep callers waiting, while the calls that need a person wait in the same queue.",
    steps: [
      "A customer calls and explains the issue in their own language.",
      // CONFIRM: which actions are supported through the API.
      "Aurlynn answers from your approved knowledge base, or takes action in your systems through your API.",
      "It confirms the issue is resolved.",
      "If not, a teammate takes over with a summary, so the customer never repeats themselves.",
    ],
    handoff: "Complaints, escalations and sensitive requests go straight to your team.",
    faq: [
      // CONFIRM: order and account lookups.
      { q: "Can it look up an order or account?", a: "Yes, through your systems via API and webhooks." },
      { q: "What if it can't solve the issue?", a: "It hands off to a person with a full summary." },
      { q: "Does the customer have to repeat themselves?", a: "No, the summary goes with the call." },
    ],
  },
  {
    slug: "ai-receptionist", name: "AI receptionist", icon: "PhoneIncoming",
    card: "Greet every caller, route them to the right person and take messages, day and night.",
    title: "AI Voice Receptionist for India | Aurlynn",
    meta: "Greet every caller, route them to the right person or take a message, day and night, in English and 10 Indian languages.",
    h1: "Every call greeted. Every caller routed.",
    lead: "Aurlynn greets each caller, finds out who they need and why, and connects them or takes a message, day and night.",
    problem: "Calls to the front desk go unanswered at peak hours and after closing, and callers rarely ring back.",
    steps: [
      "Aurlynn picks up and greets the caller in their language.",
      "It finds out who they want and the reason for the call.",
      "It transfers to the right person with a summary, or takes a message.",
      "Your team gets the call summary and transcript.",
    ],
    handoff: "Whenever the caller asks for a person, or the request is outside what Aurlynn handles.",
    faq: [
      { q: "Can it transfer calls to my team?", a: "Yes, a warm handoff with a call summary." },
      { q: "Does it work after hours?", a: "Yes, around the clock." },
      { q: "Can it take messages?", a: "Yes, as a summary and transcript." },
    ],
  },
  {
    slug: "ai-follow-up-agent", name: "Follow-up", icon: "PhoneOutgoing",
    card: "Reach people who've already enquired, left a call unfinished or are due a reminder, without chasing by hand.",
    title: "AI Follow-up Calls for Enquiries in India | Aurlynn",
    meta: "Follow up with people who've enquired, left a call unfinished or are due a reminder, in English and 10 Indian languages. No cold calling.",
    h1: "Follow up on every enquiry, without chasing by hand.",
    lead: "Aurlynn calls people who've already enquired, left a call unfinished or are due a reminder.",
    problem: "Follow-ups slip when your team is busy, and an enquiry that isn't followed up rarely comes back.",
    steps: [
      // CONFIRM: follow-up triggers.
      "A follow-up is triggered from your CRM or a schedule you set.",
      "Aurlynn calls in the person's language.",
      "It books, confirms or reminds, depending on the purpose.",
      "It updates your CRM with the outcome.",
    ],
    // The spec gives outbound rules instead of a handoff line for this page.
    handoff: null,
    // Legal review: TRAI and Do Not Disturb rules.
    outbound: "Follow-up calls go only to people who've already enquired or given consent. Aurlynn does not make cold calls.",
    // Spec question "Can it retry unanswered calls?" is left out until confirmed.
    faq: [
      { q: "Can it cold call?", a: "No, follow-up calls only go to people who've enquired or given consent." },
      { q: "Does it update my CRM?", a: "Yes, with structured fields." },
    ],
  },
];

export const useCaseBySlug = Object.fromEntries(useCases.map((u) => [u.slug, u]));
