import { motion } from "framer-motion";
import { lineArt } from "./siteImages";

const pillars = [
  {
    number: "01",
    title: "Heal",
    desc: "Physician led programmes on ten pillars of care: pain, the gut, diabetes, the mind, She Health, blood pressure, ageing, stress, detoxification and sports medicine.",
  },
  {
    number: "02",
    title: "Unwind",
    desc: "A dining hall that cooks for your constitution, a pond to be quiet by, a track through the trees and an amphitheatre under the stars.",
  },
  {
    number: "03",
    title: "Belong",
    desc: "Sona Gramam, an art village within the village. Pottery, weaving, painting, bullock cart rides and the artisans of the region, met in person.",
  },
];

const container = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function WellnessExperience() {
  return (
    <section
      id="services"
      className="py-16 lg:py-20 relative overflow-hidden on-dark"
    >
      <div className="relative max-w-7xl mx-auto px-6">
        {/* Pillars: open columns, no cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 md:divide-x divide-cream/25"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={container}
        >
          {pillars.map((p) => (
            <motion.div
              key={p.title}
              variants={item}
              className="group py-8 md:py-4 md:px-10 first:md:pl-0 last:md:pr-0"
            >
              <span className="block font-serif text-6xl lg:text-7xl leading-none text-cream/25 group-hover:text-cream/60 transition-colors duration-300">
                {p.number}
              </span>

              <h3 className="font-serif text-4xl lg:text-5xl leading-none text-white mt-4">
                {p.title}
              </h3>

              <span className="block w-12 h-px bg-cream/60 my-5 group-hover:w-24 transition-all duration-500" />

              <p className="text-cream/90 text-base leading-relaxed">
                {p.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Quote */}
        <motion.div
          className="mt-14 flex flex-col items-center text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center gap-4 w-full max-w-md mb-6">
            <span className="flex-1 h-px bg-cream/30" />
            <img
              src={lineArt.lotus}
              alt=""
              aria-hidden="true"
              className="w-14 select-none brightness-0 invert opacity-90"
            />
            <span className="flex-1 h-px bg-cream/30" />
          </div>

          <p className="font-serif italic text-2xl lg:text-4xl leading-snug text-cream max-w-3xl">
            The kolam at every threshold is drawn fresh
            <br className="hidden sm:block" />
            each morning. So, we believe, should a life be.
          </p>
        </motion.div>
      </div>
    </section>
  );
}