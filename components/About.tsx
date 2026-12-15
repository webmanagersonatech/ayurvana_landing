import { motion } from "framer-motion";
import { photos, lineArt } from "./siteImages";

export default function About() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.6 } },
  };

  return (
    <section id="about" className="section-pad relative bg-cream overflow-hidden">
      {/* Line-art backgrounds — very low opacity */}
      <img
        src={lineArt.sprig}
        alt=""
        aria-hidden="true"
        className="absolute -bottom-10 -left-10 w-48 sm:w-64 lg:w-96 opacity-[0.07] pointer-events-none select-none"
      />
      <img
        src={lineArt.lotus}
        alt=""
        aria-hidden="true"
        className="absolute top-6 -right-8 w-48 sm:w-64 lg:w-96 opacity-[0.06] pointer-events-none select-none"
      />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Images grid - left */}
          <motion.div
            className="grid grid-cols-2 gap-4"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <div className="flex flex-col gap-4">
              <motion.div
                className="rounded-2xl overflow-hidden h-56"
                variants={imageVariants}
                whileHover={{ scale: 1.03 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <img
                  loading="lazy"
                  decoding="async"
                  src={photos.aboutTop.src}
                  alt={photos.aboutTop.alt}
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <motion.div
                className="rounded-2xl overflow-hidden h-64"
                variants={imageVariants}
                whileHover={{ scale: 1.03 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <img
                  loading="lazy"
                  decoding="async"
                  src={photos.aboutBottom.src}
                  alt={photos.aboutBottom.alt}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>
            <motion.div
              className="rounded-2xl overflow-hidden h-full"
              variants={imageVariants}
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <img
                loading="lazy"
                decoding="async"
                src={photos.aboutTall.src}
                alt={photos.aboutTall.alt}
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.div>

          {/* Content - right */}
          <motion.div
            className="relative overflow-hidden"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            {/* Background image */}
            <div
              className="absolute inset-0 pointer-events-none opacity-[0.13] z-0"
              style={{
                backgroundImage: "url('/images/bgimage-4.png')",
                backgroundSize: "60%",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
              }}
            />

            <div className="relative z-10">
              {/* Eyebrow */}
              <motion.div className="mb-4" variants={fadeInUp}>
                <span className="section-label">Why Ayurvana ?</span>
              </motion.div>

              {/* Heading */}
              <motion.h2 className="section-title mb-8" variants={fadeInUp}>
                Every hotel offers the same
                <br />
                luxury. Ayurvana offers
                <br />
                <span className="title-accent">an experience of a kind.</span>
              </motion.h2>

              {/* Paragraph */}
              <motion.p
                className="card-text text-base leading-relaxed text-justify"
                variants={fadeInUp}
              >
                Luxury has become standardised: the same marble, the same spa
                menu, the same view of nothing in particular. Ayurvana is a
                treatment village first and a resort second. Guests arrive
                tired, medicated and overstimulated. Our physicians read them,
                prescribe for them and measure them, through programmes built
                on ten pillars of care, from the knee and the gut to the mind
                and the heart. They leave relaxed, reset and stress free, with
                changes they can read in their own numbers. And because it is a
                village, authentically Indian and naturally equipped, the
                healing happens among laterite, jute, brass and clay, with a
                bullock cart at the gate and a kolam at every door.
              </motion.p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}