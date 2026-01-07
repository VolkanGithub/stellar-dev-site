"use client";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";

export default function Navbar() {
  const navItems = [
    { name: "ANA SAYFA", id: "hero" },
    { name: "PROJELER", id: "projeler" },
    { name: "HAKKIMDA", id: "hakkimda" },
    { name: "İLETİŞİM", id: "iletisim" },
  ];
  
  const [hovered, setHovered] = useState<string | null>(null);
  const [visible, setVisible] = useState(true);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious();
    if (previous !== undefined && latest > previous && latest > 150) {
      setVisible(false);
    } else {
      setVisible(true);
    }
  });

  return (
    <motion.nav 
      animate={{ y: visible ? 0 : -100 }}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="fixed top-6 left-0 right-0 mx-auto w-fit z-[9999] flex justify-center items-center px-6 py-4 bg-[#0a0a0a]/90 backdrop-blur-xl border border-white/10 rounded-full shadow-2xl"
    >
      <div className="flex gap-6 md:gap-10"> 
        {navItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            onMouseEnter={() => setHovered(item.id)}
            onMouseLeave={() => setHovered(null)}
            className="relative px-3 py-1 md:px-4 md:py-2 text-[10px] md:text-sm font-medium tracking-widest text-gray-400 hover:text-white transition-colors duration-200 uppercase"
          >
            {hovered === item.id && (
              <motion.span
                layoutId="nav-hover"
                className="absolute inset-0 bg-white/10 rounded-full -z-10"
              />
            )}
            {item.name}
          </a>
        ))}
      </div>
    </motion.nav>
  );
}