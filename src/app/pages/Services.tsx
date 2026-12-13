"use client";

import { useEffect, useRef } from "react";
import { gsap, MOTION_OK } from "../lib/gsap";
import WebLine from "../components/WebLine";

const services = [
  {
    title: "Web Development",
    description:
      "Building modern, responsive, and high-performance websites and web applications using cutting-edge technologies like React, Next.js, and Laravel.",
    features: ["Responsive Design", "SEO Optimized", "Fast Performance", "Modern UI/UX"],
    icon: ["M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418"],
  },
  {
    title: "Mobile Apps",
    description:
      "Creating beautiful cross-platform mobile applications with Flutter that work seamlessly on both iOS and Android devices.",
    features: ["Cross-Platform", "Native Performance", "Beautiful UI", "Offline Support"],
    icon: ["M10.5 1.5H8.25A2.25 2.25 0 0 0 6 3.75v16.5a2.25 2.25 0 0 0 2.25 2.25h7.5A2.25 2.25 0 0 0 18 20.25V3.75a2.25 2.25 0 0 0-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3"],
  },
  {
    title: "Automation",
    description:
      "Streamlining workflows and processes with automation tools like n8n, custom scripts, and API integrations to boost productivity.",
    features: ["Workflow Automation", "API Integration", "Custom Scripts", "Time Saving"],
    icon: ["M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z", "M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"],
  },
  {
    title: "Security Implementation",
    description:
      "Deploying and tuning enterprise security: endpoint protection, email gateways that stop phishing, and Active Directory integration, backed by clear assessment reports.",
    features: ["Endpoint Protection", "Email Security", "Active Directory", "Security Assessment"],
    icon: [
      "M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z",
    ],
  },
];

export default function Services() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from(".sv-head > *", {
          y: 80,
          x: -60,
          rotation: -6,
          transformOrigin: "0% 0%",
          opacity: 0,
          stagger: 0.12,
          duration: 1.3,
          ease: "back.out(1.4)",
          scrollTrigger: { trigger: ".sv-head", start: "top 80%" },
        });
        const cards = gsap.utils.toArray<HTMLElement>(".sv-card");
        cards.forEach((card, i) => {
          const next = cards[i + 1];
          if (!next) return;
          gsap.to(card.querySelector(".sv-inner"), {
            scale: 0.9,
            opacity: 0.12,
            ease: "none",
            scrollTrigger: { trigger: next, start: "top bottom", end: "top 30%", scrub: true },
          });
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="services" ref={root} className="relative bg-background pt-16 pb-28 sm:pb-40">
      <WebLine />
      <div className="mx-auto mt-12 max-w-[1400px] px-5 sm:mt-20 sm:px-10">
        <div className="sv-head mb-16 flex flex-wrap items-end justify-between gap-6 sm:mb-24">
          <h2 data-skew className="font-display text-[clamp(48px,8vw,130px)] leading-[0.9] font-bold tracking-[-0.06em]">
            <span data-scramble className="comic">What I</span> <span data-scramble className="text-red">offer</span>
          </h2>
          <p className="max-w-md text-silver">
            I offer a range of services to help bring your ideas to life with modern technologies and best
            practices, and to keep them secure once they run.
          </p>
        </div>

        <div className="flex flex-col gap-6">
          {services.map((s, i) => (
            <article
              key={s.title}
              className="sv-card sticky"
              style={{ top: `calc(96px + ${i * 22}px)` }}
            >
              <div className="sv-inner origin-top rounded-[28px] border border-line bg-[#121212] p-6 sm:p-12">
                <div className="flex flex-wrap items-start justify-between gap-6">
                  <div className="flex items-center gap-5">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-red text-white sm:h-16 sm:w-16">
                      <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.5} stroke="currentColor" className="h-7 w-7" aria-hidden="true">
                        {s.icon.map((d) => (
                          <path key={d.slice(0, 12)} strokeLinecap="round" strokeLinejoin="round" d={d} />
                        ))}
                      </svg>
                    </span>
                    <h3 className="font-display text-[clamp(28px,4vw,56px)] leading-none font-bold tracking-[-0.04em]">
                      {s.title}
                    </h3>
                  </div>
                  <span className="font-display text-lg text-muted">0{i + 1}</span>
                </div>
                <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-16">
                  <p className="text-lg leading-relaxed text-silver">{s.description}</p>
                  <div className="flex flex-wrap content-start gap-2">
                    {s.features.map((f) => (
                      <span key={f} className="rounded-full border border-line px-4 py-2 text-sm text-foreground">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
