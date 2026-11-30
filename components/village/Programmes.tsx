import { useState } from "react";
import { Card, Photo, Reveal, SectionHead } from "./ui";

const stays = [
  { label: "7 nights", duration: "ONE SEVEN · NIGHTS", title: "The reset", copy: "Consultation, daily treatments, the Sattvic kitchen and the run of Sona Gramam. Long enough to learn the method and to feel it take." },
  { label: "14 nights", duration: "TWICE SEVEN · NIGHTS", title: "The course", copy: "A full programme on one of the ten pillars, from pain to sports medicine, measured on the first morning and again on the last." },
  { label: "21 nights", duration: "THRICE SEVEN · NIGHTS", title: "The transformation", copy: "Panchakarma in full, rejuvenation after it, and a daily rhythm that has had time to become your own. The stay we recommend." },
];
const audiences = [
  ["FOR TEAMS", "Corporate retreats", "Seven night programmes for leadership teams, built around stress care, mindset engineering and the Gramam workshops."],
  ["FOR INTERNATIONAL GUESTS", "Health tourism", "Longer stays for guests from abroad, with airport transfers, visa letters and a physician's report to carry home."],
  ["PARTNERSHIP", "WeUsThem", "Our memorandum of understanding brings international guests to Ayurvana."],
];

const sevens = [
  ["1", "Sapta Rishi", "The seven sages of the sky"],
  ["2", "Sapta Chakra", "The seven centres of the body"],
  ["3", "Sapta Dhatu", "The seven tissues of Ayurveda"],
  ["4", "Saptapadi", "The seven steps of a marriage"],
  ["5", "Sapta Swara", "The seven notes of the scale"],
  ["6", "Sapta Puri", "The seven sacred cities"],
  ["7", "Sapta Loka", "The seven worlds above"],
];

export default function Programmes() {
  const [i, setI] = useState(0);
  const s = stays[i];
  return (
    <section id="programmes" className="py-20 lg:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHead
          eyebrow="Stay longer · Seven · Fourteen · Twenty one"
          lead="A stay at Ayurvana is encouraged in sevens, and the reason is older than the resort. Seven is the number India has always used to mark a thing as whole. Count the sages, the chakras, the notes of the scale, the steps a bride and groom take together. Ayurveda counts seven as well, and that is where the arithmetic of a stay here begins."
        >
          Nothing in the Shastras
          <br />
          <span className="title-accent">is counted by accident.</span>
        </SectionHead>
        <ol className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4 mb-10 text-center">
          {sevens.map(([n, t, d]) => (
            <li key={t} className="border border-line rounded-2xl p-4 bg-cream-light">
              <span className="font-serif text-2xl text-forest-light">{n}</span>
              <b className="block font-serif font-normal text-lg">{t}</b>
              <small className="text-xs text-text-muted">{d}</small>
            </li>
          ))}
        </ol>
        <div className="grid md:grid-cols-2 gap-4 mb-10">
          <Card title="Seven tissues, seven days">Ayurveda holds the body to be built of seven dhatus, each one nourished from the one before it. The classical texts describe that nourishment travelling through them over days rather than hours, which is why treatment has always been counted in weeks and not in appointments.</Card>
          <Card title="The number of the seeker">In Vedic numerology seven belongs to Ketu, which rules reflection, detachment and the turn inwards. It is read as a number of seeking rather than of getting, and of good fortune earned rather than given. A fitting number for a place people come to for themselves.</Card>
        </div>
        <div role="tablist" aria-label="Stay length" className="flex flex-wrap gap-2 mb-8">
          {stays.map((t, n) => (
            <button
              key={t.label}
              role="tab"
              type="button"
              aria-selected={i === n}
              onClick={() => setI(n)}
              className={`px-5 py-2.5 text-xs font-semibold tracking-[0.16em] uppercase rounded-full border transition-colors ${
                i === n ? "bg-forest text-cream-light border-forest" : "border-forest/40 text-forest hover:border-forest"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div role="tabpanel" className="grid md:grid-cols-2 bg-cream-light border border-line rounded-2xl overflow-hidden">
          <Photo src="stay-experience.jpg" alt="Ayurvana guest stay experience" className="h-72 md:h-full min-h-[320px] !rounded-none" />
          <div className="p-8 lg:p-12 flex flex-col justify-center">
            <p className="text-xs tracking-[0.2em] text-forest-light font-semibold">{s.duration}</p>
            <h3 className="font-serif text-3xl lg:text-4xl mt-3 text-text-dark">{s.title}</h3>
            <p className="card-text mt-4">{s.copy}</p>
            <a href="/contact" className="btn-primary mt-6 self-start">Enquire about this stay ↗</a>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-4 mt-8">
          {audiences.map(([tag, t, d], n) => (
            <Reveal key={t} delay={n * 0.06}>
              <Card title={t} tag={tag}>{d}</Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
