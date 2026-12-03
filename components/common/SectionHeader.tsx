import type { ReactNode } from "react";

type SectionHeaderProps = {
  id: string;
  subtitle: ReactNode;
  title: ReactNode;
  description?: string;
  as?: "h1" | "h2";
  align?: "left" | "center";
  tone?: "light" | "dark";
  marker?: ReactNode;
  className?: string;
  scrollReveal?: boolean;
  subtitleClassName?: string;
  titleClassName?: string;
  descriptionClassName?: string;
};

export default function SectionHeader({
  id,
  subtitle,
  title,
  description,
  as: Heading = "h2",
  align = "left",
  tone = "light",
  marker,
  className,
  scrollReveal,
  subtitleClassName,
  titleClassName,
  descriptionClassName,
}: SectionHeaderProps) {
  const centered = align === "center";
  const dark = tone === "dark";
  const line = <span aria-hidden="true" className="h-0.5 w-[30px] shrink-0 bg-[#9d0c1b]" />;

  return (
    <header
      className={className ?? (centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl")}
      data-scroll-reveal={scrollReveal ? "" : undefined}
    >
      <div>
        <p
          className={`text-xs sm:text-sm ${subtitleClassName ?? `mb-3 inline-flex max-w-full items-center gap-3.5 font-sans font-semibold tracking-[0.2em] uppercase ${dark ? "text-white" : "text-[#031531]"}`}`}
        >
          {marker ?? line}
          {subtitle}
        </p>
        <Heading
          id={id}
          className={`text-[24px] sm:text-3xl lg:text-[35px] ${titleClassName ?? `font-heading leading-[1.15] font-bold tracking-[-0.025em] ${dark ? "text-white" : "text-primary"}`}`}
        >
          {title}
        </Heading>
      </div>
      {description && (
        <p className={`text-[15px] sm:text-base ${descriptionClassName ?? `mt-3 max-w-[650px] font-sans leading-[1.75] ${centered ? "mx-auto" : ""} ${dark ? "text-white/80" : "text-slate-700"}`}`}>
          {description}
        </p>
      )}
    </header>
  );
}
