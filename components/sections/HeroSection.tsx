
"use client";

import { useRef } from "react";
import Image from "next/image";
import { ChevronRight, Send } from "lucide-react";

import {
    motion,
    useReducedMotion,
    type Variants,
} from "framer-motion";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Container from "@/components/common/Container";
import { HeroData } from "@/types/template.type";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const EASE = [0.22, 1, 0.36, 1] as const;

const containerVariants: Variants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.18,
            delayChildren: 0.2,
        },
    },
};

const itemVariants: Variants = {
    hidden: {
        opacity: 0,
        y: 35,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.9,
            ease: EASE,
        },
    },
};

export default function HeroSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const imageRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    const reduceMotion = useReducedMotion();

    const {
        heroImage,
        heroImageAlt,
        airplaneImage,
        passportImage,
        tagline,
        title,
        highlightTitle,
        buttons,
    } = HeroData;

    useGSAP(
        () => {
            if (reduceMotion) return;

            const timeline = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top top",
                    end: "bottom top",
                    scrub: 1.5,
                    invalidateOnRefresh: true,
                },
            });

            // Background image parallax
            timeline.fromTo(
                imageRef.current,
                {
                    yPercent: 0,
                    scale: 1,
                },
                {
                    yPercent: 18,
                    scale: 1.12,
                    ease: "none",
                },
                0
            );

            // Content scroll animation
            timeline.to(
                contentRef.current,
                {
                    y: -100,
                    opacity: 0,
                    ease: "none",
                },
                0
            );
        },
        {
            scope: sectionRef,
            dependencies: [reduceMotion],
            revertOnUpdate: true,
        }
    );

    return (
        <section
            ref={sectionRef}
            aria-labelledby="hero-title"
            className="relative isolate w-full min-h-[360px] overflow-hidden bg-[#f4f5fe] text-[#10152e] sm:aspect-[1720/914] sm:min-h-[320px]"
        >
            {/* Animated Background Image */}
            <div
                ref={imageRef}
                className="absolute inset-0 origin-bottom will-change-transform"
            >
                <motion.div
                    initial={
                        reduceMotion
                            ? false
                            : {
                                opacity: 0,
                                scale: 1.08,
                                y: 30,
                            }
                    }
                    animate={{
                        opacity: 1,
                        scale: 1,
                        y: 0,
                    }}
                    transition={{
                        duration: reduceMotion ? 0 : 1.6,
                        ease: EASE,
                    }}
                    className="relative h-full w-full origin-bottom"
                >
                    <Image
                        src={heroImage}
                        alt={heroImageAlt}
                        fill
                        preload
                        sizes="100vw"
                        className="object-contain object-bottom sm:object-cover"
                    />
                </motion.div>
            </div>

            <Image
                src={airplaneImage}
                alt=""
                width={632}
                height={415}
                sizes="(max-width: 639px) 20vw, 17vw"
                className="pointer-events-none absolute left-[3%] top-[46%] h-auto w-[15%] max-w-[270px] -rotate-[18deg] sm:left-[6%] sm:top-[21%] sm:w-[17%]"
            />
            <Image
                src={passportImage}
                alt=""
                width={300}
                height={343}
                sizes="(max-width: 639px) 12vw, 10vw"
                className="pointer-events-none absolute right-[5%] top-[44%] h-auto w-[12%] max-w-[150px] rotate-[22deg] sm:right-[8%] sm:top-[18%] sm:w-[10%]"
            />

            {/* Hero Content */}
            <Container className="relative z-10 [container-type:inline-size]">
                <div
                    ref={contentRef}
                    className="relative mx-auto sm:pt-[5%] pt-[15%] text-center"
                >
                    <motion.div
                        variants={containerVariants}
                        initial={reduceMotion ? false : "hidden"}
                        animate="visible"
                    >
                        {/* Tagline */}
                        <motion.p
                            variants={itemVariants}
                            className="mx-auto flex w-fit items-center justify-center gap-[0.35em] text-[clamp(0.7rem,1cqw,1rem)] leading-tight font-medium"
                        >
                            <motion.span
                                animate={
                                    reduceMotion
                                        ? undefined
                                        : {
                                            x: [0, 3, 0],
                                            y: [0, -3, 0],
                                        }
                                }
                                transition={{
                                    duration: 2.5,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                                className="inline-flex"
                            >
                                <Send
                                    aria-hidden="true"
                                    className="size-[1.15em] shrink-0 text-[#198c74]"
                                />
                            </motion.span>

                            {tagline}
                        </motion.p>

                        {/* Hero Title */}
                        <motion.h1
                            id="hero-title"
                            variants={itemVariants}
                            className="mx-auto mt-2 w-fit max-w-full rounded-xl bg-[#f2f2fa]/90 px-2 text-[clamp(1.5rem,4.5cqw,4.5rem)] leading-[1.1] font-medium tracking-[-0.02em] sm:mt-[1.25%]"
                        >
                            {title}

                            <span className="block">
                                {highlightTitle}
                            </span>
                        </motion.h1>

                        {/* CTA Buttons */}
                        <motion.div
                            variants={itemVariants}
                            className="mt-3 flex flex-wrap justify-center gap-2 sm:mt-[1.55%]"
                        >
                            {buttons.map(({ href, label }) => (
                                <motion.a
                                    key={href}
                                    href={href}
                                    whileHover={
                                        reduceMotion
                                            ? undefined
                                            : {
                                                scale: 1.05,
                                                y: -3,
                                            }
                                    }
                                    whileTap={
                                        reduceMotion
                                            ? undefined
                                            : { scale: 0.96 }
                                    }
                                    transition={{
                                        duration: 0.25,
                                    }}
                                    className="group inline-flex items-center gap-[0.8em] rounded-full bg-[#023163] px-[1.6em] py-[1.1em] text-[clamp(0.75rem,1.12cqw,1rem)] leading-none font-medium text-white shadow-sm outline-offset-4 transition-colors hover:bg-[#031531] focus-visible:outline-2 focus-visible:outline-[#3459ed]"
                                >
                                    {label}

                                    <ChevronRight
                                        aria-hidden="true"
                                        className="size-[1.05em] shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                                    />
                                </motion.a>
                            ))}
                        </motion.div>
                    </motion.div>
                </div>
            </Container>
        </section>
    );
}
