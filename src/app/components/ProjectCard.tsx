import { motion } from "motion/react";

interface ProjectCardProps {
  title: string;
  description: string;
  index: number;
}

export function ProjectCard({ title, description, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="backdrop-blur-2xl bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-orange-500/30 hover:bg-white/10 transition-all duration-500 group cursor-pointer shadow-lg"
    >
      <h3 className="text-xl text-white mb-3 group-hover:text-orange-400 transition-colors duration-300 font-light tracking-tight">
        {title}
      </h3>
      <p className="text-white/50 text-sm leading-relaxed font-light">{description}</p>
    </motion.div>
  );
}