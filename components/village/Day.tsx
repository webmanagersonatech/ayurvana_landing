import { useState } from "react";
import { SectionHead } from "./ui";

type Period = "Morning" | "Afternoon" | "Evening";
const schedule: { time: string; title: string; text: string; period: Period }[] = [
  { time: "5.30 AM", title: "Wake with the village", text: "Warm herbal water at the door. A slow lap of the track as mist lifts off the pond.", period: "Morning" },
  { time: "6.30 AM", title: "Yoga and pranayama", text: "At the Prana Shala or on the amphitheatre stage. Oil pulling and the morning routine follow.", period: "Morning" },
  { time: "7.30 AM", title: "First treatment", text: "Abhyanga, Shirodhara, or whatever your physician has written for the day. Vitals are noted.", period: "Morning" },
  { time: "9.00 AM", title: "Sattvic breakfast", text: "Under the jute canopy of the dining hall. Millets, seasonal fruit, nothing that works against your treatment.", period: "Morning" },
  { time: "10.30 AM", title: "Hands at work", text: "At Sona Gramam: a pottery wheel, a loom, a canvas, a block print. The mind rests when the hands are busy.", period: "Morning" },
  { time: "1.00 PM", title: "Lunch and rest", text: "The main meal of the day, then an hour that belongs to nobody. A balcony, a book, a nap.", period: "Afternoon" },
  { time: "3.30 PM", title: "The spa", text: "A volcanic mud bath, a hydrotherapy sequence, or a second prescribed treatment.", period: "Afternoon" },
  { time: "5.30 PM", title: "Into the fields", text: "A bullock cart ride through the farms at golden hour, or the boat out on the pond.", period: "Evening" },
  { time: "7.00 PM", title: "Early, light dinner", text: "Eaten before dark, as Ayurveda has always advised.", period: "Evening" },
  { time: "8.00 PM", title: "The amphitheatre", text: "A live talk on the week's theme, folk music, or simply the stars, which are very good here.", period: "Evening" },
  { time: "9.30 PM", title: "Sleep", text: "Warm milk with herbs, no screens, a dark room. The kind of sleep you forgot you could have.", period: "Evening" },
];
const tabs = ["Full day", "Morning", "Afternoon", "Evening"] as const;

export default function Day() {
  const [tab, setTab] = useState<(typeof tabs)[number]>("Full day");
  const items = schedule.filter((s) => tab === "Full day" || s.period === tab);
  return (
    <section id="day" className="py-20 lg:py-28 bg-cream-dark">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHead
          eyebrow="A day in Ayurvana"
          lead="No two guests keep the same day, because no two programmes are the same. But most days here look something like this."
        >
          A day set by the sun, your physician's chart, and very little else.
        </SectionHead>
        <div role="group" aria-label="Filter the day" className="flex flex-wrap gap-2 mb-10">
          {tabs.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={tab === t}
              onClick={() => setTab(t)}
              className={`px-5 py-2.5 text-xs font-semibold tracking-[0.16em] uppercase rounded-full border transition-colors ${
                tab === t
                  ? "bg-forest text-cream-light border-forest"
                  : "border-forest/40 text-forest hover:border-forest"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <ol className="divide-y divide-line border-y border-line">
          {items.map((s) => (
            <li key={s.time} className="grid sm:grid-cols-[130px_1fr] gap-2 sm:gap-8 py-5">
              <time className="font-serif text-xl text-forest">{s.time}</time>
              <div>
                <h3 className="card-title">{s.title}</h3>
                <p className="card-text mt-1">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-8 font-serif italic text-2xl text-forest">
          Repeat for three weeks, and the day begins to repeat itself at home.
        </p>
      </div>
    </section>
  );
}
