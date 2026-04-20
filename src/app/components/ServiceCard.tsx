import { motion } from "motion/react";
import { LucideIcon } from "lucide-react";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  index: number;
}

export function ServiceCard({
  icon: Icon,
  title,
  description,
  index,
}: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="backdrop-blur-2xl bg-white/5 border border-white/10 rounded-3xl p-10 hover:border-orange-500/30 hover:bg-white/10 transition-all duration-500 group shadow-xl"
    >
      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-500/20 to-orange-600/10 border border-orange-500/20 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300">
        <Icon className="w-7 h-7 text-orange-400" />
      </div>
      <h3 className="text-xl text-white mb-4 font-light tracking-tight">{title}</h3>
      <p className="text-white/50 leading-relaxed font-light">{description}</p>
    </motion.div>
  );
}