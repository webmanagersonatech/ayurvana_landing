import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/router";
import { motion } from "framer-motion";
import { Note, SectionHead } from "./ui";

const pillars: [string, string, string, string, string][] = [
  ["Pain Management", "the back, the neck, the knees", "Chronic pain is the most common reason guests come, and the one Ayurveda and physiotherapy answer best together. Warm medicated oil held in a dough ring over the lower back, knee or neck, herbal bundles pressed along the spine, and a clinician's hands and instruments where the body needs more than warmth. For old injuries, stiff joints, the shoulders of people who sit, and pain that tablets only postpone.", "Kati, Janu and Greeva Basti · Kizhi · Manual therapy and traction · TENS and interferential therapy · Hot and cold packs", "pain"],
  ["Gut Health", "agni first", "Ayurveda begins every programme at the digestion, because the digestive fire decides what food becomes. Guests with reflux, bloating, an irritable bowel or simply years of eating badly are put on a kitchen written to their constitution, taught oil pulling on the first morning, and given cleansing therapies on the physician's prescription. The gut settles, and a great deal else settles with it.", "Sattvic diet to your chart · Oil pulling · Abdomen packs · Enema therapy and colon hydrotherapy on prescription · Herbal preparations from the dispensary", "gut"],
  ["Diabetes Reversal", "metabolic health, measured daily", "A structured programme for guests living with type 2 diabetes and prediabetes: a diet written to the constitution, Udvarthana and steam, movement every day, and sugars charted morning and evening against the guest's own baseline. The aim is to reduce dependence on medication under medical supervision, with the guest's treating physician kept informed. Nothing is stopped without a doctor's word.", "Udvarthana · Hip bath and steam · Therapeutic exercise in the gymnasium · Sattvic diet · Daily monitoring and consultation", "diabetes"],
  ["Mindset Engineering", "mind body balance", "The oldest idea in Ayurveda is that the mind and the body are treated together. Mindset engineering is our name for the deliberate part: Shirodhara to quiet an overthinking mind, guided meditation and Yoga Nidra, a daily rhythm set by the sun, the phone in the room safe, and craft at Sona Gramam, because the mind rests when the hands are busy. Guests leave with habits, not only memories.", "Shirodhara · Guided meditation and deep relaxation · Yoga Nidra · Pranayama · Sona Gramam workshops", "mindset"],
  ["She Health", "a woman's body across her whole life", "A dedicated, women led wing of Ayurvana, built around the stages most wellness resorts ignore. A pregnancy care plan on the classical Garbhini Paricharya, month by month, alongside the obstetrician's; the traditional forty days after birth, done properly; and programmes for PCOD and PCOS, menstrual pain and the long transition after, built on diet, herbs and rhythm.", "Garbhini Paricharya · Postpartum Abhyanga and herbal baths · Pelvic floor training · Cycle and hormonal programmes · The She Room", "she"],
  ["Anti Hypertensive Care", "the pressure, and the life around it", "Hypertension responds to rest the way few conditions do, and the village is built for rest. Shirodhara, the spinal bath, pranayama taught for blood pressure, a low salt Sattvic kitchen, early nights and a track through the trees, with readings taken morning and evening against your own baseline. Medication continues unless your treating physician says otherwise; what changes is how much the life around it asks of the heart.", "Shirodhara · Spinal bath · Pranayama · Guided relaxation · Sattvic diet and monitoring", "bp"],
  ["Anti Ageing", "hair, skin and beauty care", "Rasayana, the branch of Ayurveda concerned with rejuvenation, works from the inside: Navarakizhi to nourish a tired frame, Abhyanga in oils chosen for the skin, the volcanic mud bath that draws heat and impurity from the body and leaves the skin like silk, herbal hair oils, and the Pro Shop's herbal dyes in place of chemical colour. For guests who want to look rested because they are.", "Full mud bath and mud packs · Navarakizhi · Abhyanga · Salt glow scrub · Herbal hair and skin care", "ageing"],
  ["Stress Care", "aerial yoga and the art of unclenching", "Stress is the condition most guests arrive with, whatever they came for. The programme undoes it from several directions at once: aerial yoga in silk hammocks slung from the Prana Shala, for inversions, decompression and a kind of play most adults have forgotten; aromatherapy massage; Shirodhara; Yoga Nidra at dusk; and a day with nothing in it after seven in the evening.", "Aerial yoga · Aromatherapy massage · Shirodhara · Yoga Nidra · Steam and sauna", "stress"],
  ["Detoxification", "shodhana, the cleansing", "Ayurveda holds that what has accumulated must be cleared before anything can be rebuilt. Panchakarma, the five classical cleansings, is prescribed in full for longer stays; shorter programmes use its gentler relatives: Udvarthana with herbal powders, herbal steam, the plantain leaf bath, mud, and supervised fasting on rice gruel. Always on the physician's prescription, never off a menu, and always followed by Rasayana to restore what was cleared.", "Panchakarma · Udvarthana · Swedana, the herbal steam · Plantain leaf and Ganji turmeric baths · Enema on prescription", "detox"],
  ["Sports Medicine", "injury recovery and flexibility", "For athletes, weekend runners and anyone a surgeon has sent to recover: a physiotherapist in the gymnasium, a staged plan written with your surgeon's notes, strengthening, stretching and range of motion work, cryotherapy for the fresh strain and ultrasound for the slow tendon, and Kizhi for the joints that still ache afterwards. Progress is shared with your doctor at home on request.", "Therapeutic exercise and strengthening · Stretching and range of motion · Deep tissue massage · Cryotherapy and therapeutic ultrasound · Post operative rehabilitation", "sports"],
];

