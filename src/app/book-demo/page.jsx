import { Suspense } from "react";
import BookDemo from "@/views/BookDemo";
import { Seo } from "@/components/seo/Seo";

export default function Page() {
  return (
    <>
      {/* outside Suspense so the title and meta are in the server-rendered HTML */}
      <Seo title="Book a Demo | Aurlynn AI Voice Agents" description="See Aurlynn's AI voice agents handle a call for your industry, in English and 10 Indian languages. Book a demo today." path="/book-demo" crumbs={[["Home", "/"], ["Book a demo", "/book-demo"]]} />
      <Suspense fallback={<div className="min-h-[60vh]" aria-hidden />}>
        <BookDemo />
      </Suspense>
    </>
  );
}
