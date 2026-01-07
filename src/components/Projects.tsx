"use client";
import { useRef, useState } from "react";
import { motion } from "framer-motion";

const projects = [
  // 'size' özellikleri artık kullanılmıyor ama veri yapısını bozmamak için silmedim.
  { id: 1, title: "E-Ticaret Devrimi", category: "Next.js / Stripe", size: "large" },
  { id: 2, title: "Yapay Zeka Asistanı", category: "OpenAI / React", size: "small" },
  { id: 3, title: "Finans Dashboard", category: "TypeScript / Tailwind", size: "small" },
  { id: 4, title: "3D Portfolio", category: "Three.js / Fiber", size: "medium" },
];

export default function Projects() {
  return (
    <section id="projeler" className="snap-section min-h-screen w-full pt-32 pb-24 px-4 md:px-24 bg-[#0a0a0a] relative z-0">
      <div className="max-w-7xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-white tracking-tighter mb-12 uppercase"
        >
          Seçilmiş İşler
        </motion.h2>
        
        {/* Grid yapısı aynı, sadece kartların içindeki büyüme şartı kalktı */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px]">
          {projects.map((project, i) => (
            // DEĞİŞİKLİK: className içindeki (project.size === "large" ? "..." : "") şartı kaldırıldı.
            // Artık hepsi standart boyutta.
            <SpotlightCard key={project.id} className="">
               <div className="h-full flex flex-col justify-between p-8 relative z-10">
                  <span className="text-white/20 font-mono text-xs">0{i + 1}</span>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1 uppercase">{project.title}</h3>
                    <p className="text-gray-400 text-xs font-mono uppercase tracking-widest">{project.category}</p>
                  </div>
               </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}

// SpotlightCard bileşenine hiç dokunulmadı.
function SpotlightCard({ children, className = "" }: { children: React.ReactNode, className?: string }) {
  const divRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  return (
    <motion.div
      ref={divRef}
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      onMouseMove={(e) => {
        const rect = divRef.current!.getBoundingClientRect();
        setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
      }}
      className={`relative rounded-3xl border border-white/10 bg-white/5 overflow-hidden group hover:border-white/30 transition-colors duration-500 ${className}`}
    >
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(255,255,255,0.08), transparent 40%)` }}
      />
      {children}
    </motion.div>
  );
}