import { Photo, Reveal, SectionHead } from "./ui";

const items = [
  ["Pregnancy care", "A pregnancy care plan on the classical Garbhini Paricharya, month by month, alongside the obstetrician's."],
  ["After birth", "The traditional forty days after birth, done properly: postpartum Abhyanga and herbal baths, with pelvic floor training."],
  ["Cycle and hormonal programmes", "Programmes for PCOD and PCOS, menstrual pain and the long transition after, built on diet, herbs and rhythm."],
];

export default function SheHealth() {
  return (
    <section id="she" className="py-16 lg:py-24 bg-cream-light">
      <div className="max-w-7xl mx-auto px-8 lg:px-12 grid lg:grid-cols-2 gap-12 lg:gap-20 items-stretch">
        <Reveal className="h-full">
          <Photo
            src="she-health.jpg"
            alt="She Health consultation wing"
            className="h-[380px] lg:h-full w-full"
          />
        </Reveal>

        <div className="space-y-10 lg:space-y-12">
          <SectionHead
            eyebrow="She Health"
            lead="A dedicated, women led wing of Ayurvana, built around the stages most wellness resorts ignore."
          >
            A woman's body across her whole life.
          </SectionHead>

          <ul className="divide-y divide-gold/30">
            {items.map(([t, d], i) => (
              <li key={t} className="py-6 first:pt-0 last:pb-0 flex gap-6">
                <span className="text-sm tracking-widest text-gold pt-1">
                  0{i + 1}
                </span>
                <div className="space-y-2">
                  <h3 className="text-xl font-serif">{t}</h3>
                  <p className="text-text-muted leading-relaxed">{d}</p>
                </div>
              </li>
            ))}
          </ul>

          <p className="border-l-2 border-gold pl-6 py-1 text-sm leading-relaxed text-text-muted">
            The She Room offers a bed in a shared, single gender room at ₹4,500
            per bed per night, plus GST.
          </p>
        </div>
      </div>
    </section>
  );
}