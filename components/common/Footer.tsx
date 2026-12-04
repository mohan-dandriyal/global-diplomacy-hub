
"use client";

import Image from "next/image";
import { useSyncExternalStore } from "react";

import {
    motion,
    useReducedMotion,
} from "framer-motion";

import {
    MapPin,
    Phone,
    Mail,
    ChevronRight,
    type LucideIcon,
} from "lucide-react";
import type { IconType } from "react-icons";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaXTwitter, FaYoutube } from "react-icons/fa6";

import { FooterDate } from "@/types/template.type";
import Brand from "./Brand";
import Container from "./Container";

const subscribeToYear = () => () => { };
const getBrowserYear = () => new Date().getFullYear();
const getPrerenderedYear = () => null;

const socialIcons: Partial<Record<string, IconType>> = {
    facebook: FaFacebookF,
    twitter: FaXTwitter,
    instagram: FaInstagram,
    linkedin: FaLinkedinIn,
    youtube: FaYoutube,
};

const contactIcons: Record<string, LucideIcon> = {
    "map-pin": MapPin,
    phone: Phone,
    mail: Mail,
};

export default function Footer() {
    const reduceMotion = useReducedMotion();
    const year = useSyncExternalStore(
        subscribeToYear,
        getBrowserYear,
        getPrerenderedYear,
    );

    const {
        logo,
        logoAlt,
        description,
        backgroundImage,
        socialLinks,
        quickLinks,
        services,
        contact,
        copyRight,
    } = FooterDate;

    return (
        <footer
            className="relative isolate overflow-hidden border-t border-[#d6b36a]/50 bg-[#0c2038] text-white [&_a]:no-underline"
        >
            {/* Embassy Background */}
            {backgroundImage && (
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -z-10"
                >
                    <Image
                        src={backgroundImage}
                        alt=""
                        fill
                        sizes="100vw"
                        className="object-cover object-[58%_center] lg:object-center"
                    />
                    <div className="absolute inset-0 bg-linear-to-br from-[#0a1c31]/92 via-[#102840]/92 to-[#0a1c31]/92" />
                </div>
            )}

            {/* Background Gradient */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute
        inset-0 -z-20 bg-linear-to-br
        from-[#0c2038] via-[#102840] to-[#081a2d]"
            />

            {/* Main Footer Content */}
            <Container className="section-spacing grid items-start gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.35fr)] lg:gap-x-12">
                <div data-scroll-reveal className="grid gap-4">
                    <Brand logo={logo} logoAlt={logoAlt} />

                    <p
                        className="max-w-lg
            font-sans text-sm leading-[1.8]
            text-white/70"
                    >
                        {description}
                    </p>

                    {/* Social Media Icons */}
                    <div className="flex flex-wrap items-center gap-3">
                        {socialLinks.map((social) => {
                            const Icon = socialIcons[social.icon];

                            if (!Icon) return null;

                            return (
                                <motion.a
                                    key={social.icon}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={social.label}
                                    title={social.label}
                                    whileHover={
                                        reduceMotion
                                            ? undefined
                                            : { y: -4, scale: 1.08 }
                                    }
                                    whileTap={
                                        reduceMotion
                                            ? undefined
                                            : { scale: 0.95 }
                                    }
                                    className="flex h-9 w-9 items-center
                  justify-center rounded-full
                  border border-white/20 text-white
                  transition-colors duration-300
                  hover:border-secondary
                  hover:bg-secondary hover:text-primary
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-secondary"
                                >
                                    <Icon size={17} aria-hidden="true" />
                                </motion.a>
                            );
                        })}
                    </div>
                </div>

                <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-3 gap-y-5 border-t border-white/15 pt-6 sm:gap-x-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                    {/* ======================
                QUICK LINKS & SERVICES
            ====================== */}

                    {[quickLinks, services].map((group) => (
                        <div
                            key={group.title}
                            data-scroll-reveal
                        >
                            <h3
                                className="font-heading text-lg
                  font-bold text-white"
                            >
                                {group.title}
                            </h3>

                            <span
                                aria-hidden="true"
                                className="mb-5 mt-3 block h-0.5
                  w-8 bg-secondary"
                            />

                            <ul>
                                {group.items.map((link) => (
                                    <li key={link.label}>
                                        <a
                                            href={link.href}
                                            className="group flex min-h-10
                        items-center gap-1.5 font-sans
                        text-sm leading-relaxed text-white/70
                        transition-colors duration-300
                        hover:text-[#e7b94e]"
                                        >
                                            <ChevronRight
                                                size={13}
                                                strokeWidth={1.8}
                                                aria-hidden="true"
                                                className="shrink-0 text-secondary
                          transition-transform duration-300
                          group-hover:translate-x-0.5
                          motion-reduce:transform-none"
                                            />

                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </nav>

                <div data-scroll-reveal className="rounded-2xl border border-white/15 bg-[#0a1c31]/80 p-5 sm:p-6 lg:col-span-2">
                    <h3
                        className="font-heading text-lg
            font-bold text-white"
                    >
                        {contact.title}
                    </h3>

                    <ul className="mt-4 grid gap-4 md:grid-cols-[1.4fr_0.8fr_1fr]">
                        {contact.items.map((item, index) => {
                            const Icon =
                                contactIcons[item.icon] ?? MapPin;

                            const isExternal =
                                item.href.startsWith("https://");

                            return (
                                <li
                                    key={`${item.icon}-${index}`}
                                    className="group flex items-start gap-3"
                                >
                                    <Icon
                                        size={19}
                                        strokeWidth={1.8}
                                        aria-hidden="true"
                                        className="mt-0.5 shrink-0
                    text-[#e7b94e]"
                                    />

                                    {item.href ? (
                                        <a
                                            href={item.href}
                                            target={
                                                isExternal ? "_blank" : undefined
                                            }
                                            rel={
                                                isExternal
                                                    ? "noopener noreferrer"
                                                    : undefined
                                            }
                                            className="min-w-0 break-words
                      font-sans text-sm leading-relaxed
                      text-white/70 transition-colors
                      duration-300 hover:text-[#e7b94e]"
                                        >
                                            {item.value}
                                        </a>
                                    ) : (
                                        <span
                                            className="font-sans text-sm
                      leading-relaxed text-white/70"
                                        >
                                            {item.value}
                                        </span>
                                    )}
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </Container>

            {/* ======================
          COPYRIGHT BOTTOM BAR
      ====================== */}

            <div className="border-t border-white/10 bg-black/10">
                <Container className="flex flex-col items-center gap-3 py-5 text-center sm:flex-row sm:justify-center sm:text-left">
                    <p className="font-sans text-xs text-white/60 sm:text-sm text-center">
                        &copy; {copyRight.copyrightText} 
                            <a href={copyRight.linktoPoweredBy} target="_blank" rel="noopener noreferrer" className="text-[#e7b94e] hover:text-secondary transition-colors duration-300">
                                {copyRight.PoweredBy} 
                        </a>
                    </p>
                </Container>
            </div>
        </footer>
    );
}
