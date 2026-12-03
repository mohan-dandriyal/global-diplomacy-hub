"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CalendarDays, FileCheck, Globe, LockKeyhole, Plane, ShieldCheck, type LucideIcon } from "lucide-react";

import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";
import { WhatWeDoData } from "@/types/template.type";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const iconMap: Record<string, LucideIcon> = {
  shield: ShieldCheck,
  lock: LockKeyhole,
  globe: Globe,
  plane: Plane,
  "file-check": FileCheck,
  calendar: CalendarDays,
};

export default function WhyChooseUsSection() {
  const section = useRef<HTMLElement>(null);
  const planeFrame = useRef<HTMLDivElement>(null);
  const plane = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: { trigger: section.current, start: "top 85%", once: true },
      })
        .from("[data-why-intro]", { opacity: 0, y: 20, duration: 0.6 })
        .from("[data-why-feature]", { opacity: 0, y: 18, stagger: 0.13, duration: 0.6 }, 0.2);

      gsap.from(plane.current, {
        opacity: 0.45,
        xPercent: -24,
        yPercent: 22,
        rotation: -9,
        ease: "none",
        scrollTrigger: {
          trigger: planeFrame.current,
          start: "top bottom",
          end: "center 55%",
          scrub: 0.45,
        },
      });
    }, section);

    return () => media.revert();
  }, { scope: section });

  return (
    <section
      ref={section}
      id="why-choose-us"
      aria-labelledby="why-choose-us-title"
      className="section-spacing scroll-mt-24 overflow-hidden bg-linear-to-b from-[#f7faff] to-[#d5e7fa] text-primary"
    >
      <Container className="grid gap-4 md:grid-cols-[minmax(0,1.06fr)_minmax(0,1fr)] md:gap-0">
        <div className="md:pr-8 lg:pr-14">
          <div data-why-intro>
            <SectionHeader
              id="why-choose-us-title"
              subtitle={WhatWeDoData.subtitle}
              title={WhatWeDoData.title}
              description={WhatWeDoData.description}
              titleClassName="max-w-lg font-sans leading-tight font-bold tracking-tight"
              descriptionClassName="mt-4 max-w-md leading-relaxed text-slate-700"
            />
          </div>
          <div ref={planeFrame} className="relative mx-auto md:mt-20 mt-4 h-36 max-w-lg sm:h-44 lg:h-52">
            <div ref={plane} className="absolute inset-0">
              <Image
                src={WhatWeDoData.image}
                alt={WhatWeDoData.imageAlt}
                fill
                sizes="(min-width: 1024px) 510px, (min-width: 768px) 45vw, 90vw"
                className="object-contain drop-shadow-[0_15px_9px_rgba(20,55,100,0.22)]"
              />
            </div>
          </div>
        </div>

        <ul className="grid auto-rows-fr border-t border-primary/10 md:border-t-0 md:border-l">
          {WhatWeDoData.items.map((item) => {
            const Icon = iconMap[item.icon] ?? ShieldCheck;

            return (
              <li key={item.id} className="flex items-center border-b border-primary/10 py-4 last:border-b-0 md:px-8 lg:px-12">
                <div data-why-feature className="group flex items-start gap-4 sm:gap-5">
                  <span className="grid size-11 shrink-0 motion-safe:transition-transform motion-safe:group-hover:-translate-y-1 place-items-center rounded-xl border border-primary/15 bg-white/65 text-[#b22b3f] sm:size-13">
                    <Icon size={25} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-sans text-base font-bold sm:text-lg">{item.title}</h3>
                    <p className="mt-1 max-w-sm text-sm leading-relaxed text-slate-700">{item.description}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
