import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const statements = [
  { text: "STRATEGY BEFORE AESTHETICS", highlight: false, color: "" },
  { text: "BORING BRANDS DIE FIRST", highlight: true, color: "bg-brutal-red" },
  { text: "DESIGN IS INFRASTRUCTURE", highlight: false, color: "" },
  { text: "AI IS A TOOL NOT A BRAIN", highlight: true, color: "bg-brutal-green" },
  { text: "POSITIONING > DECORATION", highlight: false, color: "" },
  { text: "SYSTEMS OVER SHOTS", highlight: true, color: "bg-brutal-blue" },
  { text: "MAKE THEM FEEL SOMETHING", highlight: false, color: "" },
  { text: "CONTROLLED CHAOS", highlight: true, color: "bg-brutal-green" },
];

const PhilosophySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <section id="manifesto" ref={ref} className="section-padding overflow-hidden border-t-3 border-foreground">
      <div className="max-w-7xl mx-auto mb-12">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-8"
        >
          <div className="sticker sticker-green rotate-1">MANIFESTO</div>
          <div className="w-16 h-0.5 bg-foreground" />
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="font-display text-5xl md:text-7xl lg:text-8xl font-extrabold text-foreground uppercase tracking-tighter"
        >
          WALL OF <span className="text-brutal-red">TRUTH</span>
        </motion.h2>
      </div>

      <motion.div style={{ x }} className="flex flex-col gap-4">
        {statements.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: i % 2 === 0 ? -60 : 60, rotate: i % 2 === 0 ? -2 : 2 }}
            animate={isInView ? { opacity: 1, x: 0, rotate: i % 2 === 0 ? -1 : 1 } : {}}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            className={`font-display text-3xl md:text-5xl lg:text-6xl font-extrabold uppercase tracking-tighter leading-none ${
              s.highlight
                ? `${s.color} text-foreground inline-block px-4 py-2 brutal-border w-fit`
                : "text-foreground/20"
            }`}
          >
            {s.text}
          </motion.div>
        ))}
      </motion.div>

      {/* 3-column breakdown */}
      <div className="max-w-7xl mx-auto mt-20 grid grid-cols-1 md:grid-cols-3 gap-0">
        {[
          { num: "01", title: "POSITIONING", desc: "I solve positioning problems. Every brand needs a place — not just a logo.", color: "border-brutal-green" },
          { num: "02", title: "SYSTEMS", desc: "I build scalable brand systems. Modular, consistent, alive across every touchpoint.", color: "border-brutal-blue" },
          { num: "03", title: "EMOTION", desc: "I design with emotional intention. Every choice calibrated to make people feel.", color: "border-brutal-red" },
        ].map((p, i) => (
          <motion.div
            key={p.num}
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
            className={`p-6 md:p-8 border-3 border-foreground ${i > 0 ? "md:border-l-0" : ""} group cursor-default hover:bg-foreground transition-colors duration-200`}
          >
            <span className={`font-mono text-xs tracking-widest text-muted-foreground group-hover:text-background block mb-4`}>
              [{p.num}]
            </span>
            <h3 className={`font-display text-2xl font-extrabold text-foreground uppercase mb-3 group-hover:text-brutal-green transition-colors border-b-4 ${p.color} pb-2 w-fit`}>
              {p.title}
            </h3>
            <p className="text-sm text-muted-foreground group-hover:text-background/70 transition-colors leading-relaxed">
              {p.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default PhilosophySection;
