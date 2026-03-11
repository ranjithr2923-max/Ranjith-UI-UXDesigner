import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import {
  Search,
  Users,
  Brain,
  Database,
  Layout,
  MessageSquare,
  Layers,
  CheckCircle,
  Code2,
  Rocket,
} from "lucide-react";

const steps = [
  { icon: Search, label: "Problem Discovery", accent: "var(--accent-green)" },
  { icon: Users, label: "User Research", accent: "var(--accent-blue)" },
  { icon: Brain, label: "AI Opportunity Mapping", accent: "var(--accent-red)" },
  { icon: Database, label: "Data Strategy", accent: "var(--accent-green)" },
  { icon: Layout, label: "UX Design & Wireframing", accent: "var(--accent-blue)" },
  { icon: MessageSquare, label: "AI Interaction Design", accent: "var(--accent-red)" },
  { icon: Layers, label: "Prototyping", accent: "var(--accent-green)" },
  { icon: CheckCircle, label: "Testing & Validation", accent: "var(--accent-blue)" },
  { icon: Code2, label: "Developer Handoff", accent: "var(--accent-red)" },
  { icon: Rocket, label: "Product Launch", accent: "var(--accent-green)" },
];

const WorkflowSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [activeStep, setActiveStep] = useState(-1);
  const [loopKey, setLoopKey] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    setActiveStep(-1);
    setLoopKey((k) => k + 1);

    const timers: NodeJS.Timeout[] = [];
    const runSequence = () => {
      steps.forEach((_, i) => {
        timers.push(
          setTimeout(() => setActiveStep(i), (i + 1) * 600)
        );
      });
      // Reset and loop
      timers.push(
        setTimeout(() => {
          setActiveStep(-1);
          setTimeout(runSequence, 800);
        }, (steps.length + 1) * 600 + 2000)
      );
    };
    runSequence();
    return () => timers.forEach(clearTimeout);
  }, [isInView]);

  return (
    <section
      id="workflow"
      ref={sectionRef}
      className="section-padding border-t-3 border-foreground overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="sticker sticker-green -rotate-1 mb-6">PROCESS</div>
          <h2 className="font-display text-5xl md:text-7xl lg:text-8xl font-extrabold text-foreground uppercase tracking-tighter leading-[0.85]">
            MY<br />
            <span className="text-brutal-blue">WORKFLOW</span>.
          </h2>
          <p className="mt-4 font-mono text-xs tracking-wider text-muted-foreground max-w-md">
            A SYSTEMATIC AI PRODUCT DESIGN PROCESS — FROM DISCOVERY TO LAUNCH.
          </p>
        </motion.div>

        {/* Workflow container */}
        <div className="relative">
          {/* Scrollable row */}
          <div className="flex gap-0 overflow-x-auto pb-4 scrollbar-hide">
            {steps.map((step, i) => {
              const Icon = step.icon;
              const isActive = i <= activeStep;
              const isCurrent = i === activeStep;

              return (
                <div key={`${loopKey}-${i}`} className="flex items-center flex-shrink-0">
                  {/* Step card */}
                  <motion.div
                    initial={{ opacity: 0, y: 20, scale: 0.9 }}
                    animate={
                      isActive
                        ? { opacity: 1, y: 0, scale: 1 }
                        : { opacity: 0.25, y: 10, scale: 0.95 }
                    }
                    transition={{
                      duration: 0.5,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="relative w-[140px] md:w-[160px]"
                  >
                    {/* Card */}
                    <div
                      className={`
                        brutal-border p-4 md:p-5 transition-all duration-500
                        ${isCurrent
                          ? "bg-foreground text-background brutal-shadow-green -translate-y-2"
                          : isActive
                            ? "bg-card text-foreground"
                            : "bg-card/50 text-muted-foreground"
                        }
                      `}
                    >
                      {/* Step number */}
                      <span className="font-mono text-[10px] tracking-widest block mb-3 opacity-60">
                        [{String(i + 1).padStart(2, "0")}]
                      </span>

                      {/* Icon */}
                      <motion.div
                        animate={
                          isCurrent
                            ? { rotate: [0, -8, 8, 0], scale: [1, 1.15, 1] }
                            : { rotate: 0, scale: 1 }
                        }
                        transition={{ duration: 0.6, ease: "easeInOut" }}
                        className="mb-3"
                      >
                        <Icon
                          size={22}
                          strokeWidth={2.5}
                          className={`transition-colors duration-300 ${
                            isCurrent ? "text-brutal-green" : ""
                          }`}
                        />
                      </motion.div>

                      {/* Label */}
                      <p className="font-display text-[11px] md:text-xs font-bold uppercase tracking-tight leading-tight">
                        {step.label}
                      </p>

                      {/* Active glow dot */}
                      {isCurrent && (
                        <motion.div
                          layoutId="activeDot"
                          className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-brutal-green border-2 border-foreground"
                          initial={{ scale: 0 }}
                          animate={{ scale: [1, 1.3, 1] }}
                          transition={{ repeat: Infinity, duration: 1.2 }}
                        />
                      )}
                    </div>
                  </motion.div>

                  {/* Connector line */}
                  {i < steps.length - 1 && (
                    <div className="w-6 md:w-8 flex items-center justify-center flex-shrink-0">
                      <motion.div
                        className="h-[3px] w-full"
                        initial={{ scaleX: 0 }}
                        animate={
                          i < activeStep
                            ? { scaleX: 1, backgroundColor: "hsl(80 100% 45%)" }
                            : { scaleX: 0.3, backgroundColor: "hsl(var(--muted))" }
                        }
                        transition={{ duration: 0.4, ease: "easeOut" }}
                        style={{ originX: 0 }}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Progress bar at bottom */}
          <div className="mt-8 h-[3px] bg-muted brutal-border border-x-0 border-b-0 relative overflow-hidden">
            <motion.div
              className="absolute inset-y-0 left-0 bg-brutal-green"
              animate={{
                width: activeStep >= 0 ? `${((activeStep + 1) / steps.length) * 100}%` : "0%",
              }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
          </div>
          <div className="flex justify-between mt-2">
            <span className="font-mono text-[10px] tracking-widest text-muted-foreground">
              START
            </span>
            <span className="font-mono text-[10px] tracking-widest text-muted-foreground">
              LAUNCH →
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkflowSection;
