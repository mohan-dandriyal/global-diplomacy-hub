"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function SectionScrollAnimations() {
  useGSAP(() => {
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const targets = document.querySelectorAll<HTMLElement>(
        "#home [data-scroll-reveal], footer [data-scroll-reveal]",
      );

      targets.forEach((target) => {
        const accent = target.dataset.scrollReveal === "accent";

        gsap.from(target, {
          opacity: 0.35,
          y: accent ? 28 : 18,
          scale: accent ? 0.98 : 1,
          duration: accent ? 0.7 : 0.55,
          ease: "power2.out",
          immediateRender: false,
          clearProps: "opacity,transform",
          scrollTrigger: {
            trigger: target,
            start: "top 90%",
            once: true,
          },
        });
      });
    });

    return () => media.revert();
  });

  return null;
}
