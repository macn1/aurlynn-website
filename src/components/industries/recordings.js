/*
 * Call recordings shown under each industry.
 *
 * To add a recording:
 *   1. Put the audio file in public/audio/.
 *   2. Add an entry to RECORDINGS. `duration` (seconds) and `cues` (timed
 *      transcript lines) can be omitted; the length is then read once it plays.
 *   3. Add its key to that industry's list in INDUSTRY_RECORDINGS.
 *
 * The current clips are shared samples, repeated across industries until each
 * one has its own.
 */
import { CalendarDays, CreditCard, HeartPulse, Phone, ShieldCheck, Zap } from "lucide-react";
import manifest from "./callManifest.json";

const sample = (id, details) => ({ audio: `/audio/${id}.wav`, ...manifest[id], ...details });

const RECORDINGS = {
  ivr: sample("ivr", { title: "IVR replacement", body: "Answer inbound calls without a phone tree, from order status to fraud disputes.", tag: "Banking", icon: Phone }),
  appointment: sample("appointment", { title: "Appointment scheduling", body: "Book, confirm, and reschedule appointments, including the ones a patient can’t afford to miss.", tag: "Healthcare", icon: CalendarDays }),
  afterhours: sample("afterhours", { title: "After-hours & overflow", body: "Cover nights, weekends, and surges, when the most urgent calls tend to come in.", tag: "Utilities", icon: Zap }),
  verification: sample("verification", { title: "Verification & data", body: "Collect and verify details on the call, from identity checks to insurance claims.", tag: "Government", icon: ShieldCheck }),
  payments: sample("payments", { title: "Payments & billing", body: "Take payments over the phone and work every past-due account.", tag: "Billing", icon: CreditCard }),
  patientcare: sample("patientcare", { title: "Patient care coordination", body: "Arrange rides to treatment, follow up after discharge, and answer questions about care.", tag: "Healthcare", icon: HeartPulse })
};

const INDUSTRY_RECORDINGS = {
  automotive: ["ivr", "appointment", "afterhours", "verification", "payments"],
  "real-estate": ["appointment", "afterhours", "verification", "ivr"],
  healthcare: ["patientcare", "appointment", "payments", "afterhours", "verification"],
  education: ["appointment", "ivr", "payments", "afterhours"],
  bfsi: ["ivr", "verification", "payments", "appointment"],
  insurance: ["verification", "payments", "ivr", "afterhours"],
  "saas-technology": ["appointment", "ivr", "afterhours", "payments"],
  "travel-hospitality": ["appointment", "afterhours", "payments", "ivr"],
  "retail-ecommerce": ["ivr", "payments", "afterhours", "verification"],
  "professional-services": ["appointment", "verification", "afterhours", "payments"]
};

const recordingsFor = (industry) => (INDUSTRY_RECORDINGS[industry] ?? []).map((id) => ({ id, ...RECORDINGS[id] }));

export {
  recordingsFor
};
