import { motion } from "motion/react";

const brands = [
  "HumanSquad",
  "Xiaomi Nigeria",
  "Wacky Pixels",
  "Papiees Meatro",
  "KOL Foundation",
  "Assignment Project Pro",
  "TOS TV Network",
];

export function BrandMarquee() {
  return (
    <div className="relative overflow-hidden py-8 border-y border-white/10 backdrop-blur-xl bg-white/5">
      <motion.div
        className="flex gap-16 whitespace-nowrap"
        animate={{
          x: [0, -1200],
        }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: 25,
            ease: "linear",
          },
        }}
      >
        {[...brands, ...brands, ...brands].map((brand, i) => (
          <span key={i} className="text-white/30 text-lg font-light tracking-wide">
            {brand}
          </span>
        ))}
      </motion.div>
    </div>
  );
}