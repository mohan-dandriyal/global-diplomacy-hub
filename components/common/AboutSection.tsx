import Image from "next/image";
import { ChevronRight, CircleCheck, PhoneCall, Send } from "lucide-react";
import { AboutData } from "@/types/template.type";
import Container from "./Container";
import SectionHeader from "./SectionHeader";

export default function AboutSection() {
  const {
    subtitle,
    title,
    description,
    images,
    services,
    contact,
    buttonText,
    buttonLink,
  } = AboutData;

  return (
    <section id="about" aria-labelledby="about-title" className="section-spacing scroll-mt-24 overflow-hidden bg-white">
      <Container className="grid items-center gap-3 sm:gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16 xl:gap-24">
        <div data-scroll-reveal="accent" className="relative mx-auto w-full max-w-[30rem] px-3 pb-6 sm:px-6 lg:pb-9">
          <div className="grid grid-cols-3 items-start gap-2 sm:gap-3">
            {images.map(({ id, image, alt }, index) => (
              <div
                key={id}
                className={`group relative aspect-[1/2.75] overflow-hidden rounded-full bg-slate-100 ${index === 1 ? "mt-[24%]" : ""}`}
              >
                <Image
                  src={image}
                  alt={alt}
                  fill
                  sizes="(max-width: 639px) min(28vw, 145px), (max-width: 1023px) 136px, (max-width: 1279px) 12vw, 136px"
                  className="object-cover object-center motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>

        <div data-scroll-reveal className="mx-auto w-full max-w-[34rem] text-[#14212b] lg:mx-0">
          <SectionHeader
            id="about-title"
            subtitle={subtitle}
            title={title}
            description={description}
            marker={<Send aria-hidden="true" className="size-4 shrink-0 text-[#278b75]" />}
            subtitleClassName="flex items-center gap-2.5 font-semibold leading-snug"
            titleClassName="mt-4 max-w-[23ch] font-heading font-semibold leading-[1.12] tracking-[-0.03em] text-balance"
            descriptionClassName="mt-5 max-w-[52ch] leading-relaxed text-slate-600"
          />

          <ul className="mt-7 grid grid-cols-1 gap-x-6 gap-y-4 min-[420px]:grid-cols-2">
            {services.map((service) => (
              <li key={service} className="flex items-center gap-2.5 text-sm font-semibold leading-snug">
                <CircleCheck aria-hidden="true" className="size-5 shrink-0 text-[#278b75]" />
                {service}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-slate-200 pt-6">
            <a
              href={buttonLink}
              className="inline-flex min-h-11 items-center gap-3 rounded-full bg-[#023163] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#031531] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3459ed]"
            >
              {buttonText}
              <ChevronRight aria-hidden="true" className="size-4" />
            </a>
            <a href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`} className="inline-flex min-h-11 items-center gap-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3459ed]">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#edf5ef] text-[#023163]">
                <PhoneCall aria-hidden="true" className="size-4" />
              </span>
              <span className="grid gap-0.5">
                <span className="text-xs font-medium text-slate-600">{contact.label}</span>
                <span className="text-sm font-semibold text-[#023163] lg:text-base">{contact.phone}</span>
              </span>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
