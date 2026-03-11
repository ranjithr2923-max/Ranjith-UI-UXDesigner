import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import {
  Layers,
  Sparkles,
  MousePointerClick,
  LayoutDashboard,
  Lightbulb,
  CheckCircle2,
} from "lucide-react";

/* ── animation phases ── */
const PHASE_DURATION = 2400;
const PHASES = [
  "workspace",
  "ai-assist",
  "generate",
  "refine",
  "polish",
] as const;

type Phase = (typeof PHASES)[number];

/* ── wireframe blocks (rough → polished) ── */
const wireframeBlocks = [
  { id: "nav", rough: { x: 0, y: 0, w: "100%", h: 18 }, label: "NAV" },
  { id: "hero", rough: { x: 0, y: 24, w: "100%", h: 48 }, label: "HERO" },
  { id: "card1", rough: { x: 0, y: 78, w: "48%", h: 40 }, label: "CARD" },
  { id: "card2", rough: { x: "52%", y: 78, w: "48%", h: 40 }, label: "CARD" },
  { id: "cta", rough: { x: 0, y: 124, w: "100%", h: 24 }, label: "CTA" },
];

/* ── AI suggestion bubbles ── */
const aiSuggestions = [
  { text: "Improve contrast ratio", delay: 0.2, icon: Lightbulb },
  { text: "Add micro-interaction", delay: 0.6, icon: Sparkles },
  { text: "Optimize layout grid", delay: 1.0, icon: LayoutDashboard },
];

