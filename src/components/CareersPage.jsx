"use client";

/* eslint-disable @next/next/no-img-element */

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Turnstile } from "@marsidev/react-turnstile";

import CustomCursor from "@/components/CustomCursor";
import SmoothScroll from "@/components/SmoothScroll";
import NavBar from "@/components/sections/NavBar";
import FooterSection from "@/components/sections/FooterSection";
import { CAREERS_EMAIL, MAX_CV_MB, OPEN_ROLES } from "@/data/careers";

const EASE = [0.22, 1, 0.36, 1];
const OPEN_APPLICATION = "Something else";

const pad = (n) => String(n).padStart(2, "0");
const wrap = "mx-auto w-full max-w-[1508px] px-6 md:px-14";
const hand = { fontFamily: "var(--font-hand)", fontStyle: "italic", fontWeight: 800 };
const label = "font-sans text-[11px] leading-4 tracking-[1.5px] md:text-[12px] md:leading-[18px] md:tracking-[1.68px] font-semibold uppercase";
const button = "inline-flex items-center justify-center rounded-full px-6 py-4 md:py-[14px] font-sans text-[13px] leading-[19.5px] font-bold uppercase tracking-[1.82px] transition-colors duration-300";

const MARQUEE_DESKTOP = ["Brand Designers", "Performance Marketers", "Social Media Managers", "Shopify Developers", "Motion Designers", "Interns"];
const MARQUEE_MOBILE = ["Brand Designers", "Marketers", "Developers", "Interns"];

const PILLARS = [
  ["Small team, big swings", "You’ll own real briefs from day one — not decks for someone else’s pitch."],
  ["Egos at the door", "The best idea wins, whoever it comes from. Feedback is direct and kind."],
  ["Learn by shipping", "We launch, measure and iterate. Every campaign makes the next one sharper."],
  ["Craft that performs", "Pretty isn’t enough. We design for the click, the scroll and the checkout."],
];

// `height` is the card height in the 266px-wide desktop layout. Salt is desktop only, as in Figma.
const GALLERY = [
  { tag: "Salt Oral Care", src: "/photos/salt.webp", height: 460, desktopOnly: true },
  { tag: "Tanntrim", src: "/photos/tanntrim.webp", height: 560 },
  { tag: "UV Airspace", src: "/photos/uv.webp", height: 620 },
  { tag: "Aminu", src: "/photos/aminu.webp", height: 520 },
  { tag: "Plenaire", src: "/photos/plenaire.webp", height: 440 },
];

const PERKS = [
  ["Health cover", "Medical insurance for you and your family, from day one."],
  ["Hybrid Fridays", "Four days in the studio, Fridays wherever you work best."],
  ["Learning budget", "A yearly budget for courses, books and conferences you pick."],
  ["Tools that don’t lag", "Latest Figma, Adobe, Shopify and AI tools — and a machine that keeps up."],
  ["Real ownership", "Lead client calls and own outcomes, not just deliverables."],
  ["Shoots & offsites", "Studio shoot days, quarterly team outings and one big trip a year."],
];

const STEPS = [
  ["Apply", "Send your portfolio, CV and a few lines on why you’d fit."],
  ["Intro chat", "A 30-minute call to get to know each other and the role."],
  ["Paid task", "A short, paid brief close to the real work you’d do here."],
  ["Meet & offer", "Meet the team in the studio. If it clicks, the offer follows."],
];

function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

