import type { ReactNode } from "react";
import { motion } from "framer-motion";

/**
 * One hero for every subpage. Same height, same padding, same overlay —
 * only the image, eyebrow, title and subtitle change from page to page.
 */
export const HERO_HEIGHT = "h-[360px] md:h-[420px]";

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  bgImage = "/images/bg.webp",
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: string;
  bgImage?: string;
  children?: ReactNode;
}) {
  return (
    <section className={`relative ${HERO_HEIGHT} bg-forest-dark overflow-hidden`}>
      <img
        src={bgImage}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover opacity-30"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-forest-dark/85 via-forest/60 to-transparent" />

      {/* pt-24 clears the fixed navbar; content is always centred in the remaining space */}
      <div className="relative h-full max-w-7xl mx-auto px-6 pt-24 pb-6 flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          {eyebrow && (
            <span className="block text-xs font-semibold tracking-[0.2em] text-gold-light uppercase mb-3">
              {eyebrow}
            </span>
          )}
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white leading-[1.1]">
            {title}
          </h1>
          {subtitle && (
            <p className="text-white/80 text-sm md:text-base mt-4 leading-relaxed max-w-xl line-clamp-3">
              {subtitle}
            </p>
          )}
          {children && <div className="mt-5">{children}</div>}
        </motion.div>
      </div>
    </section>
  );
}
