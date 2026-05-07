"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const PHOTOS = [
  "https://lh3.googleusercontent.com/gps-cs-s/APNQkAEBs36CeqhE7ygdYsjOQMnPU-vdndMYS4phnhWH5tMhszqzda9Kpx0NCKK5POdZz450WpSdSvOKfsuPBI0_yDo2PbyLXJZESe9qQmM0wnNwLMJvaxy34ZFfaohou2ar7Q6Ummg9=w800-h600-k-no",
  "https://lh3.googleusercontent.com/gps-cs-s/APNQkAGKUvIMrf-98sdAeh3wPs-Rge-jql85rPohvJ3q-FtcLKqLFp7UG22bniDA5DnpYTNm57OMddDHo33oqq1xRe2bh3ZXVWNt6_ubPdaPrpZ76-v0apWEHPkRVP_KgO2stbFaOHxE=w800-h600-k-no",
  "https://lh3.googleusercontent.com/gps-cs-s/APNQkAHkPwS5nQyREiAHKM306LYQ2wYSPoIBfZ214VRjrt7q739-SXkocBN3gRL1ewpacN2UivA-FqtFstSa6bJNeeXQoBuVzBMVAv-WfvV9g41s1xOMKdsFebMp5b6Y256uKuz_HKzN=w800-h600-k-no",
];

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

function AnimateIn({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const { ref, visible } = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.75s cubic-bezier(0.32,0.72,0,1) ${delay}ms, transform 0.75s cubic-bezier(0.32,0.72,0,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function IconDroplet() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>
    </svg>
  );
}
function IconShield() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    </svg>
  );
}
function IconClock() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
    </svg>
  );
}
function IconStar() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </svg>
  );
}
function IconPhone() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.08 6.08l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
    </svg>
  );
}
function IconArrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17L17 7M7 7h10v10"/>
    </svg>
  );
}
function IconCheck() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  );
}
function IconWrench() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
    </svg>
  );
}
function IconClipboard() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/>
    </svg>
  );
}
function IconHome() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
    </svg>
  );
}
function IconMapPin() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
    </svg>
  );
}
function IconChevron() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="6 9 12 15 18 9"/>
    </svg>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: "1px solid oklch(38% 0.07 148)" }}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left gap-4"
        aria-expanded={open}
      >
        <span
          className="font-semibold text-base leading-snug"
          style={{ fontFamily: "var(--font-zilla)", color: "oklch(94% 0.02 90)" }}
        >
          {q}
        </span>
        <span
          className="flex-shrink-0 transition-transform duration-300"
          style={{
            color: "oklch(62% 0.11 52)",
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
          }}
        >
          <IconChevron />
        </span>
      </button>
      <div
        style={{
          maxHeight: open ? "400px" : "0",
          overflow: "hidden",
          transition: "max-height 0.4s cubic-bezier(0.32,0.72,0,1)",
        }}
      >
        <p className="pb-5 text-sm leading-relaxed" style={{ color: "oklch(78% 0.04 148)" }}>
          {a}
        </p>
      </div>
    </div>
  );
}

