import { Note, Photo, Reveal, SectionHead } from "./ui";

// [title, sanskrit name, tags, description]
const items: [string, string, string, string][] = [
  [
    "Alternate nostril",
    "Nadi Shodhana",
    "Concentration · Anxiety · Balance",
    "The thumb closes one nostril, the ring finger the other, and the breath passes between them in an even count. It settles the two channels the texts call ida and pingala, and gathers a scattered mind fastest of all.",
  ],
  [
    "The humming bee",
    "Bhramari",
    "Stress · Temper · Blood pressure",
    "The ears are closed with the fingers and the exhalation hummed, so the sound carries through the skull rather than the room. Guests feel it first in the jaw and the brow, which let go before the mind agrees to.",
  ],
  [
    "The full yogic breath",
    "Dirga",
    "Lung capacity · The chest · Stamina",
    "Drawn in three stages, into the belly, the ribs and then the collarbones, and released in the same order. For shallow breathers, for a chest recovering from illness, and for anyone who breathes only from the top of the lungs.",
  ],
  [
    "The skull shining breath",
    "Kapalbhati",
    "Digestion · Heaviness · A dull head",
    "Short, sharp exhalations from the abdomen, the inhalation left to happen by itself. Rousing and cleansing, and the one practice here that asks something of you. Taught only under the therapist's eye.",
  ],
  [
    "The cooling breath",
    "Sheetali",
    "Heat · Acidity · A short temper",
    "The tongue is curled into a channel and the air drawn across it, arriving cool. For heat in the body, for acidity, and for the Tamil afternoon. The one to reach for when nothing wants to sit still.",
  ],
  [
    "The moon breath",
    "Chandra Bhedana",
    "Sleep · An overheated mind",
    "In through the left nostril alone, out through the right. The texts hold the left channel to be the cooling one and give this breath to the evening. Taught in the hour before bed, often lying down.",
  ],
];

const summary: [string, string][] = [
  [
    "Concentration",
    "Attention follows the breath. The classes begin at five minutes and build towards twenty.",
  ],
  [
    "Stress and sleep",
    "A long exhalation is the body's own signal to stand down, which is why Bhramari closes the evening.",
  ],
  [
    "The body",
    "Practised daily it eases the pulse and the pressure, settles digestion and opens a tired chest.",
  ],
];

export default function Prana() {
  return (
    <section id="prana" className="py-14 lg:py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-8 lg:px-12 space-y-12 lg:space-y-14">
        {/* Heading across the top */}
        <div className="max-w-3xl">
          <SectionHead
            eyebrow="Pranayama · The regulated breath"
            lead="Heartbeat, digestion and blood pressure run without instruction. The breath alone can be taken over at will, and because it travels the same nerves as the rest, changing it changes them. That is pranayama: three thousand years of written instruction, prescribed at the Prana Shala by name and practised each morning before the sun is high."
          >
            Breathe better with <span className="title-accent italic">Sonayama</span>
          </SectionHead>
        </div>

        {/* Photo + items, same height */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <Reveal className="lg:col-span-4 h-full">
            <Photo
              src="prana-shala.jpg"
              alt="Prana Shala yoga pavilion"
              className="h-[340px] lg:h-full w-full object-cover"
            />
          </Reveal>

          <div className="lg:col-span-8 grid sm:grid-cols-2 gap-x-12 gap-y-8">
            {items.map(([title, sanskrit, tags, desc]) => (
              <article key={title} className="border-t border-gold/60 pt-5 space-y-2">
                <h3 className="font-serif text-2xl leading-snug text-forest">
                  {title}
                  <span className="ml-2 text-lg italic text-forest/70">· {sanskrit}</span>
                </h3>
                <p className="text-[11px] uppercase tracking-[0.16em] text-text-muted">
                  {tags}
                </p>
                <p className="text-sm leading-relaxed">{desc}</p>
              </article>
            ))}
          </div>
        </div>

        {/* Summary row */}
        <div className="border-t border-gold/60 pt-8 grid sm:grid-cols-3 gap-x-12 gap-y-8">
          {summary.map(([title, desc]) => (
            <div key={title} className="space-y-2">
              <h4 className="font-serif text-2xl leading-snug text-forest">{title}</h4>
              <p className="text-sm leading-relaxed text-text-muted">{desc}</p>
            </div>
          ))}
        </div>

        <Note>
          Pranayama is prescribed like every other treatment and taught one to one before it is practised alone. In
          blood pressure programmes the breath is never held, and the vigorous practices are left out.
        </Note>
      </div>
    </section>
  );
}