function Marquee({ items, className, track }) {
  // Two identical halves, so the -50% ticker loops seamlessly.
  const half = [...items, ...items];
  return (
    <div className={`overflow-hidden bg-[#F8EF3B] text-[#030303] ${className}`} aria-hidden="true">
      <div className="ticker-track ticker-track--clients">
        {[...half, ...half].map((item, i) => (
          <span key={i} className={`flex items-center whitespace-nowrap font-sans font-extrabold ${track}`}>
            {item}
            <span className="text-[16px] md:text-[24px]">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function Bullets({ title, items }) {
  return (
    <div className="flex flex-col gap-2.5 md:gap-[14px]">
      <h4 className={`${label} text-[#737373]`}>{title}</h4>
      <ul className="flex flex-col gap-2.5 md:gap-[14px]">
        {items.map((item) => (
          <li key={item} className="flex gap-2.5 font-sans text-[15px] leading-[21px] md:leading-[22.5px] text-[#131d2b]">
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#030303]" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function RoleRow({ role, open, onToggle, onApply }) {
  const expandable = Boolean(role.details);
  const panelId = `role-${role.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  const pills = "rounded-full border border-[#dee2e6] px-[14px] py-1.5 md:px-4 md:py-2 font-sans text-[14px] leading-[19.5px] font-medium whitespace-nowrap";

  return (
    <li className="border-b border-[#dee2e6]">
      <button
        type="button"
        onClick={expandable ? onToggle : onApply}
        aria-expanded={expandable ? open : undefined}
        aria-controls={expandable ? panelId : undefined}
        className={`group flex w-full items-center gap-3 text-left lg:gap-6 ${
          open ? "pt-6 pb-5 md:pt-8 md:pb-8" : "py-[22px] md:py-8"
        }`}
      >
        <span className="flex min-w-0 flex-1 flex-col gap-1 md:gap-1.5">
          <span className={`${label} text-[#737373]`}>{role.team}</span>
          <span className="font-sans text-[22px] leading-7 tracking-[-0.22px] md:text-[clamp(28px,2.92vw,44px)] md:leading-[1.27] md:tracking-[-0.01em] text-[#131d2b]">
            {role.title}
          </span>
          {!open && (
            <span className="font-sans text-[13px] leading-[19px] font-medium text-[#8a939c] xl:hidden">
              {role.meta.join(" · ")}
            </span>
          )}
        </span>
        <span className="hidden xl:flex items-center gap-2 text-[#131d2b]">
          {role.meta.map((m) => (
            <span key={m} className={pills}>{m}</span>
          ))}
        </span>
        <span
          className={`flex size-11 md:size-14 shrink-0 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-105 ${
            open ? "bg-[#F8EF3B]" : "bg-[#030303]"
          }`}
        >
          <img src={`/icons/${open ? "minus" : "arrow-up-right"}.svg`} alt="" aria-hidden="true" />
        </span>
      </button>

      {expandable && open && (
        <div id={panelId} className="flex flex-col gap-5 pb-8 md:pb-12">
          <div className="flex flex-wrap gap-2 text-[#131d2b] xl:hidden">
            {role.meta.map((m) => (
              <span key={m} className={pills}>{m}</span>
            ))}
          </div>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3 lg:gap-10 xl:gap-16">
            <div className="flex flex-col gap-6">
              <p className="font-sans text-[15px] leading-[23px] md:text-[17px] md:leading-[27.6px] text-[#131d2b]">
                {role.details.about}
              </p>
              <div className="hidden lg:flex flex-wrap gap-3">
                <button type="button" onClick={onApply} className={`${button} bg-[#030303] text-white hover:bg-[#2a2a2a]`}>
                  Apply for this role
                </button>
                {role.details.jdUrl && (
                  <a href={role.details.jdUrl} target="_blank" rel="noopener noreferrer" className={`${button} border border-[#131d2b] text-[#131d2b] hover:bg-[#131d2b] hover:text-white`}>
                    View full JD
                  </a>
                )}
              </div>
            </div>
            <Bullets title="What you’ll do" items={role.details.does} />
            <Bullets title="You’ll fit if" items={role.details.fits} />
          </div>
          <div className="flex flex-col gap-3 lg:hidden">
            <button type="button" onClick={onApply} className={`${button} w-full bg-[#030303] text-white`}>
              Apply for this role
            </button>
            {role.details.jdUrl && (
              <a href={role.details.jdUrl} target="_blank" rel="noopener noreferrer" className={`${button} w-full border border-[#131d2b] text-[#131d2b]`}>
                View full JD
              </a>
            )}
          </div>
        </div>
      )}
    </li>
  );
}

function ApplicationForm({ role, onRoleChange }) {
  const [form, setForm] = useState({ name: "", email: "", portfolio: "", message: "" });
  const [cv, setCv] = useState(null);
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const turnstileRef = useRef(null);
  const fileRef = useRef(null);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onFile = (e) => {
    const file = e.target.files?.[0] || null;
    setError("");
    if (file && !/\.pdf$/i.test(file.name)) {
      setError("Please attach your CV as a PDF.");
    } else if (file && file.size > MAX_CV_MB * 1024 * 1024) {
      setError(`That file is too large. Please keep your CV under ${MAX_CV_MB} MB.`);
    } else {
      setCv(file);
      return;
    }
    e.target.value = "";
    setCv(null);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!turnstileToken) {
      setError("Please complete the verification.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const body = new FormData();
      Object.entries({ ...form, role, turnstileToken }).forEach(([k, v]) => body.append(k, v));
      if (cv) body.append("cv", cv);
      const res = await fetch("/api/careers", { method: "POST", body });
      if (!res.ok) throw new Error("Failed to send");
      setSent(true);
    } catch {
      setError(`Something went wrong. Please try again or email us at ${CAREERS_EMAIL}.`);
      // Tokens are single-use — reset so the next attempt gets a fresh one.
      setTurnstileToken("");
      turnstileRef.current?.reset();
    } finally {
      setBusy(false);
    }
  };

  const reset = () => {
    setForm({ name: "", email: "", portfolio: "", message: "" });
    setCv(null);
    onRoleChange("");
    setTurnstileToken("");
    setSent(false);
  };

  if (sent) {
    return (
      <div role="status" className="flex flex-col gap-5">
        <p className={`${label} text-[#d4d4d4]`}>Application sent</p>
        <h3 className="font-sans font-semibold text-3xl md:text-4xl uppercase leading-[1.1] tracking-tight text-white">
          Thank you.
          <br />
          <span className="text-[#a1a1a1]">We’ll be in touch.</span>
        </h3>
        <button type="button" onClick={reset} className={`${label} mt-6 w-fit text-[#a1a1a1] hover:text-white transition-colors`}>
          Send another application
        </button>
      </div>
    );
  }

  const field = "flex flex-col gap-3 pb-5 border-b border-[#404040] focus-within:border-white transition-colors duration-300";
  const input = "w-full bg-transparent font-sans text-[17px] leading-6 text-white placeholder-[#737373] outline-none";

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-6">
      <label className={field}>
        <span className={`${label} !text-[12px] text-[#d4d4d4]`}>Name</span>
        <input className={input} name="name" type="text" autoComplete="name" required value={form.name} onChange={onChange} placeholder="Your full name" />
      </label>
      <label className={field}>
        <span className={`${label} !text-[12px] text-[#d4d4d4]`}>Email</span>
        <input className={input} name="email" type="email" autoComplete="email" required value={form.email} onChange={onChange} placeholder="your@email.com" />
      </label>
      <label className={field}>
        <span className={`${label} !text-[12px] text-[#d4d4d4]`}>Role</span>
        {OPEN_ROLES.length === 0 ? (
          <input className={input} name="role" type="text" required value={role} onChange={(e) => onRoleChange(e.target.value)} placeholder="What do you do?" />
        ) : (
        <span className="relative">
          <select
            className={`${input} appearance-none pr-8 [&>option]:bg-[#030303] [&>option]:text-white ${role ? "" : "!text-[#737373]"}`}
            name="role"
            required
            value={role}
            onChange={(e) => onRoleChange(e.target.value)}
          >
            <option value="" disabled>Select a role</option>
            {OPEN_ROLES.map((r) => (
              <option key={r.title}>{r.title}</option>
            ))}
            <option>{OPEN_APPLICATION}</option>
          </select>
          <img src="/icons/chevron-down.svg" alt="" aria-hidden="true" className="pointer-events-none absolute right-0 top-1" />
        </span>
        )}
      </label>
      <label className={field}>
        <span className={`${label} !text-[12px] text-[#d4d4d4]`}>Portfolio</span>
        <input className={input} name="portfolio" type="text" value={form.portfolio} onChange={onChange} placeholder="Behance, Dribbble or website link" />
      </label>
      <label className={field}>
        <span className={`${label} !text-[12px] text-[#d4d4d4]`}>Why you?</span>
        <input className={input} name="message" type="text" value={form.message} onChange={onChange} placeholder="Tell us what you’d bring to the team…" />
      </label>

      <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-[#404040] px-[18px] py-4 md:px-5 md:py-[18px] transition-colors duration-300 hover:border-white focus-within:border-white">
        <span className="font-sans text-[20px] leading-[27px] font-medium text-[#F8EF3B]" aria-hidden="true">+</span>
        <span className="min-w-0 truncate font-sans text-[15px] leading-[22px] text-[#d4d4d4]">
          {cv ? cv.name : `Attach CV (PDF, max ${MAX_CV_MB} MB)`}
        </span>
        <input ref={fileRef} type="file" accept=".pdf,application/pdf" onChange={onFile} className="sr-only" />
      </label>

      <Turnstile
        ref={turnstileRef}
        siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "0x4AAAAAAE6bWGblrsXoW3Cb"}
        onSuccess={(token) => setTurnstileToken(token)}
        onExpire={() => setTurnstileToken("")}
        onError={() => setTurnstileToken("")}
      />

      <button type="submit" disabled={busy} className={`${button} !py-4 bg-white text-[#030303] hover:bg-neutral-300 disabled:opacity-50 disabled:cursor-not-allowed`}>
        {busy ? "Sending…" : "Submit application"}
      </button>
      {error && (
        <p role="alert" className="font-sans text-[14px] text-red-400">{error}</p>
      )}
    </form>
  );
}

export default function CareersPage() {
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState("All");
  const [openRole, setOpenRole] = useState(OPEN_ROLES[0]?.title ?? null);
  const [role, setRole] = useState("");

  const rise = (delay = 0) => ({
    initial: reduce ? false : { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.1 },
    transition: { duration: 0.8, ease: EASE, delay },
  });

  const hiring = OPEN_ROLES.length > 0;
  const count = pad(OPEN_ROLES.length);
  const teams = [...new Set(OPEN_ROLES.map((r) => r.team))];
  const filters = [
    ["All", OPEN_ROLES.length],
    ...teams.map((t) => [t, OPEN_ROLES.filter((r) => r.team === t).length]),
  ];
  const visible = filter === "All" ? OPEN_ROLES : OPEN_ROLES.filter((r) => r.team === filter);

  const apply = (title) => {
    setRole(title);
    scrollToId("apply");
  };

  const facts = [
    { value: count, name: "Open roles" },
    { value: "Bengaluru", name: "Where we sit" },
    { value: "Hybrid", name: "How we work" },
    { value: "10–7, Mon–Fri", name: "Our hours", mobileValue: "10–7", mobileName: "Mon–Fri" },
  ];

  const h2 = "font-sans font-medium text-[36px] leading-10 tracking-[-0.72px] md:text-[clamp(44px,4.25vw,64px)] md:leading-[1.05] md:tracking-[-0.02em]";

  return (
    <SmoothScroll>
      <CustomCursor />
      <main className="relative z-10 w-full overflow-x-clip text-white">
        <NavBar />

        {/* Hero */}
        <section aria-labelledby="careers-title" className="relative overflow-hidden bg-[#030303]">
          <div className={`${wrap} relative flex flex-col gap-7 pt-[136px] pb-12 md:gap-11 md:pt-[220px] md:pb-[72px]`}>
            {hiring && (
            <p className="absolute top-[90px] right-[-4px] origin-top-left -rotate-[8deg] rounded-full bg-[#F8EF3B] px-[18px] pt-2 pb-3 text-[22px] leading-[26px] text-[#030303] md:top-[150px] md:right-[58px] md:px-7 md:pt-[14px] md:pb-[18px] md:text-[clamp(26px,2.65vw,40px)] md:leading-[1.1]" style={hand}>
              we’re hiring!
            </p>
            )}

            <motion.p {...rise()} className="font-sans text-[12px] leading-[18px] tracking-[1.2px] md:text-[14px] md:leading-[21px] md:tracking-[1.12px] font-semibold uppercase text-[#F8EF3B]">
              {hiring ? `Careers — ${count} open roles` : "Careers — no open roles right now"}
            </motion.p>

            <motion.h1 id="careers-title" {...rise(0.08)} className="font-sans font-light text-[46px] leading-[50px] tracking-[-0.92px] md:text-[clamp(56px,7.43vw,112px)] md:leading-none md:tracking-[-0.02em] text-white">
              Help us build brands <br className="hidden md:block" />
              <span className="font-extrabold">
                people can’t <span className="text-[#F8EF3B]">scroll past.</span>
              </span>
            </motion.h1>

            <motion.div {...rise(0.16)} className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
              <p className="max-w-[560px] font-sans font-light text-[17px] leading-[27px] md:text-[20px] md:leading-8 text-[#d4d4d4]">
                <span className="md:hidden">
                  A small, sharp crew of designers, marketers and builders in Bengaluru. No politics, no red tape, no big egos.
                </span>
                <span className="hidden md:inline">
                  We’re a small, sharp crew of designers, marketers and builders in Bengaluru. No politics, no red tape, no big egos — just work that performs and people who care how it looks.
                </span>
              </p>
              <div className="flex flex-col gap-3 md:flex-row">
                <button type="button" onClick={() => scrollToId("open-roles")} className={`${button} bg-white text-[#030303] hover:bg-neutral-300`}>
                  View open roles
                </button>
                <button type="button" onClick={() => scrollToId("how-we-hire")} className={`${button} border border-white text-white hover:bg-white hover:text-[#030303]`}>
                  How we hire
                </button>
              </div>
            </motion.div>

            <motion.dl {...rise(0.22)} className="grid grid-cols-2 gap-x-4 gap-y-5 border-t border-[#262626] pt-6 md:grid-cols-4 md:gap-0 md:pt-7">
              {facts.map((f) => (
                <div key={f.name} className="flex flex-col-reverse justify-end gap-0.5 md:gap-1">
                  <dt className="font-sans text-[11px] leading-4 tracking-[1.5px] md:text-[12px] md:leading-[18px] md:tracking-[1.68px] font-semibold uppercase text-[#a1a1a1]">
                    <span className="md:hidden">{f.mobileName || f.name}</span>
                    <span className="hidden md:inline">{f.name}</span>
                  </dt>
                  <dd className="font-sans font-medium text-[24px] leading-[30px] tracking-[-0.48px] md:text-[clamp(20px,2.12vw,32px)] md:leading-[1.25] md:tracking-[-0.02em] text-white">
                    <span className="md:hidden">{f.mobileValue || f.value}</span>
                    <span className="hidden md:inline">{f.value}</span>
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>
        </section>

        {hiring && (
          <>
        <Marquee items={MARQUEE_MOBILE} className="py-[14px] md:hidden" track="gap-5 pr-5 text-[22px] leading-7 tracking-[-0.44px]" />
        <Marquee items={MARQUEE_DESKTOP} className="hidden py-5 md:block" track="gap-9 pr-9 text-[34px] leading-10 tracking-[-0.68px]" />
          </>
        )}

        {/* How we work */}
        <section aria-labelledby="how-we-work" className="bg-white text-[#171717]">
          <div className={`${wrap} flex flex-col gap-7 py-[72px] md:gap-[72px] md:py-32`}>
            <motion.div {...rise()} className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <h2 id="how-we-work" className={h2}>
                How we <span className="text-[#737373]">work</span>
              </h2>
              <p className="hidden md:block max-w-[380px] font-sans text-[17px] leading-[27.6px] text-[#737373]">
                Four things we hold each other to. If they sound like you, you’ll fit right in.
              </p>
            </motion.div>
            <ul className="grid grid-cols-1 gap-7 md:grid-cols-2 md:gap-8 xl:grid-cols-4">
              {PILLARS.map(([title, body], i) => (
                <motion.li key={title} {...rise(i * 0.06)} className="flex flex-col gap-2.5 border-t border-[#171717] pt-5 md:gap-4 md:pt-7">
                  <span className="font-sans text-[12px] leading-[18px] tracking-[1.2px] md:text-[14px] md:leading-[21px] md:tracking-[1.12px] font-semibold text-[#737373]">
                    {pad(i + 1)}
                  </span>
                  <h3 className="font-sans font-medium text-[22px] leading-7 tracking-[-0.44px] md:text-[clamp(22px,1.86vw,28px)] md:leading-[1.22] md:tracking-[-0.02em]">
                    {title}
                  </h3>
                  <p className="font-sans text-[15px] leading-[23px] md:text-[17px] md:leading-[27.6px] text-[#737373]">
                    {body}
                  </p>
                </motion.li>
              ))}
            </ul>
          </div>
        </section>

        {/* Work you'll touch */}
        <section aria-labelledby="work-title" className="bg-white text-[#171717]">
          <div className="mx-auto w-full max-w-[1508px] pt-4 pb-[72px] md:pt-0 md:pb-32">
            <motion.h2 {...rise()} id="work-title" className={`${h2} px-6 md:px-14`}>
              Work <span className="text-[#737373]">you’ll get your hands on</span>
            </motion.h2>
            <ul className="no-scrollbar mt-6 flex snap-x snap-mandatory scroll-px-6 gap-3 overflow-x-auto px-6 md:mt-10 md:grid md:grid-cols-5 md:items-end md:gap-4 md:overflow-visible md:px-14">
              {GALLERY.map((item) => (
                <li
                  key={item.tag}
                  className={`relative w-[240px] shrink-0 snap-start overflow-hidden bg-neutral-100 aspect-[3/4] md:w-auto md:aspect-[var(--ratio)] ${item.desktopOnly ? "hidden md:block" : ""}`}
                  style={{ "--ratio": `266 / ${item.height}` }}
                >
                  <img src={item.src} alt={item.tag} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                  <span className="absolute left-2.5 top-2.5 rounded-full bg-[#030303]/50 px-2.5 py-1 font-sans text-[12px] leading-[17px] font-medium text-white backdrop-blur-md lg:left-4 lg:top-4 lg:px-3 lg:leading-[18px]">
                    {item.tag}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Perks */}
        <section aria-labelledby="perks-title" className="bg-[#030303]">
          <div className={`${wrap} flex flex-col gap-7 py-[72px] md:gap-16 md:py-32`}>
            <motion.h2 {...rise()} id="perks-title" className="flex flex-col text-[#F8EF3B]">
              <span className="text-[40px] leading-[46px] md:text-[clamp(52px,5.3vw,80px)] md:leading-[1.05] md:tracking-[-0.01em]" style={hand}>
                we look after
              </span>
              <span className="font-sans font-extrabold text-[60px] leading-[60px] tracking-[-0.6px] md:text-[clamp(80px,8.5vw,128px)] md:leading-[0.94] md:tracking-[-0.01em]">
                our people
              </span>
            </motion.h2>
            <ul className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-3">
              {PERKS.map(([title, body], i) => (
                <motion.li key={title} {...rise((i % 3) * 0.06)} className="flex flex-col gap-[14px] border border-[#262626] px-6 pt-6 pb-7 md:px-8 md:pt-9 md:pb-10">
                  <span className="text-[28px] leading-8 text-[#F8EF3B]" style={hand}>{pad(i + 1)}</span>
                  <h3 className="font-sans font-medium text-[26px] leading-8 tracking-[-0.52px] text-white">{title}</h3>
                  <p className="font-sans font-light text-[17px] leading-[27.6px] text-[#d4d4d4]">{body}</p>
                </motion.li>
              ))}
            </ul>
          </div>
        </section>

        {/* Open roles */}
        <section id="open-roles" aria-labelledby="open-roles-title" className="scroll-mt-12 bg-[#fafcfc] text-[#131d2b]">
          <div className={`${wrap} flex flex-col gap-6 py-[72px] md:gap-12 md:py-32`}>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <h2 id="open-roles-title" className={h2}>
                Open roles <span className="text-[#8a939c]">({count})</span>
              </h2>
              {hiring && (
              <div className="no-scrollbar -mx-6 flex gap-2 overflow-x-auto px-6 md:mx-0 md:px-0">
                {filters.map(([name, n]) => (
                  <button
                    key={name}
                    type="button"
                    onClick={() => setFilter(name)}
                    aria-pressed={filter === name}
                    className={`shrink-0 rounded-full border px-4 py-2 md:px-[18px] md:py-2.5 font-sans text-[14px] leading-[19.5px] font-medium transition-colors duration-300 ${
                      filter === name
                        ? "border-[#030303] bg-[#030303] text-white"
                        : "border-[#dee2e6] text-[#131d2b] hover:border-[#131d2b]"
                    }`}
                  >
                    {name} · {n}
                  </button>
                ))}
              </div>
              )}
            </div>

            {hiring ? (
              <ul className="border-t border-[#dee2e6]">
                {visible.map((r) => (
                  <RoleRow
                    key={r.title}
                    role={r}
                    open={openRole === r.title}
                    onToggle={() => setOpenRole(openRole === r.title ? null : r.title)}
                    onApply={() => apply(r.title)}
                  />
                ))}
              </ul>
            ) : (
              <p className="border-t border-[#dee2e6] pt-8 font-sans text-[17px] text-[#8a939c]">
                No openings listed right now.
              </p>
            )}

            <p className="font-sans text-[15px] leading-[23px] md:text-[17px] md:leading-[27.6px] text-[#8a939c]">
              Don’t see your role? Pitch us anyway at{" "}
              <a href={`mailto:${CAREERS_EMAIL}?subject=Careers`} className="break-all font-semibold text-[#131d2b] underline-offset-4 hover:underline">
                {CAREERS_EMAIL}
              </a>
            </p>
          </div>
        </section>

        {/* How we hire */}
        <section id="how-we-hire" aria-labelledby="how-we-hire-title" className="bg-[#F8EF3B] text-[#030303]">
          <div className={`${wrap} flex flex-col gap-7 py-[72px] md:gap-16 md:py-32`}>
            <motion.div {...rise()} className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
              <h2 id="how-we-hire-title" className="flex flex-col">
                <span className="text-[36px] leading-10 md:text-[64px] md:leading-[68px] md:tracking-[-0.64px]" style={hand}>how we</span>
                <span className="font-sans font-extrabold text-[72px] leading-[68px] tracking-[-0.72px] md:text-[120px] md:leading-[112px] md:tracking-[-1.2px]">hire.</span>
              </h2>
              <p className="max-w-[420px] font-sans text-[15px] leading-[23px] md:text-[17px] md:leading-[27.6px]">
                Four steps, about two weeks. Shortlisted candidates hear from us by email within 7 days — please skip the calls and DMs.
              </p>
            </motion.div>
            <ol className="grid grid-cols-1 gap-7 md:grid-cols-2 md:gap-8 xl:grid-cols-4">
              {STEPS.map(([title, body], i) => (
                <motion.li key={title} {...rise(i * 0.06)} className="flex flex-col gap-3 border-t border-[#030303] pt-6">
                  <span className="font-sans text-[12px] leading-[18px] tracking-[1.68px] font-semibold uppercase">Step {pad(i + 1)}</span>
                  <h3 className="font-sans font-extrabold text-[40px] leading-[44px] tracking-[-0.8px]">{title}</h3>
                  <p className="font-sans text-[17px] leading-[27.6px]">{body}</p>
                </motion.li>
              ))}
            </ol>
          </div>
        </section>

        {/* Apply */}
        <section id="apply" aria-labelledby="apply-title" className="border-t border-[#171717] bg-[#030303]">
          <div className="mx-auto grid w-full max-w-[896px] grid-cols-1 gap-9 px-6 py-20 md:grid-cols-[minmax(0,344px)_minmax(0,424px)] md:grid-rows-[auto_1fr] md:gap-x-20 md:gap-y-0 md:py-28 md:box-content">
            <h2 id="apply-title" className="font-sans font-semibold uppercase text-[40px] leading-[44px] tracking-[-1px] md:text-[44.8px] md:leading-[49.3px] md:tracking-[-1.12px] text-white">
              Join
              <br />
              <span className="text-[#a1a1a1]">the team</span>
            </h2>
            <div className="md:col-start-2 md:row-start-1 md:row-span-2">
              <ApplicationForm role={role} onRoleChange={setRole} />
            </div>
            <div className="flex flex-col gap-1.5 md:col-start-1 md:row-start-2 md:self-end md:gap-2">
              <p className={`${label} !text-[12px] text-[#d4d4d4]`}>We read every application</p>
              <p className="font-sans text-[16px] leading-6 md:text-[17px] md:leading-[25px] text-white">Or send your portfolio to</p>
              <a href={`mailto:${CAREERS_EMAIL}?subject=Careers`} className="w-fit max-w-full break-all font-sans font-semibold text-[17px] leading-6 md:text-[18px] md:leading-[26px] text-[#F8EF3B] underline-offset-4 hover:underline">
                {CAREERS_EMAIL}
              </a>
            </div>
          </div>
        </section>

        <FooterSection />
      </main>
    </SmoothScroll>
  );
}