const HumanAISection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [phase, setPhase] = useState<Phase>("workspace");
  const [phaseIndex, setPhaseIndex] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    setPhaseIndex(0);
    setPhase("workspace");

    const interval = setInterval(() => {
      setPhaseIndex((prev) => {
        const next = (prev + 1) % PHASES.length;
        setPhase(PHASES[next]);
        return next;
      });
    }, PHASE_DURATION);

    return () => clearInterval(interval);
  }, [isInView]);

  const phaseGte = (p: Phase) => PHASES.indexOf(phase) >= PHASES.indexOf(p);

  return (
    <section
      id="human-ai"
      ref={ref}
      className="section-padding border-t-3 border-foreground overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="sticker sticker-red rotate-2 mb-6">EXPERIMENT</div>
          <h2 className="font-display text-5xl md:text-7xl lg:text-8xl font-extrabold text-foreground uppercase tracking-tighter leading-[0.85]">
            DESIGNER<br />
            <span className="text-brutal-blue">×</span>{" "}
            <span className="bg-brutal-green text-foreground px-3 inline-block -rotate-1">
              AI
            </span>
          </h2>
          <p className="mt-4 font-mono text-xs tracking-wider text-muted-foreground max-w-md uppercase">
            Watch how human creativity and AI collaborate to build smarter products.
          </p>
        </motion.div>

        {/* Main canvas */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="brutal-border bg-foreground relative"
        >
          {/* Phase indicator */}
          <div className="flex border-b-3 border-foreground">
            {PHASES.map((p, i) => (
              <button
                key={p}
                onClick={() => {
                  setPhase(p);
                  setPhaseIndex(i);
                }}
                className={`flex-1 px-2 py-2.5 font-mono text-[9px] md:text-[10px] tracking-widest uppercase transition-all duration-300 border-r-3 border-foreground last:border-r-0 ${
                  phase === p
                    ? "bg-brutal-green text-foreground"
                    : phaseGte(p)
                    ? "bg-card text-foreground"
                    : "bg-foreground text-background/40"
                }`}
              >
                {p.replace("-", " ")}
              </button>
            ))}
          </div>

          {/* Canvas area */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] min-h-[420px]">
            {/* Design workspace */}
            <div className="relative p-6 md:p-10 bg-card/95">
              {/* Grid background */}
              <div className="absolute inset-0 grid-lines opacity-40 pointer-events-none" />

              {/* Laptop frame */}
              <div className="relative mx-auto max-w-[380px]">
                {/* Screen bezel */}
                <div className="brutal-border bg-background p-3 relative overflow-hidden">
                  {/* Screen content */}
                  <div className="relative h-[200px] overflow-hidden">
                    {/* Wireframe blocks */}
                    {wireframeBlocks.map((block, i) => (
                      <motion.div
                        key={block.id}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={
                          phaseGte("workspace")
                            ? {
                                opacity: 1,
                                scale: 1,
                                borderRadius: phaseGte("polish") ? 4 : 0,
                              }
                            : {}
                        }
                        transition={{ duration: 0.5, delay: i * 0.12 }}
                        className="absolute transition-all duration-700"
                        style={{
                          left: block.rough.x,
                          top: block.rough.y,
                          width: block.rough.w,
                          height: block.rough.h,
                        }}
                      >
                        <motion.div
                          className="w-full h-full flex items-center justify-center overflow-hidden"
                          animate={{
                            backgroundColor: phaseGte("polish")
                              ? block.id === "hero"
                                ? "hsl(220 100% 55% / 0.12)"
                                : block.id === "cta"
                                ? "hsl(80 100% 45% / 0.25)"
                                : "hsl(0 0% 5% / 0.04)"
                              : phaseGte("generate")
                              ? "hsl(0 0% 5% / 0.06)"
                              : "transparent",
                            borderWidth: phaseGte("polish") ? 1 : 2,
                            borderColor: phaseGte("polish")
                              ? "hsl(0 0% 5% / 0.08)"
                              : "hsl(0 0% 5% / 0.2)",
                            borderStyle: phaseGte("generate") ? "solid" : "dashed",
                          }}
                          transition={{ duration: 0.6 }}
                        >
                          {/* Wireframe label */}
                          <motion.span
                            className="font-mono text-[8px] tracking-widest text-muted-foreground"
                            animate={{
                              opacity: phaseGte("polish") ? 0 : 0.5,
                            }}
                            transition={{ duration: 0.4 }}
                          >
                            {block.label}
                          </motion.span>

                          {/* Polished content */}
                          <AnimatePresence>
                            {phaseGte("polish") && (
                              <motion.div
                                initial={{ opacity: 0, y: 6 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.5, delay: i * 0.08 }}
                                className="absolute inset-0 flex items-center justify-center"
                              >
                                {block.id === "nav" && (
                                  <div className="flex items-center justify-between w-full px-2">
                                    <div className="w-4 h-4 bg-brutal-green" />
                                    <div className="flex gap-2">
                                      {[1, 2, 3].map((n) => (
                                        <div
                                          key={n}
                                          className="w-6 h-1.5 bg-foreground/15 rounded-full"
                                        />
                                      ))}
                                    </div>
                                  </div>
                                )}
                                {block.id === "hero" && (
                                  <div className="text-center space-y-1.5">
                                    <div className="w-24 h-2 bg-foreground/20 mx-auto rounded-full" />
                                    <div className="w-16 h-1.5 bg-foreground/10 mx-auto rounded-full" />
                                    <div className="w-12 h-4 bg-brutal-blue/30 mx-auto mt-2 brutal-border border-foreground/10" />
                                  </div>
                                )}
                                {(block.id === "card1" || block.id === "card2") && (
                                  <div className="p-2 space-y-1.5 w-full">
                                    <div className="w-5 h-5 bg-brutal-green/20 brutal-border border-foreground/10" />
                                    <div className="w-3/4 h-1 bg-foreground/10 rounded-full" />
                                    <div className="w-1/2 h-1 bg-foreground/8 rounded-full" />
                                  </div>
                                )}
                                {block.id === "cta" && (
                                  <div className="flex items-center justify-center gap-3 w-full">
                                    <div className="px-4 py-1.5 bg-brutal-green text-foreground font-mono text-[7px] font-bold tracking-wider">
                                      GET STARTED
                                    </div>
                                    <div className="w-10 h-1 bg-foreground/10 rounded-full" />
                                  </div>
                                )}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </motion.div>
                      </motion.div>
                    ))}

                    {/* AI cursor / pointer */}
                    <AnimatePresence>
                      {(phase === "generate" || phase === "refine") && (
                        <motion.div
                          initial={{ opacity: 0, x: 50, y: 50 }}
                          animate={{
                            opacity: 1,
                            x: phase === "refine" ? [120, 80, 160] : [40, 180, 100],
                            y: phase === "refine" ? [60, 100, 40] : [30, 80, 120],
                          }}
                          exit={{ opacity: 0 }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                          className="absolute z-20 pointer-events-none"
                        >
                          <MousePointerClick
                            size={16}
                            className="text-brutal-blue drop-shadow-lg"
                          />
                          {/* Glow ring */}
                          <motion.div
                            className="absolute -inset-2 rounded-full"
                            animate={{
                              boxShadow: [
                                "0 0 8px 2px hsl(220 100% 55% / 0.3)",
                                "0 0 16px 4px hsl(220 100% 55% / 0.15)",
                                "0 0 8px 2px hsl(220 100% 55% / 0.3)",
                              ],
                            }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* "Generating" shimmer overlay */}
                    <AnimatePresence>
                      {phase === "generate" && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="absolute inset-0 pointer-events-none z-10"
                        >
                          <motion.div
                            className="absolute inset-0"
                            animate={{
                              background: [
                                "linear-gradient(90deg, transparent 0%, hsl(80 100% 45% / 0.06) 50%, transparent 100%)",
                                "linear-gradient(90deg, transparent 0%, hsl(220 100% 55% / 0.06) 50%, transparent 100%)",
                              ],
                              backgroundPosition: ["-200% 0", "200% 0"],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              ease: "linear",
                            }}
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Laptop base */}
                <div className="h-3 bg-muted brutal-border border-t-0 mx-6" />
                <div className="h-1.5 bg-muted/60 mx-12 border-x-2 border-b-2 border-foreground" />
              </div>

              {/* Floating design elements */}
              <AnimatePresence>
                {phaseGte("generate") && (
                  <>
                    {/* Floating UI card left */}
                    <motion.div
                      initial={{ opacity: 0, x: -20, y: 10 }}
                      animate={{ opacity: 1, x: 0, y: [0, -6, 0] }}
                      exit={{ opacity: 0 }}
                      transition={{
                        opacity: { duration: 0.5 },
                        y: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                      }}
                      className="absolute top-12 left-2 md:left-6 brutal-border bg-background p-2 shadow-lg hidden md:block"
                    >
                      <div className="flex items-center gap-1.5 mb-1">
                        <Layers size={10} className="text-brutal-blue" />
                        <span className="font-mono text-[7px] tracking-wider text-muted-foreground">
                          COMPONENTS
                        </span>
                      </div>
                      <div className="space-y-1">
                        {[1, 2, 3].map((n) => (
                          <div
                            key={n}
                            className="flex items-center gap-1"
                          >
                            <div className="w-3 h-3 bg-brutal-green/20 border border-foreground/10" />
                            <div className="w-10 h-1 bg-foreground/10 rounded-full" />
                          </div>
                        ))}
                      </div>
                    </motion.div>

                    {/* Floating chart right */}
                    <motion.div
                      initial={{ opacity: 0, x: 20, y: -10 }}
                      animate={{ opacity: 1, x: 0, y: [0, 8, 0] }}
                      exit={{ opacity: 0 }}
                      transition={{
                        opacity: { duration: 0.5, delay: 0.3 },
                        y: {
                          duration: 3.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: 0.5,
                        },
                      }}
                      className="absolute bottom-16 right-2 md:right-6 brutal-border bg-background p-2 shadow-lg hidden md:block"
                    >
                      <span className="font-mono text-[7px] tracking-wider text-muted-foreground block mb-1.5">
                        METRICS
                      </span>
                      <div className="flex items-end gap-0.5 h-6">
                        {[40, 65, 50, 80, 60, 90, 75].map((h, i) => (
                          <motion.div
                            key={i}
                            className="w-1.5 bg-brutal-blue/40 rounded-t-sm"
                            initial={{ height: 0 }}
                            animate={{ height: `${h}%` }}
                            transition={{ delay: 0.5 + i * 0.08, duration: 0.4 }}
                          />
                        ))}
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* AI Assistant panel */}
            <div className="border-t-3 lg:border-t-0 lg:border-l-3 border-foreground bg-foreground p-5 flex flex-col">
              <div className="flex items-center gap-2 mb-4">
                <motion.div
                  animate={
                    phaseGte("ai-assist")
                      ? {
                          boxShadow: [
                            "0 0 0px 0px hsl(80 100% 45% / 0)",
                            "0 0 12px 3px hsl(80 100% 45% / 0.4)",
                            "0 0 0px 0px hsl(80 100% 45% / 0)",
                          ],
                        }
                      : {}
                  }
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-6 h-6 bg-brutal-green flex items-center justify-center"
                >
                  <Sparkles size={12} className="text-foreground" />
                </motion.div>
                <span className="font-mono text-[10px] tracking-widest text-background/60 uppercase">
                  AI Assistant
                </span>
                <motion.div
                  animate={
                    phaseGte("ai-assist")
                      ? { opacity: [0.3, 1, 0.3] }
                      : { opacity: 0.3 }
                  }
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="w-1.5 h-1.5 rounded-full bg-brutal-green ml-auto"
                />
              </div>

              {/* AI suggestion bubbles */}
              <div className="space-y-3 flex-1">
                <AnimatePresence>
                  {phaseGte("ai-assist") &&
                    aiSuggestions.map((suggestion, i) => {
                      const Icon = suggestion.icon;
                      return (
                        <motion.div
                          key={suggestion.text}
                          initial={{ opacity: 0, x: 20, scale: 0.9 }}
                          animate={{ opacity: 1, x: 0, scale: 1 }}
                          exit={{ opacity: 0, x: -10 }}
                          transition={{
                            duration: 0.5,
                            delay: suggestion.delay,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="bg-background/8 border border-background/10 p-3 group"
                        >
                          <div className="flex items-start gap-2">
                            <motion.div
                              animate={
                                phaseGte("refine")
                                  ? {
                                      backgroundColor: [
                                        "hsl(80 100% 45% / 0.15)",
                                        "hsl(80 100% 45% / 0.3)",
                                        "hsl(80 100% 45% / 0.15)",
                                      ],
                                    }
                                  : {}
                              }
                              transition={{
                                duration: 2,
                                repeat: Infinity,
                                delay: i * 0.4,
                              }}
                              className="w-5 h-5 flex items-center justify-center flex-shrink-0 mt-0.5"
                            >
                              <Icon size={11} className="text-brutal-green" />
                            </motion.div>
                            <div>
                              <p className="font-mono text-[9px] text-background/70 leading-relaxed">
                                {suggestion.text}
                              </p>
                              <AnimatePresence>
                                {phaseGte("refine") && (
                                  <motion.div
                                    initial={{ opacity: 0, width: 0 }}
                                    animate={{ opacity: 1, width: "auto" }}
                                    transition={{ delay: 0.5 + i * 0.2 }}
                                    className="flex items-center gap-1 mt-1.5"
                                  >
                                    <CheckCircle2
                                      size={8}
                                      className="text-brutal-green"
                                    />
                                    <span className="font-mono text-[7px] text-brutal-green tracking-wider">
                                      APPLIED
                                    </span>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                </AnimatePresence>

                {/* Connection line animation */}
                <AnimatePresence>
                  {phaseGte("generate") && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="mt-auto pt-4"
                    >
                      <div className="flex items-center gap-2">
                        <motion.div
                          className="h-[2px] flex-1 bg-gradient-to-r from-brutal-green/50 to-brutal-blue/50"
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: 1.2 }}
                          style={{ originX: 0 }}
                        />
                        <motion.div
                          animate={{
                            scale: [1, 1.3, 1],
                            opacity: [0.5, 1, 0.5],
                          }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                          className="w-2 h-2 bg-brutal-green"
                        />
                      </div>
                      <p className="font-mono text-[8px] text-background/30 tracking-wider mt-2 uppercase">
                        {phase === "polish"
                          ? "✓ Design complete"
                          : phase === "refine"
                          ? "Refining layout..."
                          : "Generating assets..."}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Bottom status bar */}
          <div className="border-t-3 border-foreground bg-card px-4 py-2 flex items-center justify-between">
            <span className="font-mono text-[9px] tracking-widest text-muted-foreground uppercase">
              Human creativity × AI precision
            </span>
            <div className="flex items-center gap-2">
              <motion.div
                className="h-[3px] w-20 bg-muted overflow-hidden"
              >
                <motion.div
                  className="h-full bg-brutal-green"
                  animate={{
                    width: `${((phaseIndex + 1) / PHASES.length) * 100}%`,
                  }}
                  transition={{ duration: 0.5 }}
                />
              </motion.div>
              <span className="font-mono text-[9px] text-muted-foreground">
                {phaseIndex + 1}/{PHASES.length}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HumanAISection;
