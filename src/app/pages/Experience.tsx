"use client";

import { useEffect, useRef } from "react";
import { gsap, MOTION_OK } from "../lib/gsap";
import WebLine from "../components/WebLine";

type Job = {
  role: string;
  company: string;
  type: string;
  dates: string;
  duration: string;
  place: string;
  mode: string;
  badge: string;
  year: string;
  current?: boolean;
  text: string;
  skills: string[];
};

const jobs: Job[] = [
  {
    role: "Technical Trainee",
    company: "PT. Virtus Technology Indonesia",
    type: "Internship",
    dates: "Jul 2026 – Present",
    duration: "6 mos",
    place: "Jakarta Raya, Indonesia",
    mode: "On-site",
    badge: "V",
    year: "2026",
    current: true,
    text: "Deploying and supporting Trend Micro security for enterprise clients: endpoint protection, server security and email gateways, from rollout to assessment reports.",
    skills: ["Apex One", "Deep Security", "Vision One", "Deep Discovery Email Inspector", "Cloud Email Gateway Protection"],
  },
  {
    role: "Fullstack Developer",
    company: "Sistegra Emran Sentosa, PT",
    type: "Internship",
    dates: "May 2025 – Feb 2026",
    duration: "10 mos",
    place: "Cibinong, Jawa Barat, Indonesia",
    mode: "Hybrid",
    badge: "SE",
    year: "2025",
    text: "Versatile Fullstack Developer with a strong focus on building end-to-end solutions across web and mobile platforms, integrating advanced AI capabilities and workflow automation.",
    skills: ["Next.js", "Laravel", "React", "Flutter", "n8n"],
  },
  {
    role: "Mentor of IT Club (Web Development)",
    company: "SMK Negeri 26 Pembangunan Jakarta",
    type: "Mentor",
    dates: "Aug 2023 – Aug 2025",
    duration: "2 yrs 1 mo",
    place: "Jakarta, Indonesia",
    mode: "On-site",
    badge: "26",
    year: "2023",
    text: "Served as a technical mentor for the IT Club at SMKN 26 Jakarta, focusing on empowering junior students with foundational and modern web development skills.",
    skills: ["Front-End Development", "CSS", "HTML", "JavaScript"],
  },
];

