import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

const PlaygroundSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      setMousePos({
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height,
      });
    };

    const el = containerRef.current;
    if (el) {
      el.addEventListener("mousemove", handleMouseMove);
      return () => el.removeEventListener("mousemove", handleMouseMove);
    }
  }, []);

  const letters = "EXPERIMENT".split("");

  return (
    <section ref={ref} className="section-padding border-t-3 border-foreground overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <div className="sticker sticker-blue rotate-1 mb-4">PLAYGROUND</div>
          <h2 className="font-display text-5xl md:text-7xl font-extrabold text-foreground uppercase tracking-tighter">
            CREATIVE <span className="text-brutal-green">LAB</span>
          </h2>
        </motion.div>

        <div
          ref={containerRef}
          className="relative h-[50vh] md:h-[70vh] flex items-center justify-center cursor-crosshair border-3 border-foreground overflow-hidden bg-foreground"
        >
          <div className="flex">
            {letters.map((letter, i) => {
              const offsetX = (mousePos.x - 0.5) * (i - letters.length / 2) * 20;
              const offsetY = (mousePos.y - 0.5) * 30;
              const scale = 1 + Math.abs(mousePos.x - 0.5) * 0.3;

              return (
                <motion.span
                  key={i}
                  animate={{
                    x: offsetX,
                    y: offsetY,
                    scale,
                    rotateZ: (mousePos.x - 0.5) * 10 * (i % 2 === 0 ? 1 : -1),
                  }}
                  transition={{ type: "spring", stiffness: 120, damping: 12 }}
                  className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-extrabold text-background/10 select-none uppercase"
                  style={{
                    textShadow:
                      mousePos.x > 0.3 && mousePos.x < 0.7
                        ? `${(mousePos.x - 0.5) * 20}px ${(mousePos.y - 0.5) * 20}px 0px hsl(80 100% 45% / 0.6), ${(mousePos.x - 0.5) * -15}px ${(mousePos.y - 0.5) * -15}px 0px hsl(10 90% 55% / 0.4)`
                        : "none",
                  }}
                >
                  {letter}
                </motion.span>
              );
            })}
          </div>

          {/* Floating brutal shapes */}
          <motion.div
            animate={{
              x: (mousePos.x - 0.5) * -120,
              y: (mousePos.y - 0.5) * -120,
              rotate: mousePos.x * 90,
            }}
            transition={{ type: "spring", stiffness: 40, damping: 20 }}
            className="absolute w-24 h-24 border-3 border-brutal-green rotate-45"
          />
          <motion.div
            animate={{
              x: (mousePos.x - 0.5) * 80,
              y: (mousePos.y - 0.5) * 80,
            }}
            transition={{ type: "spring", stiffness: 60, damping: 20 }}
            className="absolute w-6 h-6 bg-brutal-red"
          />
          <motion.div
            animate={{
              x: (mousePos.x - 0.5) * -60,
              y: (mousePos.y - 0.5) * 60,
            }}
            transition={{ type: "spring", stiffness: 80, damping: 15 }}
            className="absolute w-4 h-4 rounded-full bg-brutal-blue"
          />

          <div className="absolute bottom-4 left-4 sticker sticker-green -rotate-3">
            MOVE YOUR CURSOR
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlaygroundSection;
