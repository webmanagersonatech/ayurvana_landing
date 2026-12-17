"use client";

import { useState } from "react";
import { Note, Photo, Reveal, SectionHead } from "./ui";

type Item = {
  title: string;
  sanskrit: string;
  tags: string[];
  desc: string;
  image: string;
};

const items: Item[] = [
  {
    title: "Alternate nostril",
    sanskrit: "Nadi Shodhana",
    tags: ["Concentration", "Anxiety", "Balance"],
    desc: "The thumb closes one nostril, the ring finger the other, and the breath passes between them in an even count. It settles the two channels the texts call ida and pingala, and gathers a scattered mind fastest of all.",
    image: "Meditation-1.webp", // TODO: replace with "nadi-shodhana.jpg"
  },
  {
    title: "The humming bee",
    sanskrit: "Bhramari",
    tags: ["Stress", "Temper", "Blood pressure"],
    desc: "The ears are closed with the fingers and the exhalation hummed, so the sound carries through the skull rather than the room. Guests feel it first in the jaw and the brow, which let go before the mind agrees to.",
    image: "Meditation-2.webp", // TODO: replace with "bhramari.jpg"
  },
  {
    title: "The full yogic breath",
    sanskrit: "Dirga",
    tags: ["Lung capacity", "The chest", "Stamina"],
    desc: "Drawn in three stages, into the belly, the ribs and then the collarbones, and released in the same order. For shallow breathers, for a chest recovering from illness, and for anyone who breathes only from the top of the lungs.",
    image: "Meditation-3.webp", // TODO: replace with "dirga.jpg"
  },
  {
    title: "The skull shining breath",
    sanskrit: "Kapalbhati",
    tags: ["Digestion", "Heaviness", "A dull head"],
    desc: "Short, sharp exhalations from the abdomen, the inhalation left to happen by itself. Rousing and cleansing, and the one practice here that asks something of you. Taught only under the therapist's eye.",
    image: "Meditation-4.webp", // TODO: replace with "kapalbhati.jpg"
  },
  {
    title: "The cooling breath",
    sanskrit: "Sheetali",
    tags: ["Heat", "Acidity", "A short temper"],
    desc: "The tongue is curled into a channel and the air drawn across it, arriving cool. For heat in the body, for acidity, and for the Tamil afternoon. The one to reach for when nothing wants to sit still.",
    image: "Meditation-5.webp", // TODO: replace with "sheetali.jpg"
  },
  {
    title: "The moon breath",
    sanskrit: "Chandra Bhedana",
    tags: ["Sleep", "An overheated mind"],
    desc: "In through the left nostril alone, out through the right. The texts hold the left channel to be the cooling one and give this breath to the evening. Taught in the hour before bed, often lying down.",
    image: "Meditation-6.webp", // TODO: replace with "chandra-bhedana.jpg"
  },
];

const summary = [
  ["Concentration", "Attention follows the breath. The classes begin at five minutes and build towards twenty.", "border-forest"],
  ["Stress and sleep", "A long exhalation is the body's own signal to stand down, which is why Bhramari closes the evening.", "border-gold"],
  ["The body", "Practised daily it eases the pulse and the pressure, settles digestion and opens a tired chest.", "border-forest/60"],
];