export default function Experience() {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const cards = gsap.utils.toArray<HTMLElement>(".ex-card");
        const years = gsap.utils.toArray<HTMLElement>(".ex-year");
        const counts = gsap.utils.toArray<HTMLElement>(".ex-count");
        const n = cards.length;

        gsap.set(cards.slice(1), { xPercent: 80, scale: 1.25, rotation: 8, opacity: 0 });
        gsap.set(years.slice(1), { yPercent: 100, opacity: 0 });
        gsap.set(counts.slice(1), { yPercent: 100 });

        const tl = gsap.timeline({
          defaults: { ease: "power2.inOut" },
          scrollTrigger: {
            trigger: stage.current,
            start: "top top",
            end: () => "+=" + window.innerHeight * (n * 1.1),
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        // first card zooms in
        tl.fromTo(
          cards[0],
          { scale: 0.55, rotation: -5, opacity: 0 },
          { scale: 1, rotation: 0, opacity: 1, duration: 0.7, ease: "power3.out" }
        ).fromTo(years[0], { scale: 1.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.7 }, 0);

        for (let i = 0; i < n - 1; i++) {
          tl.to({}, { duration: 0.35 }) // hold to read
            .to(cards[i], { xPercent: -80, scale: 0.7, rotation: -8, opacity: 0, duration: 1 })
            .to(cards[i + 1], { xPercent: 0, scale: 1, rotation: 0, opacity: 1, duration: 1 }, "<")
            .to(years[i], { yPercent: -100, opacity: 0, duration: 1 }, "<")
            .to(years[i + 1], { yPercent: 0, opacity: 1, duration: 1 }, "<")
            .to(counts[i], { yPercent: -100, duration: 0.6 }, "<0.2")
            .to(counts[i + 1], { yPercent: 0, duration: 0.6 }, "<")
            .to(".ex-prog", { scaleX: (i + 1) / (n - 1), duration: 1 }, "<-0.2");
        }
        tl.to({}, { duration: 0.4 });
      });
    }, stage);
    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" className="bg-background pt-16">
      <WebLine />
      <div
        ref={stage}
        className="relative overflow-hidden px-5 pt-10 pb-20 sm:px-10 motion-safe:flex motion-safe:h-svh motion-safe:flex-col motion-safe:pt-24 motion-safe:pb-8"
      >
        {/* giant year in the background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden items-center justify-center overflow-hidden motion-safe:flex"
        >
          {jobs.map((j) => (
            <span
              key={j.year + j.role}
              className="ex-year absolute font-display text-[clamp(160px,30vw,460px)] leading-none font-bold tracking-[-0.08em] text-transparent [-webkit-text-stroke:1.5px_rgba(215,25,32,0.35)]"
            >
              {j.year}
            </span>
          ))}
        </div>

        <div className="relative mx-auto flex w-full max-w-[1400px] flex-wrap items-end justify-between gap-6">
          <h2 data-skew className="font-display text-[clamp(44px,7vw,110px)] leading-[0.95] font-bold tracking-[-0.06em]">
            <span data-scramble className="comic">Experience</span>
            <span className="text-red">.</span>
          </h2>
          <div className="hidden items-center gap-3 font-display text-xl font-bold motion-safe:flex" aria-hidden="true">
            <span className="relative inline-block h-[1.2em] w-[2ch] overflow-hidden text-red">
              {jobs.map((j, i) => (
                <span key={j.role} className="ex-count absolute inset-0">
                  0{i + 1}
                </span>
              ))}
            </span>
            <span className="text-muted">/ 0{jobs.length}</span>
          </div>
        </div>

        <div className="relative mx-auto mt-10 flex w-full max-w-[1400px] flex-col gap-5 motion-safe:mt-0 motion-safe:grid motion-safe:flex-1 motion-safe:place-items-center">
          {jobs.map((j) => (
            <article
              key={j.role}
              className="ex-card w-full max-w-[920px] rounded-[28px] border border-line bg-[#111]/95 p-6 backdrop-blur-sm sm:p-10 motion-safe:col-start-1 motion-safe:row-start-1"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:gap-6">
                <div
                  aria-hidden="true"
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-red font-display text-lg font-bold text-white sm:h-20 sm:w-20 sm:text-2xl"
                >
                  {j.badge}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <h3 className="font-display text-[clamp(24px,3vw,44px)] leading-tight font-bold tracking-[-0.03em]">
                      {j.role}
                    </h3>
                    {j.current && (
                      <span className="rounded-full bg-red/15 px-3 py-1 text-xs font-medium text-red">Present</span>
                    )}
                  </div>
                  <p className="mt-1 text-foreground sm:text-lg">
                    {j.company} <span className="text-muted">· {j.type}</span>
                  </p>
                  <p className="mt-1 text-sm text-silver">
                    {j.dates} <span className="text-muted">· {j.duration}</span>
                  </p>
                  <p className="text-sm text-muted">
                    {j.place} · {j.mode}
                  </p>
                  <p className="mt-5 leading-relaxed text-silver sm:text-lg">{j.text}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {j.skills.map((s) => (
                      <span key={s} className="rounded-full border border-line px-3 py-1.5 text-xs text-foreground sm:text-sm">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="relative mx-auto mt-6 hidden w-full max-w-[1400px] items-center gap-4 text-sm text-muted motion-safe:flex" aria-hidden="true">
          <span>{jobs[0].year}</span>
          <span className="relative h-px flex-1 bg-line">
            <span className="ex-prog absolute inset-0 origin-left scale-x-0 bg-red" />
          </span>
          <span>{jobs[jobs.length - 1].year}</span>
        </div>
      </div>
    </section>
  );
}