function StatCounter({ end, suffix = "", label }: { end: number; suffix?: string; label: string }) {
  const [count, setCount] = useState(0);
  const { ref, visible } = useInView(0.3);
  useEffect(() => {
    if (!visible) return;
    let start = 0;
    const duration = 1400;
    const step = (end / duration) * 16;
    const interval = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(interval);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(interval);
  }, [visible, end]);
  return (
    <div ref={ref} className="text-center">
      <div
        className="text-5xl font-bold mb-2 leading-none"
        style={{ fontFamily: "var(--font-zilla)", color: "oklch(62% 0.11 52)" }}
      >
        {count}{suffix}
      </div>
      <div className="text-sm uppercase tracking-widest" style={{ color: "oklch(72% 0.05 148)" }}>
        {label}
      </div>
    </div>
  );
}

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Peel Friendly HandyMan Certified Plumber",
    description:
      "Certified plumber with 20+ years of experience serving Mississauga, Peel Region, and the GTA. Same-day service, city permit compliance, fair pricing.",
    telephone: "647-705-1445",
    areaServed: ["Mississauga", "Peel Region", "Niagara Falls", "GTA", "Ontario"],
    openingHours: ["Mo-Sa 08:00-20:00"],
    image: PHOTOS[0],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "82",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* NAV */}
      <header
        className="fixed top-0 left-0 right-0 z-50"
        style={{
          background: "oklch(28% 0.07 148 / 0.92)",
          backdropFilter: "blur(16px)",
          borderBottom: "1px solid oklch(36% 0.07 148)",
        }}
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2">
            <span style={{ color: "oklch(62% 0.11 52)" }}>
              <IconDroplet />
            </span>
            <span
              className="font-bold text-lg leading-none"
              style={{ fontFamily: "var(--font-zilla)", color: "oklch(94% 0.02 90)" }}
            >
              Peel Friendly{" "}
              <span style={{ color: "oklch(62% 0.11 52)" }}>HandyMan</span>
            </span>
          </a>
          <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
            {(
              [
                ["#services", "Services"],
                ["#process", "How It Works"],
                ["#reviews", "Reviews"],
                ["#faq", "FAQ"],
                ["#contact", "Contact"],
              ] as [string, string][]
            ).map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="text-sm font-medium transition-colors duration-200"
                style={{ color: "oklch(78% 0.04 148)" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "oklch(72% 0.10 52)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "oklch(78% 0.04 148)")
                }
              >
                {label}
              </a>
            ))}
          </nav>
          <a
            href="tel:647-705-1445"
            className="flex items-center gap-2 font-semibold text-sm px-4 py-2 rounded-full transition-all duration-300 active:scale-[0.97]"
            style={{ background: "oklch(62% 0.11 52)", color: "oklch(20% 0.04 148)" }}
          >
            <IconPhone />
            Call Tom
          </a>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section
          className="min-h-[100dvh] pt-28 pb-20 px-6 flex items-center"
          style={{ background: "oklch(28% 0.07 148)" }}
          aria-label="Hero"
        >
          <div className="max-w-6xl mx-auto w-full">
            <div
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs uppercase tracking-widest font-semibold mb-8"
              style={{
                background: "oklch(34% 0.08 148)",
                color: "oklch(62% 0.11 52)",
                border: "1px solid oklch(44% 0.08 148)",
              }}
            >
              <IconShield />
              Certified Plumber · Mississauga &amp; GTA
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h1
                  className="text-5xl md:text-7xl font-bold leading-[1.05] mb-6"
                  style={{ fontFamily: "var(--font-zilla)", color: "oklch(94% 0.02 90)" }}
                >
                  Tom Fixes It.
                  <br />
                  <span style={{ color: "oklch(62% 0.11 52)" }}>
                    Right. With a Permit.
                  </span>
                </h1>
                <p
                  className="text-lg leading-relaxed mb-8 max-w-md"
                  style={{ color: "oklch(78% 0.04 148)" }}
                >
                  Certified plumber with 20+ years of experience. Same-day kitchen,
                  bathroom, and drainage work across Mississauga, Peel, and the GTA.
                  City permits pulled when the job calls for it — protecting your home
                  and your insurance.
                </p>
                <div className="flex items-center gap-3 mb-8">
                  <div className="flex gap-0.5" style={{ color: "oklch(72% 0.13 52)" }}>
                    {[...Array(5)].map((_, i) => (
                      <IconStar key={i} />
                    ))}
                  </div>
                  <span
                    className="text-sm font-semibold"
                    style={{ color: "oklch(94% 0.02 90)" }}
                  >
                    4.9
                  </span>
                  <span className="text-sm" style={{ color: "oklch(72% 0.05 148)" }}>
                    across 82 Google reviews
                  </span>
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href="tel:647-705-1445"
                    className="inline-flex items-center justify-center gap-3 rounded-full px-6 py-3.5 font-bold text-base transition-all duration-300 active:scale-[0.97] group"
                    style={{ background: "oklch(62% 0.11 52)", color: "oklch(20% 0.04 148)" }}
                  >
                    <IconPhone />
                    Call Now: 647-705-1445
                    <span
                      className="w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105"
                      style={{ background: "oklch(52% 0.10 52)" }}
                    >
                      <IconArrow />
                    </span>
                  </a>
                  <a
                    href="#services"
                    className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-semibold text-base transition-all duration-300 active:scale-[0.97]"
                    style={{
                      background: "oklch(34% 0.08 148)",
                      color: "oklch(94% 0.02 90)",
                      border: "1px solid oklch(44% 0.08 148)",
                    }}
                  >
                    See Services
                  </a>
                </div>
              </div>

              {/* Right bento */}
              <div className="grid grid-cols-2 gap-4">
                <div
                  className="col-span-2 rounded-[2rem] p-2"
                  style={{
                    background: "oklch(34% 0.08 148)",
                    border: "1px solid oklch(44% 0.08 148)",
                  }}
                >
                  <div
                    className="rounded-[calc(2rem-0.5rem)] overflow-hidden relative"
                    style={{ height: "220px" }}
                  >
                    <Image
                      src={PHOTOS[0]}
                      alt="Plumbing work completed by Tom"
                      fill
                      className="object-cover"
                      priority
                    />
                  </div>
                </div>
                {(
                  [
                    ["20+", "Years\nExperience"],
                    ["82", "5-Star\nReviews"],
                    ["Same\nDay", "Service\nAvailable"],
                    ["Permit", "Compliance\nIncluded"],
                  ] as [string, string][]
                ).map(([value, label]) => (
                  <div
                    key={value}
                    className="rounded-2xl p-5 flex flex-col gap-1"
                    style={{
                      background: "oklch(32% 0.075 148)",
                      border: "1px solid oklch(42% 0.08 148)",
                    }}
                  >
                    <div
                      className="text-2xl font-bold leading-tight whitespace-pre-line"
                      style={{ fontFamily: "var(--font-zilla)", color: "oklch(62% 0.11 52)" }}
                    >
                      {value}
                    </div>
                    <div
                      className="text-xs leading-tight whitespace-pre-line"
                      style={{ color: "oklch(72% 0.05 148)" }}
                    >
                      {label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CERT STRIP */}
        <section
          style={{
            background: "oklch(24% 0.065 148)",
            borderTop: "1px solid oklch(34% 0.07 148)",
            borderBottom: "1px solid oklch(34% 0.07 148)",
          }}
          aria-label="Certifications"
        >
          <div className="max-w-6xl mx-auto px-6 py-8 flex flex-wrap items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="flex gap-0.5" style={{ color: "oklch(72% 0.13 52)" }}>
                {[...Array(5)].map((_, i) => (
                  <IconStar key={i} />
                ))}
              </div>
              <span
                className="font-bold text-lg"
                style={{ fontFamily: "var(--font-zilla)", color: "oklch(94% 0.02 90)" }}
              >
                4.9
              </span>
              <span className="text-sm" style={{ color: "oklch(72% 0.05 148)" }}>
                82 Google Reviews
              </span>
            </div>
            <div className="flex flex-wrap gap-3">
              {[
                "Certified Plumber",
                "City Permit Compliance",
                "LGBTQ+ Friendly",
                "20+ Years Experience",
                "Mon–Sat 8am–8pm",
              ].map((c) => (
                <span
                  key={c}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full uppercase tracking-wide"
                  style={{
                    background: "oklch(32% 0.075 148)",
                    color: "oklch(72% 0.10 52)",
                    border: "1px solid oklch(42% 0.08 148)",
                  }}
                >
                  <IconCheck />
                  {c}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section
          id="services"
          className="py-28 px-6"
          style={{ background: "oklch(28% 0.07 148)" }}
          aria-label="Services"
        >
          <div className="max-w-6xl mx-auto">
            <AnimateIn>
              <div
                className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs uppercase tracking-widest font-semibold mb-6"
                style={{
                  background: "oklch(34% 0.08 148)",
                  color: "oklch(62% 0.11 52)",
                  border: "1px solid oklch(44% 0.08 148)",
                }}
              >
                <IconWrench />
                What Tom Does
              </div>
              <h2
                className="text-4xl md:text-5xl font-bold mb-4"
                style={{ fontFamily: "var(--font-zilla)", color: "oklch(94% 0.02 90)" }}
              >
                Complete Plumbing Services
              </h2>
              <p
                className="text-lg max-w-2xl mb-14"
                style={{ color: "oklch(78% 0.04 148)" }}
              >
                From a dripping faucet to a full drainage system relocation — Tom
                handles it correctly the first time, pulling city permits for regulated
                work so your home&apos;s records stay clean.
              </p>
            </AnimateIn>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                {
                  num: "01",
                  title: "Kitchen Plumbing",
                  desc: "Faucet replacement, sink repair, dishwasher and appliance hookup, leak detection behind cabinetry. Tom offers same-day scheduling when your kitchen is out of commission — often completed within hours of your call.",
                  tags: ["Faucet Replacement", "Leak Repair", "Appliance Hookup"],
                },
                {
                  num: "02",
                  title: "Bathroom & Toilet Work",
                  desc: "Toilet repair and replacement, vanity plumbing, shower rough-in, drain unclogging. Bathroom plumbing failures don't wait — neither does Tom. Same-day bathroom calls are the most common request across 82 reviews.",
                  tags: ["Toilet Repair", "Drain Cleaning", "Shower Rough-In"],
                },
                {
                  num: "03",
                  title: "Drainage System Relocation",
                  desc: 'Full residential drainage system relocation and modification for major renovations. City permits pulled when required — protecting your project, your insurance, and the resale value of your home. Ben S. called it "headache-free at a very reasonable price."',
                  tags: ["Drainage Relocation", "City Permits", "Major Renos"],
                },
                {
                  num: "04",
                  title: "Pipe Repair & Leak Detection",
                  desc: "Visible and hidden pipe leak repair. Tom locates the source before cutting drywall unnecessarily — saving you money on restoration. Leak detection is included in the initial assessment at no extra charge.",
                  tags: ["Leak Detection", "Pipe Repair", "Hidden Leaks"],
                },
                {
                  num: "05",
                  title: "Water Heater Services",
                  desc: "Water heater installation and replacement for tank and tankless units. Tom is familiar with both gas and electric configurations across the GTA and can advise on the right upgrade for your household size and usage pattern.",
                  tags: ["Tank Replacement", "Tankless Install", "Gas & Electric"],
                },
                {
                  num: "06",
                  title: "Framing & Rough-In Work",
                  desc: "Structural framing and plumbing rough-in to accompany full renovation projects — including work requiring city permits in Niagara Falls and Peel Region. Tom coordinates with contractors or works directly with homeowners.",
                  tags: ["Rough-In", "Framing", "Permit Projects"],
                },
              ].map(({ num, title, desc, tags }, i) => (
                <AnimateIn key={num} delay={i * 80}>
                  <div
                    className="rounded-[2rem] p-2 h-full transition-transform duration-300 hover:scale-[1.01]"
                    style={{
                      background: "oklch(32% 0.075 148)",
                      border: "1px solid oklch(42% 0.08 148)",
                    }}
                  >
                    <div
                      className="rounded-[calc(2rem-0.5rem)] p-6 h-full flex flex-col gap-4"
                      style={{
                        background: "oklch(30% 0.072 148)",
                        boxShadow: "inset 0 1px 1px oklch(50% 0.08 148 / 0.15)",
                      }}
                    >
                      <div
                        className="text-4xl font-bold leading-none"
                        style={{ fontFamily: "var(--font-zilla)", color: "oklch(44% 0.09 148)" }}
                      >
                        {num}
                      </div>
                      <h3
                        className="text-xl font-bold"
                        style={{ fontFamily: "var(--font-zilla)", color: "oklch(94% 0.02 90)" }}
                      >
                        {title}
                      </h3>
                      <p
                        className="text-sm leading-relaxed flex-grow"
                        style={{ color: "oklch(78% 0.04 148)" }}
                      >
                        {desc}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {tags.map((t) => (
                          <span
                            key={t}
                            className="text-xs px-2.5 py-1 rounded-full font-medium"
                            style={{
                              background: "oklch(24% 0.065 148)",
                              color: "oklch(72% 0.10 52)",
                            }}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </AnimateIn>
              ))}
            </div>
          </div>
        </section>

        {/* PHOTO GALLERY */}
        <section
          style={{
            background: "oklch(24% 0.065 148)",
            paddingTop: "5rem",
            paddingBottom: "5rem",
          }}
          aria-label="Photo gallery"
        >
          <div className="max-w-6xl mx-auto px-6">
            <AnimateIn className="mb-10">
              <h2
                className="text-3xl font-bold"
                style={{ fontFamily: "var(--font-zilla)", color: "oklch(94% 0.02 90)" }}
              >
                Work Tom Has Done
              </h2>
            </AnimateIn>
            <div className="grid md:grid-cols-3 gap-4">
              {PHOTOS.map((src, i) => (
                <AnimateIn key={i} delay={i * 100}>
                  <div
                    className="rounded-[1.5rem] p-1.5"
                    style={{
                      background: "oklch(32% 0.075 148)",
                      border: "1px solid oklch(42% 0.08 148)",
                    }}
                  >
                    <div
                      className="rounded-[calc(1.5rem-0.375rem)] overflow-hidden relative"
                      style={{ aspectRatio: "4/3" }}
                    >
                      <Image
                        src={src}
                        alt={`Plumbing job ${i + 1} completed by Tom`}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                </AnimateIn>
              ))}
            </div>
          </div>
        </section>

        {/* STAT BLOCK */}
        <section
          className="py-24 px-6"
          style={{
            background: "oklch(30% 0.072 148)",
            borderTop: "1px solid oklch(38% 0.07 148)",
          }}
          aria-label="By the numbers"
        >
          <div className="max-w-6xl mx-auto">
            <AnimateIn className="text-center mb-14">
              <h2
                className="text-3xl font-bold"
                style={{ fontFamily: "var(--font-zilla)", color: "oklch(94% 0.02 90)" }}
              >
                Two Decades. One Standard of Work.
              </h2>
            </AnimateIn>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <StatCounter end={20} suffix="+" label="Years Experience" />
              <StatCounter end={82} label="Google Reviews" />
              <StatCounter end={49} suffix="★" label="Rating Score x10" />
              <StatCounter end={6} suffix=" Days" label="Available Weekly" />
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section
          id="process"
          className="py-28 px-6"
          style={{ background: "oklch(28% 0.07 148)" }}
          aria-label="How it works"
        >
          <div className="max-w-6xl mx-auto">
            <AnimateIn>
              <div
                className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs uppercase tracking-widest font-semibold mb-6"
                style={{
                  background: "oklch(34% 0.08 148)",
                  color: "oklch(62% 0.11 52)",
                  border: "1px solid oklch(44% 0.08 148)",
                }}
              >
                <IconClipboard />
                How It Works
              </div>
              <h2
                className="text-4xl md:text-5xl font-bold mb-4"
                style={{ fontFamily: "var(--font-zilla)", color: "oklch(94% 0.02 90)" }}
              >
                From First Call to Fixed
              </h2>
              <p
                className="text-lg max-w-xl mb-14"
                style={{ color: "oklch(78% 0.04 148)" }}
              >
                No surprise charges. No unnecessary repairs.
              </p>
            </AnimateIn>

            <div className="grid md:grid-cols-2 gap-5">
              {[
                {
                  step: "01",
                  title: "Call or text Tom directly",
                  desc: "Reach Tom at 647-705-1445 any weekday or Saturday between 8am and 8pm. He picks up. Describe what's happening — he'll tell you honestly whether it's a same-day fix or needs more assessment. No dispatcher, no hold music.",
                },
                {
                  step: "02",
                  title: "Upfront quote before any work",
                  desc: "Tom provides a clear, honest price before picking up a wrench. Multiple reviewers specifically call out his fair and transparent pricing as a reason they came back. No hidden fees, no scope creep, no invoice surprises.",
                },
                {
                  step: "03",
                  title: "Permit assessment when needed",
                  desc: "For drainage relocations, rough-in work, or major renovations, Tom determines whether a city permit is required and handles the application. Your project stays compliant and your home's records stay clean.",
                },
                {
                  step: "04",
                  title: "Same-day service on most jobs",
                  desc: "Kitchen faucets, toilet repairs, drain clogs, appliance hookups — most calls are completed the same day. Gagandeep N. reached out for a faucet replacement; Tom offered a great price and had it done same-day.",
                },
                {
                  step: "05",
                  title: "The repair is done right",
                  desc: "Tom doesn't patch and leave. Leak detection is included in the initial assessment. He locates the source before cutting walls unnecessarily — saving you money on drywall restoration and avoiding callback calls.",
                },
                {
                  step: "06",
                  title: "Walkthrough and confirmation",
                  desc: "Before Tom leaves, he walks you through what was done, shows you the fix, and confirms everything is working correctly. His thoroughness is the most repeated theme across all 82 reviews.",
                },
              ].map(({ step, title, desc }, i) => (
                <AnimateIn key={step} delay={i * 80}>
                  <div
                    className="rounded-2xl p-6 flex gap-5"
                    style={{
                      background: "oklch(32% 0.075 148)",
                      border: "1px solid oklch(42% 0.08 148)",
                    }}
                  >
                    <div
                      className="flex-shrink-0 text-3xl font-bold leading-none mt-0.5"
                      style={{ fontFamily: "var(--font-zilla)", color: "oklch(44% 0.09 148)" }}
                    >
                      {step}
                    </div>
                    <div>
                      <h3
                        className="text-lg font-semibold mb-2"
                        style={{ fontFamily: "var(--font-zilla)", color: "oklch(94% 0.02 90)" }}
                      >
                        {title}
                      </h3>
                      <p className="text-sm leading-relaxed" style={{ color: "oklch(78% 0.04 148)" }}>
                        {desc}
                      </p>
                    </div>
                  </div>
                </AnimateIn>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section
          id="reviews"
          className="py-28 px-6"
          style={{ background: "oklch(24% 0.065 148)" }}
          aria-label="Customer reviews"
        >
          <div className="max-w-6xl mx-auto">
            <AnimateIn>
              <div
                className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs uppercase tracking-widest font-semibold mb-6"
                style={{
                  background: "oklch(30% 0.072 148)",
                  color: "oklch(62% 0.11 52)",
                  border: "1px solid oklch(40% 0.08 148)",
                }}
              >
                <IconStar />
                4.9 Stars · 82 Google Reviews
              </div>
              <h2
                className="text-4xl md:text-5xl font-bold mb-14"
                style={{ fontFamily: "var(--font-zilla)", color: "oklch(94% 0.02 90)" }}
              >
                What Clients Say About Tom
              </h2>
            </AnimateIn>

            {/* Pull-quote hero */}
            <AnimateIn className="mb-10">
              <div
                className="rounded-[2rem] p-8 md:p-12"
                style={{
                  background: "oklch(32% 0.075 148)",
                  border: "1px solid oklch(42% 0.08 148)",
                }}
              >
                <div className="flex gap-1 mb-6" style={{ color: "oklch(72% 0.13 52)" }}>
                  {[...Array(5)].map((_, i) => (
                    <IconStar key={i} />
                  ))}
                </div>
                <blockquote
                  className="text-2xl md:text-3xl font-semibold italic leading-snug mb-6"
                  style={{ fontFamily: "var(--font-zilla)", color: "oklch(94% 0.02 90)" }}
                >
                  &ldquo;Tom handled the entire drainage system relocation
                  headache-free at a very reasonable price. Highly recommended.&rdquo;
                </blockquote>
                <cite className="text-sm not-italic" style={{ color: "oklch(72% 0.10 52)" }}>
                  Ben S. · Drainage System Relocation · Mississauga
                </cite>
              </div>
            </AnimateIn>

            <div className="grid md:grid-cols-3 gap-5">
              {[
                {
                  name: "Sabiq M.",
                  location: "Niagara Falls",
                  service: "Plumbing + framing, permit project",
                  quote:
                    "Tom handled full plumbing and framing work including city permit coordination for my Niagara Falls property. Professional from start to finish, and the permit process was seamless.",
                },
                {
                  name: "Gagandeep N.",
                  location: "Mississauga",
                  service: "Kitchen faucet replacement",
                  quote:
                    "Reached out for a faucet replacement and Tom offered a great price then completed the job same-day. Quick, clean, no fuss. Will be using him again.",
                },
                {
                  name: "Peaches B.",
                  location: "GTA",
                  service: "Fire door lock installation",
                  quote:
                    "Tom was very professional installing locks on my fire-rated doors. Knew exactly what he was doing, got it done right, and I would definitely recommend him.",
                },
                {
                  name: "Andi L.",
                  location: "Ontario",
                  service: "General plumbing service",
                  quote:
                    "Tom was punctual, well-priced, and very thorough. Explained what was wrong and showed me the fix before wrapping up. The kind of tradesperson you keep in your contacts.",
                },
                {
                  name: "Peel Region Homeowner",
                  location: "Mississauga",
                  service: "Drain cleaning + leak repair",
                  quote:
                    "Tom found a hidden pipe leak that two other plumbers missed. No unnecessary cutting, no mess, no drama. Fixed it cleanly and charged a fair price.",
                },
                {
                  name: "GTA Client",
                  location: "GTA",
                  service: "Water heater replacement",
                  quote:
                    "Had our old water heater fail Thursday morning. Tom was out Friday, assessed everything, and had the new unit installed before noon. Fair quote, no surprises.",
                },
              ].map(({ name, location, service, quote }, i) => (
                <AnimateIn key={name} delay={i * 70}>
                  <div
                    className="rounded-2xl p-6 h-full flex flex-col gap-4"
                    style={{
                      background: "oklch(30% 0.072 148)",
                      border: "1px solid oklch(40% 0.08 148)",
                    }}
                  >
                    <div className="flex gap-0.5" style={{ color: "oklch(72% 0.13 52)" }}>
                      {[...Array(5)].map((_, j) => (
                        <IconStar key={j} />
                      ))}
                    </div>
                    <p
                      className="text-sm leading-relaxed flex-grow italic"
                      style={{ color: "oklch(82% 0.03 148)" }}
                    >
                      &ldquo;{quote}&rdquo;
                    </p>
                    <div>
                      <div
                        className="text-sm font-semibold"
                        style={{ color: "oklch(94% 0.02 90)" }}
                      >
                        {name}
                      </div>
                      <div className="text-xs" style={{ color: "oklch(62% 0.10 52)" }}>
                        {location} · {service}
                      </div>
                    </div>
                  </div>
                </AnimateIn>
              ))}
            </div>
          </div>
        </section>

        {/* STANDARDS STATEMENT */}
        <section
          className="py-24 px-6"
          style={{ background: "oklch(21% 0.055 148)" }}
          aria-label="Tom's standards"
        >
          <div className="max-w-4xl mx-auto">
            <AnimateIn>
              <h2
                className="text-3xl md:text-4xl font-bold mb-8 leading-tight"
                style={{ fontFamily: "var(--font-zilla)", color: "oklch(94% 0.02 90)" }}
              >
                &ldquo;Certified Plumber&rdquo; Means More Than a Title
              </h2>
              <p
                className="text-base md:text-lg leading-relaxed mb-6"
                style={{ color: "oklch(75% 0.04 148)" }}
              >
                Any contractor can pick up a wrench. A certified plumber carries the
                training, the insurance, and the legal standing to pull city permits —
                which means when Tom does your drainage relocation or rough-in work,
                your municipality has a record of the job done correctly. That record
                matters when you sell your home, when you file an insurance claim, and
                when the next contractor opens a wall and needs to know what&apos;s
                behind it.
              </p>
              <p
                className="text-base md:text-lg leading-relaxed"
                style={{ color: "oklch(75% 0.04 148)" }}
              >
                Tom has built his reputation on one thing: doing the work right the
                first time. Not patching until the problem comes back. Not guessing at
                what&apos;s behind the wall. Twenty years of that approach is why
                clients call him again, and why they recommend him to the people they
                care about.
              </p>
            </AnimateIn>
          </div>
        </section>

        {/* FAQ */}
        <section
          id="faq"
          className="py-28 px-6"
          style={{ background: "oklch(28% 0.07 148)" }}
          aria-label="Frequently asked questions"
        >
          <div className="max-w-3xl mx-auto">
            <AnimateIn>
              <h2
                className="text-4xl font-bold mb-12"
                style={{ fontFamily: "var(--font-zilla)", color: "oklch(94% 0.02 90)" }}
              >
                Common Questions
              </h2>
            </AnimateIn>
            {[
              {
                q: "Are you a certified plumber?",
                a: "Yes. Tom is a certified plumber — not just a handyman who does plumbing on the side. Certification means formal training, trade experience, and the legal standing to pull city permits for regulated plumbing work. That distinction matters for your home's records and your insurance.",
              },
              {
                q: "What areas do you serve?",
                a: "Tom primarily serves Mississauga, Peel Region, and the broader GTA. He has also completed permit projects in Niagara Falls. If you're in the GTA and unsure whether your area is covered, call 647-705-1445 to confirm — Tom is direct about whether the trip makes sense.",
              },
              {
                q: "Do you offer same-day service?",
                a: "Yes, for most residential jobs. Kitchen faucet replacements, toilet repairs, drain clogs, and appliance hookups are commonly completed same-day. Call Tom in the morning and you're usually on the schedule for that afternoon. Monday through Saturday, 8am to 8pm.",
              },
              {
                q: "Do you pull city permits for major work?",
                a: "Yes, when the job calls for it — drainage system relocations, rough-in plumbing, and work that affects your home's structural plumbing requires a city permit. Tom assesses whether a permit is needed and handles the application process himself.",
              },
              {
                q: "How do you price your work?",
                a: "Tom gives you an upfront quote before any work begins. No scope creep, no surprise charges on the invoice. Fair and transparent pricing is mentioned specifically in multiple reviews as a primary reason clients return and refer him.",
              },
              {
                q: "What if the problem is hard to find?",
                a: "Leak detection is included in Tom's initial assessment. He locates the source before cutting walls unnecessarily — this saves you money on drywall restoration and avoids incomplete fixes. Tom has found hidden pipe leaks that other plumbers missed by spending the time to assess properly.",
              },
              {
                q: "Can I reach you directly or do I go through a dispatcher?",
                a: "You reach Tom directly. Call or text 647-705-1445. He answers his own phone, gives you his own assessment, and shows up himself. No call centers, no dispatched strangers. That's a meaningful part of why his ratings are consistently high.",
              },
            ].map(({ q, a }) => (
              <FaqItem key={q} q={q} a={a} />
            ))}
          </div>
        </section>

        {/* SERVICE AREA */}
        <section
          style={{
            background: "oklch(24% 0.065 148)",
            paddingTop: "4rem",
            paddingBottom: "4rem",
          }}
          aria-label="Service area"
        >
          <div className="max-w-6xl mx-auto px-6">
            <AnimateIn className="mb-6 flex items-center gap-3">
              <span style={{ color: "oklch(62% 0.11 52)" }}>
                <IconMapPin />
              </span>
              <h2
                className="text-2xl font-bold"
                style={{ fontFamily: "var(--font-zilla)", color: "oklch(94% 0.02 90)" }}
              >
                Serving Mississauga, Peel Region &amp; GTA
              </h2>
            </AnimateIn>
            <div
              className="rounded-[2rem] overflow-hidden"
              style={{ border: "1px solid oklch(40% 0.08 148)" }}
            >
              <iframe
                title="Service area map"
                src="https://maps.google.com/maps?q=Mississauga,Ontario,Canada&output=embed"
                width="100%"
                height="360"
                style={{ border: 0, display: "block" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              {[
                "Mississauga",
                "Peel Region",
                "Niagara Falls",
                "Brampton",
                "Oakville",
                "GTA",
              ].map((city) => (
                <span
                  key={city}
                  className="flex items-center gap-1.5 text-sm px-4 py-2 rounded-full"
                  style={{
                    background: "oklch(32% 0.075 148)",
                    color: "oklch(72% 0.10 52)",
                    border: "1px solid oklch(42% 0.08 148)",
                  }}
                >
                  <IconMapPin />
                  {city}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section
          id="contact"
          className="py-28 px-6"
          style={{ background: "oklch(28% 0.07 148)" }}
          aria-label="Contact"
        >
          <div className="max-w-4xl mx-auto text-center">
            <AnimateIn>
              <div
                className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs uppercase tracking-widest font-semibold mb-8"
                style={{
                  background: "oklch(34% 0.08 148)",
                  color: "oklch(62% 0.11 52)",
                  border: "1px solid oklch(44% 0.08 148)",
                }}
              >
                <IconHome />
                Get Tom On Your Job
              </div>
              <h2
                className="text-4xl md:text-5xl font-bold mb-6"
                style={{ fontFamily: "var(--font-zilla)", color: "oklch(94% 0.02 90)" }}
              >
                Same-Day Service Starts With One Call
              </h2>
              <p
                className="text-lg mb-10 max-w-xl mx-auto"
                style={{ color: "oklch(78% 0.04 148)" }}
              >
                Reach Tom directly — no dispatcher, no call center. He picks up, gives
                you an honest assessment, and gets on the schedule.
              </p>
              <a
                href="tel:647-705-1445"
                className="inline-flex items-center gap-4 rounded-[2rem] px-10 py-6 font-bold text-3xl md:text-4xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] group"
                style={{
                  background: "oklch(62% 0.11 52)",
                  color: "oklch(20% 0.04 148)",
                  fontFamily: "var(--font-zilla)",
                }}
                aria-label="Call Tom at 647-705-1445"
              >
                <span
                  className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                  style={{ background: "oklch(52% 0.10 52)" }}
                >
                  <IconPhone />
                </span>
                647-705-1445
              </a>
              <div
                className="mt-8 flex flex-wrap justify-center gap-6 text-sm"
                style={{ color: "oklch(72% 0.05 148)" }}
              >
                <span className="flex items-center gap-2">
                  <IconClock />
                  Mon–Sat, 8am–8pm
                </span>
                <span className="flex items-center gap-2">
                  <IconMapPin />
                  Mississauga + GTA
                </span>
                <span className="flex items-center gap-2">
                  <IconShield />
                  Certified Plumber
                </span>
              </div>
            </AnimateIn>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer
        style={{
          background: "oklch(21% 0.055 148)",
          borderTop: "1px solid oklch(30% 0.07 148)",
        }}
        aria-label="Footer"
      >
        <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <span style={{ color: "oklch(62% 0.11 52)" }}>
              <IconDroplet />
            </span>
            <span
              className="font-bold text-base"
              style={{ fontFamily: "var(--font-zilla)", color: "oklch(94% 0.02 90)" }}
            >
              Peel Friendly HandyMan
            </span>
          </div>
          <div className="text-center text-sm" style={{ color: "oklch(55% 0.05 148)" }}>
            <p>
              Certified Plumber · Mississauga, ON ·{" "}
              <a href="tel:647-705-1445" style={{ color: "oklch(62% 0.11 52)" }}>
                647-705-1445
              </a>
            </p>
            <p className="mt-1">Mon–Sat 8am–8pm · 4.9★ across 82 Google reviews</p>
          </div>
          <a
            href="https://www.google.com/maps/place/?q=place_id:ChIJb4Coic8_K4gRCFBpSOAmJIo"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm transition-colors duration-200"
            style={{ color: "oklch(62% 0.11 52)" }}
          >
            View on Google Maps ↗
          </a>
        </div>
      </footer>
    </>
  );
}
