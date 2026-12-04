// Source: Website Content and Build Spec v1, section 6.5. Seven equal capability groups.
// "CONFIRM" comments mark copy the spec tags [Confirm].
export const capabilities = [
  { id: "understands", icon: "Languages", name: "Understands your customers", text: "English and 10 Indian languages. Follows mixed speech such as Hinglish and Tanglish. Detects the caller's language automatically, with no language menu." },
  { id: "acts", icon: "CalendarCheck", name: "Gets things done on the call", text: "Qualifies leads, books appointments into your calendar, answers questions and updates your CRM before the call ends." },
  { id: "approved", icon: "BookOpenCheck", name: "Answers only from what you approve", text: "Responds from your approved knowledge base, so it speaks the way your business does." },
  // CONFIRM: a set of voices, or fully custom?
  { id: "brand", icon: "AudioLines", name: "Sounds like your brand", text: "Choose a voice and persona that fit your business." },
  { id: "handoff", icon: "UserRoundCheck", name: "Hands off cleanly", text: "When a person should take over, they do, with a full call summary so the customer never repeats themselves." },
  // CONFIRM: which metrics the dashboard shows.
  { id: "reports", icon: "FileText", name: "Reports on every call", text: "A call summary, the full transcript, the audio recording and structured fields written to your CRM, plus an analytics dashboard." },
  { id: "reach", icon: "Smartphone", name: "Reaches customers where they are", text: "Inbound and outbound phone calls, and your own mobile app through the SDK." },
];

// The four steps of a call (spec sections 5.4 and 6.6).
export const callSteps = [
  { t: "A customer calls, or you call them.", d: "Aurlynn picks up instantly on your phone number or in your mobile app, at any hour. It can also follow up with people who've already enquired." },
  { t: "It listens in their language.", d: "The agent understands natural speech in English and 10 Indian languages, including mid-sentence switches like Hinglish." },
  { t: "It takes action while still on the call.", d: "Books the appointment, qualifies the lead, answers from your approved knowledge base and updates your CRM, calendar and tools before the call ends." },
  { t: "It resolves, or brings in a person.", d: "If the conversation needs a human, a teammate takes over with a full summary, so the customer never has to repeat themselves." },
];

// What every call leaves behind (spec sections 2, 5.4 and 8.2).
export const afterCall = ["A call summary", "The full transcript", "The audio recording", "Structured fields in your CRM", "A view in the analytics dashboard"];
