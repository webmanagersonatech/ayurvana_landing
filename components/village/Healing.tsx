import { Card, Note, Photo, Reveal, SectionHead } from "./ui";

const programmes = [
  ["The consultation", "Pulse, tongue, history and reports. An hour with the physician before the first drop of oil, and a chart that follows you through the village."],
  ["The prescription", "Every treatment, every meal and every class is written for you, from the ten pillars of care. The catalogue is a reference; the physician decides."],
  ["The course", "Treatment works in courses, not sessions. Programmes run seven, fourteen or twenty one nights, sequenced so the body is cleansed before it is rebuilt."],
  ["The measurement", "Vitals morning and evening, sugars charted, weight and sleep logged. You leave with a report, and your doctor at home can have a copy."],
];

export default function Healing() {
  return (
    <section id="healing" className="py-20 lg:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHead
          eyebrow="Heal"
          lead="Every stay begins in a consultation room. Our physicians read your constitution, your history and your reports, then write a programme of Ayurvedic, naturopathic and physiotherapy treatment that runs through your days here. It is built on the ten pillars of care, and progress is measured, not assumed."
        >
          Predominantly Ayurvedic.
          <br />
          <span className="title-accent">Entirely personal.</span>
        </SectionHead>
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <Reveal>
            <Photo src="treatment-courtyard.jpg" alt="Ayurvana treatment courtyard" className="h-[320px] lg:h-[520px]" />
          </Reveal>
          <div className="grid sm:grid-cols-2 gap-4">
            {programmes.map(([t, d], i) => (
              <Reveal key={t} delay={(i % 2) * 0.08}>
                <Card title={t} tag={String(i + 1).padStart(2, "0")}>
                  {d}
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
        <Note>
          Ayurvana offers supportive and complementary care under qualified practitioners. Outcomes vary between
          individuals. Guests on prescribed medication continue it unless their treating physician advises otherwise.
        </Note>
      </div>
    </section>
  );
}
