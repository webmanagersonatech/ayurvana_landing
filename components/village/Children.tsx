import { Card, Reveal, SectionHead } from "./ui";

const cards = [
  ["The play area", "A shaded play lawn of their own, with a minder on duty while parents are in treatment, and the whole of Sona Gramam within reach: the pottery wheel, the printing table, the bullock carts, the boat."],
  ["The children's menu", "Cooked to the same Sattvic rules as everything else, in friendlier shapes: ragi dosa with jaggery, seasonal fruit, warm milk with cardamom. Allergies and dislikes are written down once, on the first morning."],
  ["Light therapies", "A short list written by our physicians for young guests: warm herbal foot baths, a gentle head and shoulder massage, breathing games at the amphitheatre. Always with a parent in the room, never anything stronger."],
];
const terms = [
  "Children must be at least eight years old.",
  "A parent or guardian signs a pre authorisation on the child's account before arrival.",
  "A parent is present for every therapy.",
  "Children's therapies are charged separately, like all treatments.",
  "Children stay in their parents' room. Rooms can accommodate up to five.",
  "The physician may decline any therapy for a child, and will say why.",
];

export default function Children() {
  return (
    <section id="children" className="py-20 lg:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHead
          eyebrow="Children at Ayurvana"
          lead="Naturopathy and Ayurveda institutes tend to be adults only, which means a parent on a three week programme leaves the family behind. Ayurvana was planned for the whole family. Children aged eight and above have a play area of their own, their own menu and a short list of gentle therapies written for them, and they stay in the room with their parents."
        >
          Children are welcome here.
        </SectionHead>
        <div className="grid md:grid-cols-3 gap-4">
          {cards.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.06}>
              <Card title={t}>{d}</Card>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-8">
          <div className="bg-forest text-cream  p-8 on-dark">
            <p className="text-xs tracking-[0.2em] uppercase text-gold-light mb-4">Terms and conditions</p>
            <ul className="grid md:grid-cols-2 gap-x-10 gap-y-3 text-sm leading-relaxed list-disc pl-5">
              {terms.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </Reveal>
        <p className="mt-8 font-serif italic text-2xl text-forest max-w-3xl">
          A parent on a three week course should not have to choose between getting well and being with the children.
        </p>
      </div>
    </section>
  );
}
