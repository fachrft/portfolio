"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap, MOTION_OK } from "../lib/gsap";

type Project = {
  title: string;
  category: string;
  year?: string;
  description: string;
  image: string;
  tech: string[];
  link?: string;
};

const projects: Project[] = [
  {
    title: "FoodIQ",
    category: "Web Application",
    year: "2024",
    description:
      "Your personal health assistant tailored for smart eating. Track food calories, discover healthy recipes with detailed nutritional breakdowns, and follow step-by-step cooking instructions, with food analysis, calorie calculation and BMI assessments.",
    image: "/projects-dummy/foodiq.svg",
    tech: ["Express JS", "Node JS", "Javascript", "Fatsecret API", "React JS", "Tailwind CSS"],
    link: "https://food-iq.vercel.app",
  },
  {
    title: "Teachback AI",
    category: "Web Application",
    year: "2024",
    description:
      "An interactive learning platform where students learn by explaining concepts back to an AI Coach. Teachers grade and monitor, students complete chat-based assessments, built on the Feynman Technique.",
    image: "/projects-dummy/teachback.svg",
    tech: ["TypeScript", "Supabase", "Next JS", "Tailwind CSS", "PostgreSQL"],
    link: "https://teachback-chi.vercel.app",
  },
  {
    title: "Email Gateway Tech Refresh",
    category: "Security Case Study",
    description:
      "Tech refresh of a banking client's email gateway: four Deep Discovery Email Inspector units alongside Vision One Cloud Email Gateway Protection, with performance and detection reporting.",
    image: "/projects-dummy/email-gateway.svg",
    tech: ["Deep Discovery Email Inspector", "Cloud Email Gateway Protection", "Reporting"],
  },
  {
    title: "Vision One Endpoint Assessment",
    category: "Security Case Study",
    description:
      "Quick assessment of a client environment: endpoint inventory, sensor coverage, reconnaissance alerts and policy deployment from the server.",
    image: "/projects-dummy/endpoint.svg",
    tech: ["Trend Micro Vision One", "Endpoint Security", "Assessment"],
  },
];

const PANELS = projects.length + 1;

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth={2} stroke="currentColor" className="h-4 w-4" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" />
    </svg>
  );
}

export default function Projects() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const track = root.current!.querySelector<HTMLElement>(".work-track")!;
        gsap.set(track, { transformOrigin: "0% 50%" });
        gsap.set(".work-overview", { y: 30 });
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => "+=" + (window.innerWidth * (PANELS - 1) + window.innerHeight * 1.8),
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
        tl.to(track, { x: () => -window.innerWidth * (PANELS - 1), ease: "none", duration: PANELS - 1 })
          .to(track, {
            x: () => window.innerWidth * 0.06,
            scale: 0.88 / PANELS,
            ease: "power3.inOut",
            duration: 1.3,
          })
          .to(".work-overview", { opacity: 1, y: 0, duration: 0.4 }, "-=0.2");
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <>
      <section
        id="projects"
        ref={root}
        className="relative overflow-hidden bg-background motion-safe:h-svh"
      >
        <div className="work-track" style={{ "--panels": PANELS } as React.CSSProperties}>
          <div className="flex min-h-svh flex-col justify-center border-b border-line px-5 py-28 sm:px-10 motion-safe:h-full motion-safe:w-screen motion-safe:shrink-0 motion-safe:border motion-safe:py-0">
            <p className="mb-6 flex items-center gap-3 text-sm text-silver">
              <span className="h-px w-10 bg-red" />
              Selected work
            </p>
            <h2 className="font-display text-[clamp(60px,11vw,190px)] leading-[0.86] font-bold tracking-[-0.06em]">
              <span data-scramble className="comic">Featured</span>
              <br />
              <span data-scramble className="text-red">projects</span>
            </h2>
            <p className="mt-8 max-w-md text-silver">
              Apps I&apos;ve built and security work I&apos;ve delivered. Keep scrolling: they slide past, then
              the camera pulls back to show them all.
            </p>
          </div>

          {projects.map((p, i) => (
            <article
              key={p.title}
              className="grid min-h-svh content-center items-center gap-8 border-b border-line bg-background px-5 py-24 sm:px-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-16 motion-safe:h-full motion-safe:w-screen motion-safe:shrink-0 motion-safe:border motion-safe:py-20"
            >
              <a
                href={p.link ?? "#projects"}
                target={p.link ? "_blank" : undefined}
                rel={p.link ? "noopener noreferrer" : undefined}
                data-cursor={p.link ? "View" : "Private"}
                aria-label={p.link ? `Open ${p.title}` : `${p.title}, client work`}
                className="group relative block aspect-[16/10] w-full overflow-hidden rounded-[22px] border border-line bg-[#111]"
              >
                <Image
                  src={p.image}
                  alt={`${p.title} preview`}
                  fill
                  unoptimized
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <span className="absolute top-4 left-4 rounded-full bg-background/80 px-3 py-1 text-xs text-silver backdrop-blur">
                  Preview placeholder
                </span>
              </a>
              <div>
                <div className="mb-4 flex flex-wrap items-center gap-3 text-sm">
                  <span className="font-display font-bold text-red">0{i + 1}</span>
                  <span className="h-px w-8 bg-line" />
                  <span className="text-silver">{p.category}</span>
                  {p.year && <span className="text-muted">{p.year}</span>}
                </div>
                <h3 className="font-display text-[clamp(34px,4.6vw,72px)] leading-[0.95] font-bold tracking-[-0.045em]">
                  {p.title}
                </h3>
                <p className="mt-5 line-clamp-5 max-w-xl leading-relaxed text-silver sm:line-clamp-none">{p.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span key={t} className="rounded-full border border-line px-3 py-1.5 text-xs text-foreground sm:text-sm">
                      {t}
                    </span>
                  ))}
                </div>
                {p.link ? (
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-magnetic
                    className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-full bg-red px-6 text-sm font-medium text-white transition-colors hover:bg-[#b5141a]"
                  >
                    View project <Arrow />
                  </a>
                ) : (
                  <p className="mt-8 text-sm text-muted">Client work, details kept private.</p>
                )}
              </div>
            </article>
          ))}
        </div>

        <p className="work-overview pointer-events-none absolute inset-x-0 bottom-[12vh] hidden text-center font-display text-[clamp(28px,4vw,56px)] leading-tight font-bold tracking-[-0.03em] opacity-0 motion-safe:block">
          All of it, at a glance.
          <span className="mt-2 block font-sans text-base font-normal tracking-normal text-muted">
            Keep scrolling for experience
          </span>
        </p>
      </section>

      <div className="bg-background px-5 py-20 text-center sm:px-10">
        <p className="mb-6 text-silver">Want to see more of my work?</p>
        <a
          href="https://github.com/fachrft"
          target="_blank"
          rel="noopener noreferrer"
          data-magnetic
          className="inline-flex min-h-12 items-center gap-3 rounded-full border border-line px-7 text-foreground transition-colors hover:border-red hover:text-red"
        >
          View GitHub profile <Arrow />
        </a>
      </div>
    </>
  );
}
