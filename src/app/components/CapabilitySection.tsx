import { motion } from "motion/react";

interface CapabilitySectionProps {
  title: string;
  items: string[];
  index: number;
}

export function CapabilitySection({
  title,
  items,
  index,
}: CapabilitySectionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true }}
      className="space-y-4"
    >
      <h3 className="text-orange-400 text-xs uppercase tracking-[0.3em] font-light">
        {title}
      </h3>
      <ul className="space-y-3">
        {items.map((item, i) => (
          <li key={i} className="text-white/60 text-sm font-light">
            {item}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}