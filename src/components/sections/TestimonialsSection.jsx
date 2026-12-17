"use client";

import { useRef, useState } from "react";
import { TESTIMONIALS } from "@/data/testimonials";

function Arrow({ dir, disabled, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={dir === "prev" ? "Previous testimonial" : "Next testimonial"}
      className={`flex size-10 lg:size-[42px] items-center justify-center rounded-full transition-colors duration-300 ${
        disabled ? "bg-[#f0f3f4] cursor-default" : "bg-[#e4e9ec] hover:bg-[#d8dfe3]"
      }`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/icons/arrow-${dir}.svg`}
        alt=""
        aria-hidden="true"
        className={disabled ? "opacity-45" : ""}
      />
    </button>
  );
}

function Card({ item, active, hidden }) {
  return (
    <figure
      aria-hidden={hidden || undefined}
      className={`relative shrink-0 size-[var(--card)] overflow-hidden bg-[#e4e9ec] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
        active ? "" : "lg:scale-[0.927]"
      }`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={item.image}
        alt=""
        loading="lazy"
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <figcaption className="absolute left-4 top-4 flex gap-2.5 font-sans font-semibold text-[#131d2b] text-[13px] leading-[18px] lg:text-[15.7px] lg:leading-[18.9px]">
        <span className="bg-[#f3c1f6] px-5 py-[9px] lg:px-[34px] lg:py-3">{item.brand}</span>
        <span className="rounded-full bg-[#f3c1f6] px-3 py-[9px] lg:px-4 lg:py-3">{item.location}</span>
      </figcaption>
    </figure>
  );
}

export default function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const touchX = useRef(null);
  const last = TESTIMONIALS.length - 1;

  if (TESTIMONIALS.length === 0) return null;

  const go = (step) => setIndex((i) => Math.min(last, Math.max(0, i + step)));

  const onTouchEnd = (e) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
    touchX.current = null;
  };

  // The first card is repeated at the end so the last slide still has a neighbour.
  const cards = [...TESTIMONIALS, TESTIMONIALS[0]];

  return (
    <section
      id="testimonials"
      aria-roledescription="carousel"
      aria-labelledby="testimonials-title"
      className="w-full overflow-hidden bg-[#fafcfc] text-[#131d2b] py-[72px] lg:pt-[84px] lg:pb-[83px] [--card:min(300px,calc(100vw-90px))] [--gap:12px] md:[--card:420px] lg:[--card:min(629px,41.7vw)] lg:[--gap:19px]"
    >
      <h2
        id="testimonials-title"
        className="px-6 lg:px-[53px] flex items-start gap-[26px] font-sans font-medium text-[40px] leading-[44px] tracking-[-1px] lg:text-[clamp(44px,4.25vw,64px)] lg:leading-[1.0625] lg:tracking-[-0.025em]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/icons/quote-mark.svg" alt="" aria-hidden="true" className="hidden lg:block mt-px" />
        <span className="hidden lg:inline">
          Hear our clients <span className="text-[#8a939c]">speak</span>
        </span>
        <span className="lg:hidden">
          Don&rsquo;t take our word <span className="text-[#8a939c]">for it.</span>
        </span>
      </h2>

      <div className="mt-8 grid grid-cols-1 lg:mt-[68px] lg:grid-cols-[calc(var(--card)*0.58)_minmax(0,1fr)] lg:grid-rows-[1fr_auto] lg:pl-14">
        {/* Copy: all quotes share one cell, so the height never jumps between slides */}
        <div aria-live="polite" className="grid content-start px-6 lg:px-0 lg:pr-[min(50px,3.3vw)] lg:col-start-1 lg:row-start-1">
          {TESTIMONIALS.map((t, i) => (
            <blockquote
              key={i}
              aria-hidden={i !== index}
              className={`col-start-1 row-start-1 transition-opacity duration-500 motion-reduce:transition-none ${
                i === index ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            >
              <p className="font-sans font-semibold text-[22px] leading-[29px] tracking-[-0.3px] lg:text-[clamp(18px,1.67vw,25.2px)] lg:leading-[1.29]">
                &quot;{t.quote}&quot;
              </p>
              <footer className="mt-4 flex flex-col gap-2 font-sans font-medium text-[16px] leading-[22px] lg:mt-[21px] lg:gap-[13px] lg:text-[17.8px] lg:leading-6">
                <cite className="not-italic">{t.name}</cite>
                <span className="text-[#7b8794]">{t.role}</span>
              </footer>
              <a
                href="#work-gallery"
                tabIndex={i === index ? 0 : -1}
                className="group mt-6 flex w-fit items-center gap-2 font-sans font-semibold text-[16px] leading-[22px] lg:mt-9 lg:gap-2.5 lg:text-[17px] lg:leading-[23px]"
              >
                More success stories
                <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
              </a>
            </blockquote>
          ))}
        </div>

        <div
          className="mt-[50px] touch-pan-y overflow-hidden lg:mt-0 lg:col-start-2 lg:row-start-1 lg:row-span-2"
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={onTouchEnd}
        >
          <div
            className="flex items-center gap-[var(--gap)] pl-6 lg:pl-0 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            style={{ transform: `translate3d(calc(${-index} * (var(--card) + var(--gap))), 0, 0)` }}
          >
            {cards.map((t, i) => (
              <Card key={i} item={t} active={i === index} hidden={i !== index} />
            ))}
          </div>
        </div>

        <div className="mt-6 px-6 flex gap-3 lg:mt-0 lg:px-0 lg:gap-[13px] lg:col-start-1 lg:row-start-2">
          <Arrow dir="prev" disabled={index === 0} onClick={() => go(-1)} />
          <Arrow dir="next" disabled={index === last} onClick={() => go(1)} />
        </div>
      </div>
    </section>
  );
}
