"use client";
import { useRef, useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section 
      id="iletisim" 
      className="snap-section min-h-screen w-full bg-[#0a0a0a] flex flex-col justify-center items-center relative z-0 overflow-hidden px-4"
    >
      {/* Arka Plan Lava/Glow Etkisi */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="relative z-10 flex flex-col items-center text-center"
      >
        <h2 className="text-5xl md:text-8xl font-black tracking-tighter text-white mb-12 uppercase">
          BİR FİKRİN Mİ VAR?
        </h2>
        
        <MagneticButton>
          <InteractiveContactButton />
        </MagneticButton>
      </motion.div>
    </section>
  );
}

function InteractiveContactButton() {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <a 
      href="mailto:mail@site.com"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative overflow-hidden inline-flex items-center justify-center w-52 h-52 md:w-64 md:h-64 rounded-full bg-white text-black font-bold text-xl uppercase shadow-[0_0_60px_rgba(255,255,255,0.1)] transition-transform duration-500 hover:scale-105"
    >
      <LavaLampEffect />
      <span className="relative z-10 mix-blend-difference text-white">
        <ScrambleText text="KONUŞALIM" trigger={isHovered} />
      </span>
      <div className="absolute inset-0 rounded-full border border-white/40 shadow-[inset_0_0_40px_rgba(255,255,255,0.3)] pointer-events-none z-20"></div>
    </a>
  );
}

function ScrambleText({ text, trigger }: { text: string; trigger: boolean }) {
  const chars = "!@#$%^&*0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const getRandomChar = useCallback(() => chars[Math.floor(Math.random() * chars.length)], [chars]);

  const [displayText, setDisplayText] = useState(text);

  // 1. EFEKT: IDLE FLICKER & INITIAL SCRAMBLE
  useEffect(() => {
    if (trigger) return;

    let timeoutId: NodeJS.Timeout;

    const flicker = (isFirstRun: boolean) => {
      // İlk çalışmada anında, sonrasında 1-3sn arası rastgele süre
      const delay = isFirstRun ? 0 : Math.random() * 500 + 500;
      
      timeoutId = setTimeout(() => {
        setDisplayText((current) => {
          const arr = current.split("");
          // İlk çalışmada tümünü şifrele, sonraki turlarda 2-4 karakter
          const changeCount = isFirstRun ? text.length : Math.floor(Math.random() * 3) + 2;
          
          for (let i = 0; i < changeCount; i++) {
            const index = isFirstRun ? i : Math.floor(Math.random() * text.length);
            arr[index] = getRandomChar();
          }
          return arr.join("");
        });
        flicker(false);
      }, delay);
    };

    flicker(true);
    return () => clearTimeout(timeoutId);
  }, [trigger, text.length, getRandomChar]);

  // 2. EFEKT: HOVER RESOLVE
  useEffect(() => {
    if (!trigger) return;

    let iteration = 0;
    const interval = setInterval(() => {
      setDisplayText(() =>
        text
          .split("")
          .map((letter, index) => {
            if (index < iteration) return text[index];
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("")
      );

      if (iteration >= text.length) clearInterval(interval);
      iteration += 1 / 3;
    }, 30);

    return () => clearInterval(interval);
  }, [trigger, text, chars]);

  return <span className="font-mono tracking-[0.2em]">{displayText}</span>;
}

function LavaLampEffect() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      <motion.div 
        className="absolute top-[-15%] left-[-15%] w-[80%] h-[80%] rounded-full bg-purple-600 blur-3xl opacity-60" 
        animate={{ x: [0, 40, 0], y: [0, 30, 0], scale: [1, 1.1, 1] }} 
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }} 
      />
      <motion.div 
        className="absolute bottom-[-15%] right-[-15%] w-[80%] h-[80%] rounded-full bg-orange-500 blur-3xl opacity-60" 
        animate={{ x: [0, -30, 0], y: [0, -40, 0], scale: [1, 1.2, 1] }} 
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }} 
      />
    </div>
  );
}

function MagneticButton({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  return (
    <motion.div
      ref={ref}
      onMouseMove={(e) => {
        if (!ref.current) return;
        const { left, top, width, height } = ref.current.getBoundingClientRect();
        setPos({ x: e.clientX - (left + width / 2), y: e.clientY - (top + height / 2) });
      }}
      onMouseLeave={() => setPos({ x: 0, y: 0 })}
      animate={{ x: pos.x * 0.35, y: pos.y * 0.35 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
    >
      {children}
    </motion.div>
  );
}