const idFromHash = (hash: string) => {
  const m = hash.match(/^#pillar-(.+)$/);
  return m && pillars.some((p) => p[4] === m[1]) ? m[1] : null;
};

function Details({ pillar }: { pillar: (typeof pillars)[number] }) {
  const [title, tagline, body, catalogue] = pillar;
  return (
    <motion.div
      key={pillar[4]}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      <h3 className="hidden lg:block font-serif text-4xl text-cream">{title}</h3>
      <p className="font-serif italic text-lg text-gold-light lg:mt-2">{tagline}</p>
      <p className="mt-5 text-[15px] leading-7 text-white/80">{body}</p>

      <div className="mt-7 border-t border-white/10 pt-6">
        <p className="text-[11px] tracking-[0.2em] uppercase text-gold-light">From the catalogue</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {catalogue.split(" · ").map((item) => (
            <li key={item} className="rounded-full border border-white/15 px-3.5 py-1.5 text-xs text-white/75">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

export default function Pillars() {
  const router = useRouter();
  const [active, setActive] = useState<string | null>(null);

  /* Wheel on the home page links to /wellness#pillar-<id>; follow that hash,
     both on first load and on client-side navigation. */
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const sync = () => {
      const id = idFromHash(window.location.hash);
      setActive(id);
      clearTimeout(timer);
      if (id) {
        timer = setTimeout(() => {
          const desktop = window.matchMedia("(min-width: 1024px)").matches;
          document
            .getElementById(desktop ? "pillars" : `pillar-${id}`)
            ?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 60);
      }
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("hashchange", sync);
    };
  }, [router.asPath]);

  const choose = useCallback((id: string | null) => {
    setActive(id);
    const url = window.location.pathname + window.location.search + (id ? `#pillar-${id}` : "#pillars");
    window.history.replaceState(window.history.state, "", url);
  }, []);

  // desktop always shows one pillar; mobile starts with all closed
  const selected = pillars.find((p) => p[4] === active) ?? pillars[0];

  return (
    <section id="pillars" className="py-14 lg:py-20 bg-[#27352F] text-cream">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHead dark eyebrow="" lead="">
          The ten pillars of care
        </SectionHead>

        <div className="mt-8 grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-8 lg:gap-14 items-start">
          <ul className="border-t border-white/10">
            {pillars.map((p, i) => {
              const id = p[4];
              const current = selected[4] === id;
              const open = active === id;
              return (
                <li key={id} id={`pillar-${id}`} className="border-b border-white/10 scroll-mt-24">
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => {
                      const desktop = window.matchMedia("(min-width: 1024px)").matches;
                      choose(open && !desktop ? null : id);
                    }}
                    className={`group flex w-full items-center gap-4 py-4 text-left border-l-2 pl-4 pr-2 transition-colors
                      focus:outline-none focus-visible:ring-1 focus-visible:ring-gold-light
                      ${open ? "border-l-gold-light bg-white/5" : "border-l-transparent hover:bg-white/[0.03]"}
                      ${current ? "lg:border-l-gold-light lg:bg-white/5" : ""}`}
                  >
                    <span className="w-6 text-[11px] tracking-[0.15em] text-gold-light">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`flex-1 font-serif text-xl transition-colors ${
                        open ? "text-cream" : "text-white/65 group-hover:text-cream"
                      } ${current ? "lg:text-cream" : ""}`}
                    >
                      {p[0]}
                    </span>
                    <span
                      aria-hidden
                      className={`text-gold-light transition-transform duration-300 lg:rotate-0 ${open ? "rotate-90" : ""}`}
                    >
                      →
                    </span>
                  </button>
                  {open && (
                    <div className="lg:hidden px-5 pt-3 pb-7">
                      <Details pillar={p} />
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="hidden lg:block sticky top-28 rounded-2xl border border-white/10 bg-white/[0.04] p-10">
            <Details key={selected[4]} pillar={selected} />
          </div>
        </div>

        <div className="mt-14 text-center">
          <p className="font-serif italic text-2xl text-gold-light">Nothing here is sold. Everything here is prescribed.</p>
        </div>
        <Note dark>
          Every pillar is prescribed after consultation, never sold off a menu. Ayurvana offers supportive and
          complementary care under qualified practitioners; outcomes vary between individuals, and guests on prescribed
          medication continue it unless their treating physician advises otherwise.
        </Note>
      </div>
    </section>
  );
}