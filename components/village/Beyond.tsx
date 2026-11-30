import { IMG, SectionHead } from "./ui";

// [distance, title, description, image file]
const trips = [
  ["100 km", "Hogenakkal Falls", "The Cauvery over black rock, coracles into the spray. A full day.", "hogenakkal.png"],
  ["55 km", "A picnic at Mettur", "The dam, the reservoir and a hamper in the park. Half a day.", "mettur.png"],
  ["45 km", "Tiruchengode", "1,156 steps to the Arthanareeswarar Temple. Climb at dawn.", "tiruchengode.png"],
  ["40 km", "Ayodhyapattinam", "The Kothandaramar Temple and its musical pillars. An hour away.", "ayodhyapattinam.png"],
];

const notes = [
  ["Also within reach", "Yercaud and the Kiliyur Falls, Sankagiri Fort, the Kailasanathar Temple at Tharamangalam, Kolli Hills and the Vellode Bird Sanctuary."],
  ["Getting here", "Nearest airport Salem (SXV); transfers on request. Distances are from Salem city."],
];

export default function Beyond() {
  return (
    <section id="beyond" className="bg-forest-dark py-20 text-cream lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHead
          dark
          eyebrow="Beyond the gates"
          lead="Guided day trips for longer stays, timed so that no treatment is missed."
        >
          Rivers, falls and old temples, all within a morning's drive.
        </SectionHead>

        {/* two columns: photo on the left of each trip, text on the right */}
        <div className="grid gap-x-10 lg:grid-cols-2">
          {trips.map(([distance, title, description, image]) => (
            <article key={title} className="flex flex-col gap-5 border-t border-gold/40 py-8 sm:flex-row">
              <img
                src={`${IMG}/${image}`}
                alt={title}
                loading="lazy"
                className="h-52 w-full shrink-0 object-cover sm:h-44 sm:w-52"
              />
              <div>
                <p className="font-serif text-3xl italic text-gold">{distance}</p>
                <h3 className="mt-2 font-serif text-2xl leading-snug">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="grid gap-8 border-t border-gold/40 pt-8 md:grid-cols-2">
          {notes.map(([heading, text]) => (
            <div key={heading}>
              <h4 className="text-xs uppercase tracking-[0.2em] text-gold">{heading}</h4>
              <p className="mt-2 text-sm leading-relaxed text-white/70">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}