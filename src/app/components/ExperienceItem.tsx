import { motion } from "motion/react";

interface ExperienceItemProps {
  company: string;
  role: string;
  description: string;
  index: number;
}

export function ExperienceItem({
  company,
  role,
  description,
  index,
}: ExperienceItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true }}
      className="border-l-2 border-white/10 pl-8 pb-10 hover:border-orange-400/50 transition-all duration-300 group"
    >
      <div className="flex items-center gap-4 mb-3">
        <div className="w-3 h-3 rounded-full bg-orange-400 -ml-[37px] group-hover:scale-125 transition-transform duration-300 shadow-lg shadow-orange-400/50"></div>
        <h3 className="text-white text-lg font-light tracking-tight">{company}</h3>
      </div>
      <p className="text-orange-400 text-sm mb-3 font-light">{role}</p>
      <p className="text-white/50 text-sm leading-relaxed font-light">{description}</p>
    </motion.div>
  );
}