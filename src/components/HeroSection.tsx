import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const HeroSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-center section-padding pt-24 grid-lines overflow-hidden">
      
      {/* Floating shapes */}
      <motion.div
        animate={{
          x: mousePos.x * 0.02 - 20,
          y: mousePos.y * 0.02 - 20,
          rotate: mousePos.x * 0.01
        }}
        transition={{ type: "spring", stiffness: 50, damping: 20 }}
        className="absolute top-20 right-12 w-24 h-24 bg-brutal-green brutal-border rotate-12 hidden md:block" />
      
      <motion.div
        animate={{
          x: mousePos.x * -0.015,
          y: mousePos.y * -0.015,
          rotate: -mousePos.x * 0.008
        }}
        transition={{ type: "spring", stiffness: 40, damping: 20 }}
        className="absolute bottom-32 left-8 w-16 h-16 bg-brutal-blue brutal-border -rotate-6 hidden md:block" />
      
      <motion.div
        animate={{
          x: mousePos.x * 0.01,
          y: mousePos.y * 0.01
        }}
        transition={{ type: "spring", stiffness: 60, damping: 20 }}
        className="absolute top-40 left-1/3 w-12 h-12 rounded-full bg-brutal-red brutal-border hidden md:block" />
      

      {/* Sticker labels */}
      <div className="absolute top-28 right-8 md:right-24 sticker sticker-green rotate-3 z-10">
        AI-NATIVE ★
      </div>
      <div className="absolute bottom-24 right-12 md:right-40 sticker sticker-red -rotate-2 z-10">
        EST. 2016
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-6">
          
          <span className="font-mono text-xs tracking-widest uppercase text-muted-foreground">[UI/UX DESIGNER & BRAND EXPERIENCE DESIGNER ]

          </span>
        </motion.div>

        <div className="overflow-hidden mb-2">
          <motion.h1
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="font-display text-[12vw] sm:text-[10vw] md:text-[9vw] lg:text-[8vw] font-extrabold leading-[0.85] tracking-tighter text-foreground uppercase">
            
            BRANDS
          </motion.h1>
        </div>
        <div className="overflow-hidden mb-2">
          <motion.h1
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="font-display text-[12vw] sm:text-[10vw] md:text-[9vw] lg:text-[8vw] font-extrabold leading-[0.85] tracking-tighter text-foreground uppercase">
            
            SHOULD <span className="inline-block bg-brutal-green text-foreground px-2 -rotate-1">NOT</span>
          </motion.h1>
        </div>
        <div className="overflow-hidden mb-8">
          <motion.h1
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
            className="font-display text-[12vw] sm:text-[10vw] md:text-[9vw] lg:text-[8vw] font-extrabold leading-[0.85] tracking-tighter uppercase">
            
            BE{" "}
            <span className="text-brutal-red glitch-text" data-text="BORING.">
              BORING.
            </span>
          </motion.h1>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col lg:flex-row items-start gap-8">
          
          <p className="font-mono text-xs tracking-wider text-muted-foreground uppercase max-w-xs">
            Brand Strategy • Identity Systems • Digital Experience • AI-Augmented Design
          </p>

          {/* Hero Portrait */}
          <motion.div
            className="w-full max-w-sm aspect-[3/4] brutal-border overflow-hidden relative group cursor-none"
            whileHover={{ rotate: -2, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = e.clientX - rect.left;
              const y = e.clientY - rect.top;
              const cursorEl = e.currentTarget.querySelector('.custom-cursor') as HTMLElement;
              if (cursorEl) {
                cursorEl.style.left = `${x}px`;
                cursorEl.style.top = `${y}px`;
              }
            }}>
            
            <motion.img
              src="/lovable-uploads/hero-portrait.jpeg"
              alt="Portrait"
              className="w-full h-full object-cover"
              whileHover={{ scale: 1.08 }}
              transition={{ duration: 0.5 }} />
            
            {/* Custom cursor follower */}
            <div className="custom-cursor pointer-events-none absolute w-20 h-20 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-20">
              <div className="w-full h-full rounded-full border-2 border-brutal-green bg-brutal-green/20 flex items-center justify-center animate-spin" style={{ animationDuration: '3s' }}>
                <span className="font-mono text-[8px] font-bold tracking-widest text-foreground uppercase animate-none">RANJITH ★</span>
              </div>
            </div>
            {/* Glitch overlay on hover */}
            <div className="absolute inset-0 bg-brutal-green/10 opacity-0 group-hover:opacity-100 mix-blend-overlay transition-opacity duration-300" />
            <div className="absolute top-3 right-3 sticker sticker-green -rotate-3 text-[9px]">DESIGNER ★</div>
          </motion.div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="mt-10">
          
          <a
            href="#case-studies"
            className="group inline-flex items-center gap-3 bg-foreground text-background px-8 py-4 text-sm font-bold tracking-wider uppercase brutal-border hover:bg-brutal-green hover:text-foreground transition-all duration-200 hover:translate-x-[-3px] hover:translate-y-[-3px] hover:shadow-[9px_9px_0px_hsl(0_0%_5%)]">
            
            VIEW CASE STUDIES
            <motion.span
              className="inline-block text-lg"
              animate={{ x: [0, 6, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}>
              
              →
            </motion.span>
          </a>
        </motion.div>
      </div>

      {/* Marquee strip */}
      <div className="absolute bottom-0 left-0 right-0 bg-foreground py-3 overflow-hidden">
        <div className="marquee-brutal whitespace-nowrap">
          <span className="font-display text-sm font-bold tracking-[0.3em] text-background uppercase">
            STRATEGY • IDENTITY • DIGITAL • BRANDING • AI-NATIVE • EXPERIMENTAL • BOLD • 
            STRATEGY • IDENTITY • DIGITAL • BRANDING • AI-NATIVE • EXPERIMENTAL • BOLD • 
          </span>
        </div>
      </div>
    </section>);

};

export default HeroSection;