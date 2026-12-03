import { Minus, Plus } from "lucide-react";
import Image from "next/image";

import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";
import { FaqData } from "@/types/template.type";

const { subtitle, title, description, image, imageAlt, items } = FaqData;
const featuredQuestions = items.slice(0, 6);

export default function FAQSection() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="section-spacing relative isolate scroll-mt-24 overflow-hidden bg-[#f6f8fc] text-primary">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-72 bg-[radial-gradient(ellipse_at_top,#315d95,#142a4b_75%)] sm:h-80" />
      <Container>
        <SectionHeader
          id="faq-title"
          tone="dark"
          className="mx-auto mb-6 max-w-2xl text-center text-white sm:mb-7"
          scrollReveal
          subtitle={subtitle}
          title={title}
          description={description}
          titleClassName="leading-tight font-bold"
          descriptionClassName="mt-3 leading-relaxed text-blue-100"
        />

        <div className="mx-auto grid gap-3 rounded-[1.75rem] border border-white/80 bg-[#e7eef8] p-3 shadow-[0_18px_55px_rgba(20,42,75,0.13)] sm:gap-5 sm:p-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <div className="flex min-w-0 flex-col gap-3">
            {featuredQuestions.map((item) => (
              <details data-scroll-reveal data-hover-card key={item.id} className="group rounded-2xl border border-[#d5e1ef] bg-white open:border-[#85a6ce]">
                <summary className="flex min-h-18 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-4 py-3 text-sm leading-snug font-semibold hover:bg-[#f3f7ff] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#31578a] group-open:text-[#17477d] sm:px-5 sm:text-base [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#e9f2ff] text-[#17477d] group-open:bg-[#17477d] group-open:text-white">
                    <Plus size={17} className="group-open:hidden" />
                    <Minus size={17} className="hidden group-open:block" />
                  </span>
                </summary>
                <p className="mx-4 border-t border-[#e3ebf5] pt-3 pb-5 text-sm leading-relaxed text-slate-700 sm:mx-5 sm:text-base">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
          <div data-scroll-reveal="accent" className="relative aspect-video overflow-hidden rounded-2xl lg:aspect-auto">
            <Image
              src={image}
              alt={imageAlt}
              fill
              sizes="(min-width: 1440px) 560px, (min-width: 1024px) 42vw, 100vw"
              className="object-cover object-[center_35%]"
            />
          </div>
        </div>

      </Container>
    </section>
  );
}
