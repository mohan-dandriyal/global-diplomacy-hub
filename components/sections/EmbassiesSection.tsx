"use client";

import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";
import { EmbassiesData, type EmbassyItem } from "@/types/template.type";
import { ArrowUpRight, ChevronRight, MapPin, Search, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export default function EmbassiesSection() {
  const { map, items, subtitle, title, description } = EmbassiesData;
  const [activeMission, setActiveMission] = useState<EmbassyItem | null>(null);
  const [query, setQuery] = useState("");
  const search = query.trim().toLowerCase();
  const visibleMissions = items.filter(({ name, country, location }) =>
    [name, country, location].some((field) => field.toLowerCase().includes(search))
  );

  const [latitude, longitude] = activeMission?.coordinates ?? map.center;
  const zoom = activeMission ? 15 : map.zoom;
  const longitudeRadius = 360 / 2 ** zoom;
  const latitudeRadius = longitudeRadius * Math.cos(latitude * Math.PI / 180);
  const embedParams = new URLSearchParams({
    bbox: [
      longitude - longitudeRadius,
      latitude - latitudeRadius,
      longitude + longitudeRadius,
      latitude + latitudeRadius,
    ].join(","),
    layer: "mapnik",
    marker: `${latitude},${longitude}`,
  });
  const embedUrl = `https://www.openstreetmap.org/export/embed.html?${embedParams}`;
  const mapUrl = activeMission
    ? `https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=${zoom}/${latitude}/${longitude}`
    : `https://www.openstreetmap.org/#map=${zoom}/${latitude}/${longitude}`;

  return (
    <section id="embassies" aria-labelledby="embassies-title" className="section-spacing scroll-mt-24 text-primary">
      <Container>
        <SectionHeader
          id="embassies-title"
          className="mb-6 grid gap-4 border-b border-slate-200 pb-5 sm:mb-7 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-12"
          scrollReveal
          subtitle={subtitle}
          title={title}
          description={description}
          titleClassName="max-w-[18ch] font-heading leading-[1.08] font-semibold tracking-[-0.03em] text-balance"
          descriptionClassName="max-w-[48ch] leading-relaxed text-slate-600"
        />

        <div data-scroll-reveal="accent" className="grid min-w-0 gap-3 rounded-[1.75rem] bg-primary p-2.5 shadow-lg shadow-primary/10 sm:p-3 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div className="flex min-w-0 flex-col rounded-[1.2rem] bg-white p-4 sm:p-6">
            <label htmlFor="mission-search" className="sr-only">Search diplomatic missions</label>
            <div className="relative">
              <Search size={18} aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                id="mission-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by country or mission"
                className="w-full rounded-full border border-slate-200 bg-[#f4f6fb] py-3 pl-11 pr-4 text-sm text-primary placeholder:text-slate-500 focus:border-primary focus:outline-2 focus:outline-primary"
              />
            </div>
            <p role="status" className="mt-4 text-sm font-medium text-slate-600">
              {visibleMissions.length} {visibleMissions.length === 1 ? "mission" : "missions"}
            </p>

            {visibleMissions.length > 0 ? (
              <ul className="mt-2 divide-y divide-slate-100">
                {visibleMissions.map((mission) => {
                  const selected = activeMission?.id === mission.id;

                  return (
                    <li key={mission.id}>
                      <button
                        type="button"
                        aria-pressed={selected}
                        aria-controls="diplomatic-mission-map"
                        onClick={() => setActiveMission(selected ? null : mission)}
                        className={`group my-1 flex min-h-[62px] w-full items-center gap-3 rounded-xl border-l-[3px] px-2.5 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:gap-4 sm:px-3 ${selected ? "border-[#b58a29] bg-[#ebf1fb]" : "border-transparent hover:bg-slate-50"}`}
                      >
                        <span className="grid h-9 w-12 shrink-0 place-items-center rounded-lg border border-slate-200 bg-white">
                          <Image src={mission.flagImage} alt="" width={32} height={22} className="h-[22px] w-8 rounded-sm object-cover" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-semibold leading-snug sm:text-base">{mission.name}</span>
                          <span className="mt-0.5 block text-xs leading-snug text-slate-600">{mission.location} · {mission.distance}</span>
                        </span>
                        <ChevronRight size={18} aria-hidden="true" className="shrink-0 transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="py-12 text-center text-sm text-slate-600">No missions match your search.</p>
            )}
            {activeMission && (
              <a href="#diplomatic-mission-map" className="mt-3 inline-flex min-h-11 w-fit items-center gap-2 rounded-md py-2 text-sm font-semibold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-primary lg:hidden">
                <MapPin size={16} aria-hidden="true" />
                View selected mission on map
              </a>
            )}
          </div>

          <div id="diplomatic-mission-map" className="flex min-w-0 scroll-mt-24 flex-col overflow-hidden rounded-[1.2rem] bg-primary">
            <div className="flex min-h-20 items-center gap-3 px-4 py-4 text-white sm:px-6">
              <span className="grid size-11 shrink-0 place-items-center rounded-full border border-[#e5bd66]/40 bg-white/5 text-[#e5bd66]">
                <MapPin size={20} aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1" aria-live="polite">
                <p className="font-heading text-xl leading-tight">{activeMission?.name ?? "Diplomatic mission map"}</p>
                {activeMission && <p className="mt-1 text-sm text-slate-300">{activeMission.location} · {activeMission.distance}</p>}
              </div>
              {activeMission && (
                <button type="button" onClick={() => setActiveMission(null)} aria-label="Reset mission map" className="grid size-10 shrink-0 place-items-center rounded-lg hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white">
                  <X size={18} aria-hidden="true" />
                </button>
              )}
            </div>
            <div className="relative min-h-[320px] flex-1 overflow-hidden rounded-xl border border-white/15 bg-slate-200 lg:min-h-[360px]">
              <iframe
                src={embedUrl}
                title={activeMission ? `Map of ${activeMission.name}` : "Diplomatic mission map"}
                loading="lazy"
                className="absolute inset-0 size-full border-0"
              />
            </div>
            <div className="flex justify-end px-2 pb-2 pt-3 sm:px-4">
              <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#e5bd66] px-4 text-sm font-semibold text-primary hover:bg-[#f0ce82] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                {map.buttonText}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
