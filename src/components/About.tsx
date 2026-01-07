"use client";
import { motion } from "framer-motion";

const skills = ["React", "Next.js", "TypeScript", "Node.js", "Three.js", "Tailwind", "AWS", "Framer Motion"];

export default function About() {
  return (
    <section id="hakkimda" className="snap-section min-h-screen w-full bg-[#0a0a0a] relative flex flex-col items-center justify-center z-0 border-y border-white/5">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tighter uppercase">Kodun Arkasındaki Zihin</h2>
        <p className="text-gray-400 text-lg leading-relaxed mb-12 max-w-2xl mx-auto">
          Karmaşık problemleri estetik ve ölçeklenebilir çözümlere dönüştürüyorum. Minimalizm benim dilim.
        </p>
      </div>
      <div className="w-full bg-white/5 py-8 overflow-hidden relative rotate-[-2deg] border-y border-white/10">
        <motion.div 
          animate={{ x: "-50%" }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="flex gap-12 whitespace-nowrap"
        >
          {[...skills, ...skills, ...skills].map((skill, i) => (
            <span key={i} className="text-3xl font-black text-white/10 uppercase tracking-[0.2em]">{skill}</span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}