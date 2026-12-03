
"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { HeaderData } from "@/types/template.type";

import Brand from "./Brand";
import Container from "./Container";

const consultationButtonClass = "group inline-flex min-h-11 items-center justify-center gap-[0.8em] rounded-full bg-[#023163] px-[1.6em] py-[1.1em] text-sm leading-none font-medium whitespace-nowrap text-white shadow-sm outline-offset-4 transition-colors hover:bg-[#031531] focus-visible:outline-2 focus-visible:outline-[#3459ed]";

const consultationIconClass = "size-[1.05em] shrink-0 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transform-none";

const entranceEase = [0.22, 1, 0.36, 1] as const;

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeLink, setActiveLink] = useState("#home");
    const reduceMotion = useReducedMotion();
    const headerRef = useRef<HTMLElement>(null);
    const menuButtonRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        const sections = Array.from(document.querySelectorAll<HTMLElement>("main#home > section[id]"));
        let frame = 0;

        function updateActiveLink() {
            const activationLine = (headerRef.current?.offsetHeight ?? 82) + 24;
            let current = "#home";
            for (const section of sections) {
                if (section.getBoundingClientRect().top > activationLine) break;
                current = `#${section.id}`;
            }
            if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
                const lastSection = sections.at(-1);
                if (lastSection) current = `#${lastSection.id}`;
            }
            setActiveLink(current);
        }

        function scheduleUpdate() {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(updateActiveLink);
        }

        const resizeObserver = new ResizeObserver(scheduleUpdate);
        const main = document.getElementById("home");
        if (main) resizeObserver.observe(main);
        scheduleUpdate();
        window.addEventListener("scroll", scheduleUpdate, { passive: true });
        window.addEventListener("resize", scheduleUpdate);
        return () => {
            cancelAnimationFrame(frame);
            resizeObserver.disconnect();
            window.removeEventListener("scroll", scheduleUpdate);
            window.removeEventListener("resize", scheduleUpdate);
        };
    }, []);

    useEffect(() => {
        if (!menuOpen) return;

        const root = document.documentElement;
        const previousOverflow = root.style.overflow;
        const desktop = window.matchMedia("(min-width: 80rem)");
        root.style.overflow = "hidden";

        function closeOnDesktop() {
            if (desktop.matches) setMenuOpen(false);
        }

        function closeOnEscape(event: KeyboardEvent) {
            if (event.key !== "Escape") return;
            setMenuOpen(false);
            menuButtonRef.current?.focus();
        }

        desktop.addEventListener("change", closeOnDesktop);
        window.addEventListener("keydown", closeOnEscape);
        return () => {
            root.style.overflow = previousOverflow;
            desktop.removeEventListener("change", closeOnDesktop);
            window.removeEventListener("keydown", closeOnEscape);
        };
    }, [menuOpen]);

    return (
        <motion.header
            ref={headerRef}
            initial={reduceMotion ? false : { opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: entranceEase }}
            className="sticky top-0 z-50 border-b border-[#dfe3f5] bg-[#f4f5fe]/95 backdrop-blur-md font-sans"
        >
            <Container className="flex min-h-16 items-center justify-between gap-3 sm:min-h-[82px]">
                <Brand logo={HeaderData.logo} logoAlt={HeaderData.logoAlt} />

                <nav aria-label="Primary navigation" className="hidden items-center gap-3 xl:flex 2xl:gap-6">
                    {HeaderData.navLinks.map((link, index) => {
                        const isActive = link.url === activeLink;

                        return (
                            <motion.a
                                key={link.id}
                                href={link.url}
                                aria-current={isActive ? "location" : undefined}
                                initial={reduceMotion ? false : { opacity: 0, y: -8 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.12 + index * 0.06, duration: 0.4, ease: entranceEase }}
                                whileHover={reduceMotion ? undefined : { y: -2 }}
                                className={`group relative rounded-sm py-7 text-[0.9375rem] leading-tight whitespace-nowrap tracking-[-0.015em] transition-colors hover:text-[#f50121] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3459ed] ${isActive ? "font-semibold text-[#f50121]" : "font-medium text-[#10152e]"
                                    }`}
                            >
                                {link.label}
                                <span
                                    className={`absolute bottom-4 left-1/2 h-0.5 -translate-x-1/2 rounded-full bg-[#f50121] transition-all duration-300 ${isActive ? "w-6" : "w-0 group-hover:w-4"
                                        }`}
                                />
                            </motion.a>
                        );
                    })}
                </nav>

                <div className="hidden shrink-0 items-center xl:flex">
                    <motion.a
                        href={HeaderData.contactButton.url}
                        whileHover={reduceMotion ? undefined : { y: -2, scale: 1.015 }}
                        whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                        className={consultationButtonClass}
                    >
                        {HeaderData.contactButton.text}
                        <ChevronRight aria-hidden="true" className={consultationIconClass} />
                    </motion.a>
                </div>

                <button
                    ref={menuButtonRef}
                    type="button"
                    aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                    aria-expanded={menuOpen}
                    aria-controls="mobile-navigation"
                    onClick={() => setMenuOpen((open) => !open)}
                    className="grid size-11 shrink-0 place-items-center rounded-xl border border-[#dfe3f5] bg-white text-[#10152e] hover:bg-[#eef1ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3459ed] xl:hidden"
                >
                    {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
                </button>
            </Container>

            <div
                id="mobile-navigation"
                inert={!menuOpen}
                className={menuOpen ? undefined : "pointer-events-none"}
            >
                <AnimatePresence>
                    {menuOpen && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: reduceMotion ? 0 : 0.22, ease: entranceEase }}
                            className="absolute inset-x-0 top-full h-[calc(100dvh-100%)] overflow-hidden bg-slate-950/35 xl:hidden"
                            onClick={(event) => {
                                if (event.target !== event.currentTarget) return;
                                setMenuOpen(false);
                                menuButtonRef.current?.focus();
                            }}
                        >
                            <motion.nav
                                aria-label="Mobile navigation"
                                initial={reduceMotion ? false : { y: -12 }}
                                animate={{ y: 0 }}
                                exit={{ y: reduceMotion ? 0 : -12 }}
                                transition={{ duration: reduceMotion ? 0 : 0.22, ease: entranceEase }}
                                className="max-h-full overflow-y-auto overscroll-contain border-t border-slate-200 bg-white shadow-md"
                            >
                                <Container className="flex flex-col gap-1 py-4">
                                    {HeaderData.navLinks.map((link) => (
                                        <a
                                            key={link.id}
                                            href={link.url}
                                            aria-current={link.url === activeLink ? "location" : undefined}
                                            onClick={() => setMenuOpen(false)}
                                            className="rounded-md px-3 py-3 text-[0.9375rem] leading-tight font-medium tracking-[-0.015em] text-slate-700 hover:bg-[#f5f6ff] hover:text-[#f50121] aria-[current=location]:bg-[#eef1ff] aria-[current=location]:font-semibold aria-[current=location]:text-[#f50121]"
                                        >
                                            {link.label}
                                        </a>
                                    ))}
                                    <a
                                        href={HeaderData.contactButton.url}
                                        onClick={() => setMenuOpen(false)}
                                        className={`mt-2 ${consultationButtonClass}`}
                                    >
                                        {HeaderData.contactButton.text}
                                        <ChevronRight aria-hidden="true" className={consultationIconClass} />
                                    </a>
                                </Container>
                            </motion.nav>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.header>
    );
}
