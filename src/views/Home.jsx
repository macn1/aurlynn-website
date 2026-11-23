"use client";
import dynamic from "next/dynamic";
import { HeroSection } from "@/components/hero/HeroSection";
const ProblemStatement = dynamic(() => import("@/components/problem/ProblemStatement").then((m) => m.ProblemStatement));
const WorkflowSection = dynamic(() => import("@/components/workflow/WorkflowSection").then((m) => m.WorkflowSection));
const VoiceUseCases = dynamic(() => import("@/components/voice/VoiceUseCases").then((m) => m.VoiceUseCases));
const IndustryShowcase = dynamic(() => import("@/components/industries/IndustryShowcase").then((m) => m.IndustryShowcase));
const IntegrationSection = dynamic(() => import("@/components/integrations/IntegrationSection").then((m) => m.IntegrationSection));
const FinalCTA = dynamic(() => import("@/components/cta/FinalCTA").then((m) => m.FinalCTA));
import { Seo, softwareSchema } from "@/components/seo/Seo";
import { site } from "@/lib/site";
function Home() {
  return <>
      <Seo title="Aurlynn | AI Voice Agents for Business" description="AI voice agents that talk to customers, qualify leads, book appointments, answer enquiries and automate business workflows." path="/" schema={[softwareSchema(site.description)]} />
      <HeroSection />
      <ProblemStatement />
      <WorkflowSection />
      <VoiceUseCases />
      <IndustryShowcase />
      <IntegrationSection />
      <FinalCTA />
    </>;
}
export {
  Home
};
