import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

interface CaseStudyCardProps {
  tag: string;
  title: string;
  role: string;
  problem: string;
  results: string[];
  index: number;
}

export function CaseStudyCard({
  tag,
  title,
  role,
  problem,
  results,
  index,
}: CaseStudyCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="backdrop-blur-2xl bg-white/5 border border-white/10 rounded-3xl p-8 md:p-10 hover:border-orange-500/30 hover:bg-white/10 transition-all duration-500 group cursor-pointer shadow-xl"
    >
      <div className="flex items-start justify-between mb-6">
        <span className="text-orange-400 text-xs uppercase tracking-[0.3em] font-light">
          {tag}
        </span>
        <ArrowUpRight className="w-5 h-5 text-white/30 group-hover:text-orange-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
      </div>

      <h3 className="text-2xl mb-3 text-white font-light tracking-tight">{title}</h3>
      <p className="text-white/50 mb-8 font-light">{role}</p>

      <div className="mb-8">
        <h4 className="text-orange-400 text-xs uppercase tracking-[0.3em] mb-3 font-light">
          The Problem
        </h4>
        <p className="text-white/60 text-sm leading-relaxed font-light">{problem}</p>
      </div>

      <div>
        <h4 className="text-orange-400 text-xs uppercase tracking-[0.3em] mb-4 font-light">
          Results
        </h4>
        <ul className="space-y-3">
          {results.map((result, i) => (
            <li key={i} className="text-white/60 text-sm flex items-start font-light">
              <span className="text-orange-400 mr-3 mt-1">•</span>
              {result}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}