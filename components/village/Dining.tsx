import { useState } from "react";
import { Card, Reveal, SectionHead } from "./ui";
import { IMG } from "./ui";

const slides = [
  { img: "dining_block_interior_01.webp", alt: "Central dining hall view", tag: "01 / The dining hall", title: "The heart of the village.", text: "Long tables under a jute canopy, a skylight down the spine, a lotus bowl at the centre." },
  { img: "dining_exterior_01.webp", alt: "Long dining tables", tag: "02 / Your physician's notes", title: "Your notes reach the cook before you do.", text: "Fresh, seasonal, lightly spiced Sattvic cooking, written to your chart." },
  { img: "dining_reception.webp", alt: "Dining hall in evening light", tag: "03 / Dinner before dark", title: "Light, early and unhurried.", text: "Eaten before dark, as Ayurveda has always advised." },
];
const points = [
  ["Millets and seasonal produce", "From the farms around the village."],
  ["Cooked to your dosha", "A menu per guest, not per table."],
  ["Dinner before dark", "Light, early and unhurried."],
];

export default function Dining() {
  const [i, setI] = useState(0);
  const s = slides[i];
  const go = (n: number) => setI((n + slides.length) % slides.length);
  return (
    <section id="dining" className="py-8 lg:py-10 bg-cream-light">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHead
          eyebrow="Sattvic dining"
          lead="The dining hall is the heart of the village: long tables under a jute canopy, a skylight down the spine, a lotus bowl at the centre. The kitchen cooks Sattvic, fresh, seasonal, lightly spiced and without onion, garlic or anything that has sat in a tin. Your physician's notes reach the cook before you do."
        >
          Ten thousand square feet of Sattvic dining with curated menus to aid your treatment.
        </SectionHead>
        <Reveal>
          <div className="relative h-[380px] sm:h-[500px] overflow-hidden rounded-2xl bg-forest-dark">
            <img key={s.img} src={`${IMG}/${s.img}`} alt={s.alt} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10 text-white max-w-2xl">
              <p className="text-xs tracking-[0.2em] uppercase text-gold-light">{s.tag}</p>
              <h3 className="font-serif text-3xl sm:text-4xl mt-2">{s.title}</h3>
              <p className="text-sm text-white/85 mt-2">{s.text}</p>
            </div>
            <div className="absolute top-4 right-4 flex items-center gap-2 text-white text-xs">
              <button type="button" aria-label="Previous slide" onClick={() => go(i - 1)} className="w-10 h-10 rounded-full border border-white/60 hover:bg-white/20 transition-colors">←</button>
              <button type="button" aria-label="Next slide" onClick={() => go(i + 1)} className="w-10 h-10 rounded-full border border-white/60 hover:bg-white/20 transition-colors">→</button>
              <span className="ml-2 tracking-widest">{String(i + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}</span>
            </div>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-4 mt-8">
          {points.map(([t, d], n) => (
            <Card key={t} title={t} tag={String(n + 1).padStart(2, "0")}>{d}</Card>
          ))}
        </div>
      </div>
    </section>
  );
}
