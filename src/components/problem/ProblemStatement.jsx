"use client";
import { motion } from "framer-motion";
import { Clock, Moon, PhoneMissed } from "lucide-react";
import { ProblemDemo } from "./demo/ProblemDemo";
import { ALERT, inter, mono, sora } from "./demo/shared";

const POINTS = [
  { icon: PhoneMissed, text: "Missed calls during busy hours" },
  { icon: Moon, text: "Lost enquiries after business hours" },
  { icon: Clock, text: "Delayed responses and missed opportunities" },
];

function Reveal({ children, delay = 0 }) {
  return <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
  >
      {children}
    </motion.div>;
}
function ProblemStatement() {
  return <section className={`${inter} section-x bg-background py-[clamp(2.5rem,5vw,5rem)] text-[#0A0A0B]`}>
      <div className="relative overflow-hidden rounded-[28px] border border-border/70 bg-[#fbf6ee] p-[clamp(1.25rem,3.4vw,3.4rem)] shadow-[0_30px_80px_-40px_rgba(60,40,20,0.35)]">
      <img
    src="/howitworks/problem-desk.webp"
    alt=""
    width={1280}
    height={720}
    loading="lazy"
    decoding="async"
    aria-hidden
    className="pointer-events-none absolute bottom-0 left-0 h-[46%] w-full object-cover object-[30%_100%] opacity-95 [mask-image:linear-gradient(to_top,black_62%,transparent),linear-gradient(to_right,black_40%,transparent_92%)] [mask-composite:intersect] [-webkit-mask-composite:source-in] lg:w-[62%]"
  />
        <div className="relative grid items-center gap-10 md:gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16">
        <Reveal>
          <p className={`${mono} mb-4 text-[11px] uppercase tracking-[0.18em] text-[#7C7C84]`}>The problem</p>
          <h2 className={`${sora} text-3xl font-medium leading-[1.1] sm:text-[2.6rem] xl:text-5xl`}>
            Your customers are ready.
            <br />
            Is your{" "}
            <span className="relative inline-block text-[#0f6b45]">
              phone line?
              <svg aria-hidden viewBox="0 0 300 12" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-2.5 w-full text-[#0f8f5a]">
                <path d="M2 8 C 70 1, 190 1, 298 5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>
          </h2>
          <p className="mt-6 max-w-lg text-[#55555C]">
            Every missed call is a potential customer, booking, or sale slipping away. When your team is busy,
            unavailable, or closed, customers shouldn’t have to wait for an answer.
          </p>
          <ul className="mt-8 max-w-lg space-y-3 lg:pb-[clamp(10rem,20vw,17rem)]">
            {POINTS.map(({ icon: Icon, text }) => <li key={text} className="flex items-center gap-3.5 text-[15.5px] font-medium">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl" style={{ background: `${ALERT}1f`, color: ALERT }}>
                  <Icon size={15} aria-hidden />
                </span>
                {text}
              </li>)}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <ProblemDemo />
        </Reveal>
        </div>
      </div>
    </section>;
}
export {
  ProblemStatement
};
