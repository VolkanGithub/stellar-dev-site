"use client"; 
import { motion, useMotionValue, useTransform } from "framer-motion";

export default function Hero() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-300, 300], [10, -10]);
  const rotateY = useTransform(x, [-300, 300], [-10, 10]);

  return (
    <section 
      id="hero"
      className="snap-section h-screen w-full flex items-center justify-center perspective-1000 overflow-hidden"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - (rect.left + rect.width / 2));
        y.set(e.clientY - (rect.top + rect.height / 2));
      }}
      onMouseLeave={() => { x.set(0); y.set(0); }} 
    >
      <motion.div style={{ rotateX, rotateY }} className="flex flex-col items-center text-center">
        <h1 className="text-[12vw] font-black tracking-tighter leading-tight text-white select-none">
          FULLSTACK <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-600">DEVELOPER</span>
        </h1>
      </motion.div>
    </section>
  );
}