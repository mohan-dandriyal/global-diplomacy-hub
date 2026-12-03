"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Keyboard } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";

import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";
import { TestimonialsData } from "@/types/template.type";

const { subtitle, title, description, items } = TestimonialsData;
const total = items.length;
const initialIndex = Math.floor(total / 2);
const previewOffsets = [-2, -1, 1, 2];
const reducedMotionQuery = "(prefers-reduced-motion: reduce)";
const getReducedMotion = () => window.matchMedia(reducedMotionQuery).matches;
const getServerReducedMotion = () => true;

function subscribeToReducedMotion(onChange: () => void) {
  const media = window.matchMedia(reducedMotionQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

const controlClass = "cursor-pointer grid size-11 shrink-0 place-items-center rounded-full border border-primary/20 bg-white text-primary transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

export default function TestimonialsSection() {
  const swiperRef = useRef<SwiperType | null>(null);
  const reduceMotion = useSyncExternalStore(subscribeToReducedMotion, getReducedMotion, getServerReducedMotion);
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const canRotate = total > 1 && !reduceMotion;

  useEffect(() => {
    if (!canRotate || hovered || focused) return;

    const timer = window.setTimeout(() => swiperRef.current?.slideNext(), 5000);
    return () => window.clearTimeout(timer);
  }, [activeIndex, canRotate, hovered, focused]);

  if (!total) return null;

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-title"
      className="section-spacing scroll-mt-24 overflow-hidden"
    >
      <Container>
        <SectionHeader
          id="testimonials-title"
          className="mx-auto max-w-2xl text-center text-primary"
          scrollReveal
          subtitle={subtitle}
          title={title}
          description={description}
          titleClassName="leading-tight font-bold"
          descriptionClassName="mx-auto mt-3 max-w-lg leading-relaxed text-slate-700"
        />

        <div
          data-scroll-reveal="accent"
          role="region"
          aria-label="Client testimonials"
          aria-roledescription="carousel"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={() => setFocused(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
          }}
          className="mx-auto mt-6 max-w-[1080px] sm:mt-7"
        >
          <div className="flex items-center justify-center gap-2 md:gap-3 xl:gap-4">
            {previewOffsets.map((offset) => {
              if (Math.abs(offset) >= total || (Math.abs(offset) === 2 && total < 5) || (offset > 0 && total === 2)) return null;
              const index = (activeIndex + offset + total) % total;
              const item = items[index];
              const outer = Math.abs(offset) === 2;

              return (
                <button
                  key={offset}
                  type="button"
                  aria-label={`View testimonial by ${item.name}`}
                  onClick={() => swiperRef.current?.slideToLoop(index)}
                  style={{ order: offset }}
                  className={`relative shrink-0 overflow-hidden rounded-2xl border-4 border-white bg-white shadow-lg transition-transform hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transition-none ${outer ? "hidden h-28 w-12 opacity-85 lg:block xl:h-36 xl:w-16" : "hidden h-44 w-16 md:block xl:h-52 xl:w-24"}`}
                >
                  <Image src={item.image} alt="" fill sizes="96px" className="object-cover" />
                </button>
              );
            })}

            <div className="min-w-0 w-full max-w-[690px] overflow-hidden rounded-3xl border-4 border-white bg-white shadow-[0_18px_55px_rgba(25,35,90,0.25)] sm:border-[5px]">
              <Swiper
                modules={[Keyboard]}
                onSwiper={(swiper) => { swiperRef.current = swiper; }}
                onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
                initialSlide={initialIndex}
                slidesPerView={1}
                loop={total > 1}
                speed={reduceMotion ? 0 : 550}
                allowTouchMove={total > 1}
                keyboard={{ enabled: total > 1, onlyInViewport: true }}
                className="[&_.swiper-slide]:flex [&_.swiper-slide]:h-auto"
              >
                {items.map((item) => (
                  <SwiperSlide key={item.id}>
                    {({ isActive }) => (
                      <figure
                        aria-hidden={!isActive}
                        className="grid w-full overflow-hidden rounded-[18px] sm:min-h-[320px] sm:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]"
                      >
                        <div className="relative aspect-[4/3] sm:order-2 sm:aspect-auto">
                          <Image
                            src={item.image}
                            alt=""
                            fill
                            sizes="(min-width: 640px) 320px, 90vw"
                            className="object-cover object-[center_35%]"
                          />
                        </div>
                        <div className="flex flex-col justify-between gap-5 p-5 text-primary sm:order-1 sm:p-7 lg:p-8">
                          <Quote size={30} strokeWidth={1.8} aria-hidden="true" className="text-[#4159a2]" />
                          <div>
                            <blockquote className="font-heading sm:text-base text-[15px] leading-snug font-semibold sm:text-lg">
                              “{item.description}”
                            </blockquote>
                            <figcaption className="mt-4 text-sm">
                              <span className="block font-bold">{item.name}</span>
                              <span className="mt-0.5 block text-slate-600">{item.designation}</span>
                            </figcaption>
                          </div>
                        </div>
                      </figure>
                    )}
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>

          {total > 1 && (
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:gap-4">
              <button type="button" aria-label="Previous testimonial" onClick={() => swiperRef.current?.slidePrev()} className={controlClass}>
                <ChevronLeft size={20} aria-hidden="true" />
              </button>

              <div className="flex items-center">
                {items.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`Go to testimonial by ${item.name}`}
                    aria-pressed={index === activeIndex}
                    onClick={() => swiperRef.current?.slideToLoop(index)}
                    className="cursor-pointer grid h-11 min-w-6 hover:bg-[#dce7fc] place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    <span className={`h-2 rounded-full transition-[width] motion-reduce:transition-none ${index === activeIndex ? "w-5 bg-[#243f7c]" : "w-2 bg-[#536391]"}`} />                  </button>
                ))}
              </div>
              
              <button  type="button" aria-label="Next testimonial" onClick={() => swiperRef.current?.slideNext()} className={controlClass}>
                <ChevronRight size={20} aria-hidden="true" />
              </button>

              <span aria-live={canRotate && !hovered && !focused ? "off" : "polite"} className="sr-only">
                {items[activeIndex].name}, testimonial {activeIndex + 1} of {total}
              </span>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
