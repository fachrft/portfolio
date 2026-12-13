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
    text: "Served as a technical mentor for the IT Club at SMKN 26 Jakarta, focusing on empowering junior students with foundational and modern web development skills.",
    skills: ["Front-End Development", "CSS", "HTML", "JavaScript"],
  },
];

export default function Experience() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from(".ex-title", {
          yPercent: 100,
          duration: 1.1,
          ease: "power4.out",
          scrollTrigger: { trigger: root.current, start: "top 75%" },
        });
        gsap.fromTo(
          ".ex-rail-fill",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: ".ex-list", start: "top 70%", end: "bottom 60%", scrub: true },
          }
        );
        gsap.utils.toArray<HTMLElement>(".ex-item").forEach((el) => {
          const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 85%" } });
          tl.from(el, {
            y: 70,
            x: -50,
            rotation: -4,
            transformOrigin: "0% 0%",
            opacity: 0,
            duration: 1.2,
            ease: "back.out(1.4)",
          })
            .from(el.querySelector(".ex-badge"), { scale: 0, rotation: -180, duration: 0.8, ease: "back.out(2)" }, 0.2)
            .from(el.querySelector(".ex-node"), { scale: 0, duration: 0.5, ease: "back.out(3)" }, 0.3)
            .from(el.querySelectorAll(".ex-chip"), { y: 16, opacity: 0, stagger: 0.05, duration: 0.5 }, 0.5);
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" ref={root} className="bg-background pt-16 pb-24 sm:pb-32">
      <WebLine />
      <div className="mx-auto mt-10 max-w-[1400px] px-5 sm:px-10">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6 sm:mb-20">
          <h2 data-skew className="overflow-hidden font-display text-[clamp(48px,8vw,130px)] leading-[0.95] font-bold tracking-[-0.06em]">
            <span className="ex-title block">
              <span data-scramble className="comic">Experience</span>
              <span className="text-red">.</span>
            </span>
          </h2>
          <p className="max-w-sm text-silver">Where I&apos;ve worked, built and taught, from the classroom to enterprise security.</p>
        </div>

        <div className="ex-list relative pl-8 sm:pl-14">
          <div className="absolute top-3 bottom-3 left-[7px] w-0.5 bg-line sm:left-[15px]" aria-hidden="true">
            <div className="ex-rail-fill absolute inset-0 origin-top bg-red" />
          </div>
          <div className="flex flex-col gap-5">
            {jobs.map((j) => (
              <article
                key={j.role}
                className="ex-item group relative rounded-[24px] border border-line bg-[#111] p-6 transition-colors duration-300 hover:border-red/60 sm:p-8"
              >
                <span
                  aria-hidden="true"
                  className={`ex-node absolute top-9 -left-[31px] h-4 w-4 rounded-full border-2 border-background sm:-left-[47px] ${
                    j.current ? "bg-red shadow-[0_0_0_6px_rgba(215,25,32,0.25)]" : "bg-silver"
                  }`}
                />
                <div className="flex flex-col gap-4 sm:flex-row sm:gap-5">
                  <div
                    aria-hidden="true"
                    className="ex-badge flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-red font-display text-lg font-bold text-white sm:h-16 sm:w-16"
                  >
                    {j.badge}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <h3 className="font-display text-[clamp(22px,2.4vw,34px)] leading-tight font-bold tracking-[-0.03em]">
                        {j.role}
                      </h3>
                      {j.current && (
                        <span className="rounded-full bg-red/15 px-3 py-1 text-xs font-medium text-red">Present</span>
                      )}
                    </div>
                    <p className="mt-1 text-foreground">
                      {j.company} <span className="text-muted">· {j.type}</span>
                    </p>
                    <p className="mt-1 text-sm text-silver">
                      {j.dates} <span className="text-muted">· {j.duration}</span>
                    </p>
                    <p className="text-sm text-muted">
                      {j.place} · {j.mode}
                    </p>
                    <p className="mt-4 max-w-3xl leading-relaxed text-silver">{j.text}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {j.skills.map((s) => (
                        <span
                          key={s}
                          className="ex-chip rounded-full border border-line px-3 py-1.5 text-xs text-foreground sm:text-sm"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