export default function Prana() {
  const [active, setActive] = useState(0);
  const cur = items[active];
  const [playing, setPlaying] = useState(true);
  const [hold, setHold] = useState(false);
  const go = (step: number) => setActive((i) => (i + step + items.length) % items.length);

  return (
    <section id="prana" className="bg-cream [&_*]:!rounded-none">
      <style>{`
        @keyframes prana-zoom { from { transform: scale(1) } to { transform: scale(1.15) } }
        @keyframes prana-in { from { opacity: 0; transform: translateY(10px) } }
        .prana-zoom { animation: prana-zoom 7s ease-in-out infinite alternate }
        .prana-text > * { animation: prana-in .7s cubic-bezier(.22,1,.36,1) both }
        .prana-text > :nth-child(2) { animation-delay: .1s }
        .prana-text > :nth-child(3) { animation-delay: .2s }
        .prana-text > :nth-child(4) { animation-delay: .3s }
        @keyframes prana-progress { from { transform: scaleX(0) } to { transform: scaleX(1) } }
        .prana-progress { animation: prana-progress 7s linear forwards }
        @media (prefers-reduced-motion: reduce) {
          .prana-zoom, .prana-text > * { animation: none }
          .prana-progress, .prana-autoplay { display: none }
          #prana * { transition: none !important }
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-14 space-y-14">
        {/* Heading + banner */}
        <div className="space-y-8">
          <SectionHead
            eyebrow="Pranayama · The regulated breath"
            lead="Heartbeat, digestion and blood pressure run without instruction. The breath alone can be taken over at will, and because it travels the same nerves as the rest, changing it changes them. That is pranayama: three thousand years of written instruction, prescribed at the Prana Shala by name and practised each morning before the sun is high."
          >
            Breathe better with <span className="title-accent italic">Sonayama</span>
          </SectionHead>
          <Reveal>
            <div className="overflow-hidden">
              <Photo
                src="treatment_room_interior_01.webp"
                alt="Prana Shala yoga pavilion"
                className="h-[280px] lg:h-[380px] w-full object-cover transition-transform duration-[1500ms] ease-out hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none"
              />
            </div>
          </Reveal>
        </div>

        {/* Tabs + detail */}
        <div
          className="space-y-5"
          onMouseEnter={() => setHold(true)}
          onMouseLeave={() => setHold(false)}
          onFocus={() => setHold(true)}
          onBlur={() => setHold(false)}
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-serif text-4xl text-forest">The six breaths</h2>
            <div className="flex border border-gold text-forest">
              <button type="button" aria-label="Previous breath" onClick={() => go(-1)} className="h-11 w-11 transition-colors hover:bg-gold">←</button>
              <button type="button" onClick={() => setPlaying(!playing)} className="prana-autoplay h-11 min-w-20 border-x border-gold px-3 text-xs uppercase tracking-[0.15em] transition-colors hover:bg-gold">
                {playing ? "Pause" : "Play"}
              </button>
              <button type="button" aria-label="Next breath" onClick={() => go(1)} className="h-11 w-11 transition-colors hover:bg-gold">→</button>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 border-l border-t border-gold">
            {items.map((item, i) => (
              <button
                key={item.title}
                type="button"
                aria-pressed={i === active}
                aria-controls="prana-detail"
                onClick={() => setActive(i)}
                className={`relative isolate flex min-h-[104px] flex-col justify-between gap-2.5 border-b border-r border-gold p-3.5 text-left text-forest transition-colors duration-500 before:absolute before:inset-0 before:-z-10 before:origin-bottom before:bg-gold before:transition-transform before:duration-500 before:ease-out motion-reduce:before:transition-none ${
                  i === active ? "before:scale-y-100" : "before:scale-y-0 hover:bg-gold/15"
                }`}
              >
                {i === active && playing && (
                  <span
                    aria-hidden="true"
                    className="prana-progress absolute inset-x-0 bottom-0 h-[3px] origin-left bg-forest"
                    style={{ animationPlayState: hold ? "paused" : "running" }}
                    onAnimationEnd={() => go(1)}
                  />
                )}
                <span className="text-xs tracking-[0.15em]">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-serif text-[22px] leading-tight">{item.title}</span>
              </button>
            ))}
          </div>

          <div id="prana-detail" aria-live={playing ? "off" : "polite"} className="grid lg:grid-cols-12 bg-forest text-cream">
            <div key={active} className="prana-text relative isolate overflow-hidden lg:col-span-8 space-y-4 p-7 lg:p-10">
              <p className="text-xs uppercase tracking-[0.2em] text-gold">{cur.tags.join(" · ")}</p>
              <h3 className="font-serif text-4xl lg:text-[44px] leading-tight">{cur.title}</h3>
              <p className="font-serif text-2xl italic text-gold">{cur.sanskrit}</p>
              <p className="leading-relaxed">{cur.desc}</p>
              <span aria-hidden="true" className="pointer-events-none absolute -top-6 right-4 -z-10 !mt-0 font-serif text-[220px] leading-none text-cream/[0.06]">
                {String(active + 1).padStart(2, "0")}
              </span>
            </div>
            <div className="relative min-h-[320px] overflow-hidden border border-gold/50 lg:col-span-4">
              {items.map((item, i) => (
                <div
                  key={item.title}
                  aria-hidden={i !== active}
                  className={`absolute inset-0 transition-[opacity,clip-path] duration-1000 ease-in-out motion-reduce:transition-none ${
                    i === active
                      ? "opacity-100 [clip-path:inset(0_0_0_0)]"
                      : "opacity-0 [clip-path:inset(0_0_0_100%)]"
                  }`}
                >
                  <div className="prana-zoom h-full w-full">
                    <Photo src={item.image} alt={item.title} className="h-full w-full object-cover" />
                  </div>
                </div>
              ))}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/75 to-transparent p-5 pt-16 text-white">
                <span key={active} className="prana-text block">
                  <span className="block font-serif text-2xl italic">{cur.sanskrit}</span>
                </span>
                <span className="text-xs tracking-[0.2em]">
                  {String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Summary */}
        <Reveal>
        <div className="grid md:grid-cols-3 gap-6">
          {summary.map(([title, desc, border]) => (
            <div key={title} className={`space-y-2.5 border-t-[3px] pt-5 transition-transform duration-500 ease-out hover:-translate-y-1.5 motion-reduce:transform-none motion-reduce:transition-none ${border}`}>
              <h3 className="font-serif text-2xl text-forest">{title}</h3>
              <p className="text-sm leading-relaxed text-text-muted">{desc}</p>
            </div>
          ))}
        </div>
        </Reveal>

        <Reveal>
          <Note>
            Pranayama is prescribed like every other treatment and taught one to one before it is practised alone. In
            blood pressure programmes the breath is never held, and the vigorous practices are left out.
          </Note>
        </Reveal>
      </div>
    </section>
  );
}