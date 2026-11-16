"use client";

import { motion, useReducedMotion } from "framer-motion";

import CustomCursor from "@/components/CustomCursor";
import SmoothScroll from "@/components/SmoothScroll";
import NavBar from "@/components/sections/NavBar";
import FooterSection from "@/components/sections/FooterSection";
import { CAREERS_EMAIL, OPEN_ROLES } from "@/data/careers";

const YELLOW = "#F8EF3B";
const EASE = [0.22, 1, 0.36, 1];

function SectionLabel({ num, children }) {
  return (
    <p className="flex items-center gap-4 font-sans text-[12px] md:text-[13px] font-semibold tracking-[0.14em] uppercase text-neutral-400">
      <span className="text-white">{num}.</span>
      <span className="h-px w-10 md:w-16 bg-neutral-700" />
      {children}
    </p>
  );
}

export default function CareersPage() {
  const reduce = useReducedMotion();

  const rise = (delay = 0) => ({
    initial: reduce ? false : { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: 0.8, ease: EASE, delay },
  });

  return (
    <SmoothScroll>
      <CustomCursor />
      <main className="relative z-10 w-full text-white">
        <NavBar />

        {/* 01 — Banner */}
        <section
          aria-labelledby="careers-title"
          className="w-full px-6 md:px-14 pt-36 md:pt-52 pb-20 md:pb-32"
        >
          <div className="mx-auto w-full max-w-[1400px]">
            <motion.div {...rise()}>
              <SectionLabel num="01">Careers</SectionLabel>
            </motion.div>

            <motion.h1
              id="careers-title"
              {...rise(0.1)}
              className="mt-10 md:mt-14 font-sans font-extrabold uppercase leading-[0.98] tracking-[-0.03em] text-[clamp(2.4rem,8.6vw,8rem)]"
            >
              <span className="block text-white">Good at what</span>
              <span className="block text-white">you do?</span>
              <span className="block mt-3 md:mt-5" style={{ color: YELLOW }}>
                Good. We like that.
              </span>
            </motion.h1>

            <div className="mt-14 md:mt-24 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14">
              <motion.div {...rise(0.15)} className="md:col-span-6 md:col-start-7 flex flex-col gap-6">
                <p className="font-sans font-light text-[17px] md:text-[22px] leading-[1.55] text-white/90">
                  At Alttred, we want people who think independently, make things happen,
                  question the obvious and care about the work they put out.
                </p>
                <p className="font-sans font-light text-[15px] md:text-[18px] leading-[1.65] text-neutral-400">
                  If you&rsquo;ve got ideas worth exploring and the drive to make them real,
                  we&rsquo;d like to meet you.
                </p>
              </motion.div>
            </div>

            <motion.p
              {...rise(0.2)}
              className="mt-14 md:mt-20 pt-6 border-t border-neutral-800 flex flex-wrap items-center gap-x-4 gap-y-2 font-sans text-[12px] md:text-[14px] font-semibold tracking-[0.14em] uppercase text-white"
            >
              <span>Monday &ndash; Friday</span>
              <span className="text-neutral-600" aria-hidden="true">|</span>
              <span>10 AM &ndash; 7 PM</span>
              <span className="text-neutral-600" aria-hidden="true">|</span>
              <span>Bengaluru, India</span>
            </motion.p>
          </div>
        </section>

        {/* 02 — Open positions */}
        <section
          id="positions"
          aria-labelledby="positions-title"
          className="w-full px-6 md:px-14 py-20 md:py-28 border-t border-neutral-900 bg-[#030303]"
        >
          <div className="mx-auto w-full max-w-[1400px]">
            <motion.div {...rise()}>
              <SectionLabel num="02">Open positions</SectionLabel>
            </motion.div>

            <motion.h2
              id="positions-title"
              {...rise(0.05)}
              className="mt-8 md:mt-12 font-sans font-semibold uppercase leading-[1.05] tracking-tight text-4xl md:text-[2.8rem] text-white"
            >
              Open
              <br />
              <span className="text-neutral-400">roles</span>
            </motion.h2>

            <div className="mt-12 md:mt-16 border-t border-neutral-800">
              {OPEN_ROLES.length === 0 ? (
                <motion.div
                  {...rise(0.1)}
                  className="py-10 md:py-14 flex flex-col md:flex-row md:items-center md:justify-between gap-8"
                >
                  <p className="max-w-xl font-sans font-light text-[16px] md:text-[20px] leading-[1.6] text-white/90">
                    No openings listed right now. If you think you&rsquo;d fit in anyway,
                    write to us and tell us why you&rsquo;d like to work with Alttred.
                  </p>
                  <a
                    href={`mailto:${CAREERS_EMAIL}?subject=Careers`}
                    className="w-fit rounded-full border border-white/40 px-7 py-3 font-sans text-[14px] font-medium text-white transition-colors duration-300 hover:bg-white hover:text-black hover:border-white"
                  >
                    Write to us
                  </a>
                </motion.div>
              ) : (
                <ul>
                  {OPEN_ROLES.map((role, i) => (
                    <motion.li
                      key={role.title}
                      {...rise(i * 0.05)}
                      className="group border-b border-neutral-800"
                    >
                      <a
                        href={`mailto:${CAREERS_EMAIL}?subject=${encodeURIComponent(`Application: ${role.title}`)}`}
                        className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline py-7 md:py-9 transition-colors duration-500 hover:text-[#F8EF3B]"
                      >
                        <span className="md:col-span-1 font-sans text-[12px] font-semibold tracking-[0.14em] text-neutral-500">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="md:col-span-6 font-sans font-semibold uppercase tracking-tight text-[22px] md:text-[32px] leading-[1.1]">
                          {role.title}
                        </span>
                        <span className="md:col-span-4 font-sans font-light text-[14px] md:text-[16px] text-neutral-400 group-hover:text-white/80 transition-colors duration-500">
                          {role.meta}
                        </span>
                        <span aria-hidden="true" className="hidden md:block md:col-span-1 text-right text-2xl transition-transform duration-500 group-hover:translate-x-1">
                          &rarr;
                        </span>
                      </a>
                    </motion.li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>

        <FooterSection />
      </main>
    </SmoothScroll>
  );
}
