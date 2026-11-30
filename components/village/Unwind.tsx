import { Card, Photo, Reveal, SectionHead } from "./ui";

const items = [
  ["01 / ARRIVAL", "The bullock cart", "From the gate to reception on arrival, and through the farms at golden hour whenever you like. It sets the pace for everything after."],
  ["02 / THRESHOLD", "The kolam", "Drawn fresh at every threshold each morning, in rice flour, by the women of the village. Guests who ask are taught to draw their own."],
  ["03 / WATER", "The pond", "A natural pond with a stone edge, a wooden boat and lanterns in the trees. Rowing is permitted. Hurrying is not."],
  ["04 / MOVEMENT", "The track", "One and a half kilometres through the trees, lit after dark. Walk it, run it, or let the cart take you round."],
  ["05 / CULTURE", "The amphitheatre", "A weekly live talk from a physician, a farmer or an artist, folk music some nights, and the stars on all of them."],
  ["06 / FESTIVALS", "The festivals", "Pongal in the cart yard, Navaratri in the dining hall, Deepavali lamps along the pond."],
];

export default function Unwind() {
  return (
    <section id="experiences" className="py-20 lg:py-28 bg-cream-dark">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHead
          eyebrow="Sona Gramam · Village living"
          lead="A dining hall that cooks for your constitution, a pond to be quiet by, a track through the trees and an amphitheatre under the stars."
        >
          Authentic village living, from the cart at the gate to the lamps on the water.
        </SectionHead>
        <div className="grid lg:grid-cols-2 gap-4">
          <Reveal>
            <Photo src="pond-dusk.jpg" alt="Pond at dusk" caption="The pond, when the lanterns come on" className="h-[300px] lg:h-[560px]" />
          </Reveal>
          <div className="grid gap-4">
            <Reveal delay={0.08}>
              <Photo src="amphitheatre.jpg" alt="Amphitheatre" caption="Gather at the amphitheatre" className="h-[240px] lg:h-[270px]" />
            </Reveal>
            <Reveal delay={0.16}>
              <Photo src="walkway.jpg" alt="Walkway through the village" caption="A slower walk through the trees" className="h-[240px] lg:h-[270px]" />
            </Reveal>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-4 mt-8">
          {items.map(([tag, t, d]) => (
            <Card key={t} title={t} tag={tag}>{d}</Card>
          ))}
        </div>
        <blockquote className="mt-10 font-serif italic text-2xl text-forest max-w-3xl">
          “Mindset engineering, we call it. Our guests call it the first good sleep in years.”
        </blockquote>
      </div>
    </section>
  );
}
