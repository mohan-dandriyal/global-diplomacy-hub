"use client";

import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";
import { ServicesData } from "@/types/template.type";
import { useReducedMotion } from "framer-motion";
import {
    ArrowLeft,
    ArrowRight,
    BookOpen,
    CalendarDays,
    FileCheck,
    Headset,
    Landmark,
    Stamp,
    type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Keyboard, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";

const serviceIcons: Record<string, LucideIcon> = {
    visa: Stamp,
    passport: BookOpen,
    document: FileCheck,
    users: Landmark,
    calendar: CalendarDays,
    headset: Headset,
};

const arrowClassName = "grid size-11 place-items-center rounded-full border border-slate-200 bg-white text-primary transition-colors enabled:hover:border-primary enabled:hover:bg-primary enabled:hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary disabled:opacity-40";

export default function ServicesSection() {
    const reduceMotion = useReducedMotion();
    const [openServiceId, setOpenServiceId] = useState<number | null>(null);

    return (
        <section id="services" aria-labelledby="services-title" className=" scroll-mt-20 text-primary">
            <Container>
                <SectionHeader
                  id="services-title"
                  className="mb-6 max-w-2xl sm:mb-7"
                  scrollReveal
                  subtitle={ServicesData.subtitle}
                  title={ServicesData.title}
                  description={ServicesData.description}
                  titleClassName="font-heading font-semibold leading-tight tracking-[-0.025em]"
                  descriptionClassName="mt-3 max-w-prose leading-relaxed text-slate-600"
                />

                <Swiper
                    data-scroll-reveal="accent"
                    id="services-carousel"
                    role="region"
                    aria-label={ServicesData.title}
                    aria-roledescription="carousel"
                    modules={[Keyboard, Navigation]}
                    navigation={{ prevEl: "#services-previous", nextEl: "#services-next" }}
                    keyboard={{ enabled: true, onlyInViewport: true, pageUpDown: false }}
                    slidesPerView={1}
                    spaceBetween={12}
                    breakpoints={{
                        640: { slidesPerView: 2 },
                        1024: { slidesPerView: 3 },
                        1280: { slidesPerView: 4 },
                    }}
                    speed={reduceMotion ? 0 : 300}
                >
                    {ServicesData.items.map((service) => {
                        const Icon = serviceIcons[service.icon] ?? Landmark;
                        const expanded = openServiceId === service.id;
                        const detailsId = `service-details-${service.id}`;

                        return (
                            <SwiperSlide key={service.id} className="h-auto!">
                                <article data-hover-card className="group relative isolate h-full overflow-hidden rounded-2xl border border-primary bg-primary text-white">
                                    <button
                                        type="button"
                                        aria-label={expanded ? `Show photo for ${service.title}` : `Show details for ${service.title}`}
                                        aria-expanded={expanded}
                                        aria-controls={detailsId}
                                        onClick={() => setOpenServiceId(expanded ? null : service.id)}
                                        className={`absolute z-20 hidden focus-visible:outline-2 focus-visible:outline-[#e5bd66] sm:block ${expanded ? "right-4 top-4 min-h-11 rounded-full px-3 text-xs font-semibold text-white hover:bg-white/10" : "inset-0 rounded-2xl -outline-offset-4 group-hover:pointer-events-none"}`}
                                    >
                                        {expanded && "Show photo"}
                                    </button>
                                    <div id={detailsId} className="flex h-full min-h-88 flex-col p-6 lg:min-h-96">
                                        <div className="mb-5">
                                            <Icon size={40} strokeWidth={1.5} aria-hidden="true" className="text-[#e5bd66]" />
                                        </div>
                                        <h3 className="font-heading text-xl font-semibold leading-tight">
                                            {service.title}
                                        </h3>
                                        <p className="mb-5 mt-2 text-sm leading-relaxed text-slate-200">
                                            {service.description}
                                        </p>
                                        <a
                                            href="#contact"
                                            aria-label={`Ask about ${service.title}`}
                                            className={`mt-auto inline-flex min-h-10 w-fit items-center rounded-lg px-4 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current ${expanded ? "" : "sm:pointer-events-none sm:group-hover:pointer-events-auto sm:focus-visible:pointer-events-auto"} bg-white text-primary hover:bg-slate-200`}
                                        >
                                            Explore
                                        </a>
                                    </div>
                                    <div
                                        aria-hidden="true"
                                        className={`pointer-events-none absolute inset-0 z-10 hidden overflow-hidden transition-opacity duration-300 motion-reduce:transition-none sm:block ${expanded ? "opacity-0" : "opacity-100 group-hover:opacity-0 group-has-[a:focus-visible]:opacity-0"}`}
                                    >
                                        <Image
                                            src={service.image}
                                            alt=""
                                            fill
                                            sizes="(min-width: 1440px) 308px, (min-width: 1280px) 23vw, (min-width: 1024px) 30vw, (min-width: 640px) 48vw, 100vw"
                                            className="object-cover object-center"
                                            draggable={false}
                                        />
                                        <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-primary via-primary/80 to-transparent px-6 pb-5 pt-12 text-xl font-semibold text-white">
                                            {service.title}
                                        </div>
                                    </div>
                                </article>
                            </SwiperSlide>
                        );
                    })}
                </Swiper>

                <div data-scroll-reveal className="mt-4 flex justify-center gap-2.5">
                    <button
                        id="services-previous"
                        type="button"
                        aria-label="Previous service"
                        aria-controls="services-carousel"
                        className={arrowClassName}
                    >
                        <ArrowLeft size={18} aria-hidden="true" />
                    </button>
                    <button
                        id="services-next"
                        type="button"
                        aria-label="Next service"
                        aria-controls="services-carousel"
                        className={arrowClassName}
                    >
                        <ArrowRight size={18} aria-hidden="true" />
                    </button>
                </div>
            </Container>
        </section>
    );
}
