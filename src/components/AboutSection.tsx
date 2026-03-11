import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const timeline = [
  { year: "2025", event: "2025 – Present\n\nUX/UI Designer — Elint Systems\nDesigning enterprise dashboards, IoT monitoring platforms, and modern web interfaces for industrial solutions.", color: "bg-brutal-green" },
  { year: "2024", event: "2024 – 2025\n\nUX/UI Designer — Birth Marque\nWorked on branding-focused websites and digital platforms, improving user experience and interface clarity.", color: "bg-brutal-blue" },
  { year: "2024", event: "2024 (Mar – May)\n\nUX/UI Designer Intern — PetEye\nDesigned user flows and interface concepts for a pet-commerce platform, focusing on usability and product discovery.", color: "bg-brutal-red" },
  { year: "2024", event: "2024 (Jan – Mar)\n\nUX/UI Designer — Flysol Cloud Technologies (Freelance)\nCreated UI concepts and digital product interfaces for client-based projects", color: "bg-brutal-green" },
];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} className="section-padding border-t-3 border-foreground grid-lines">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="p-6 md:p-10 border-3 border-foreground"
          >
            <div className="sticker sticker-red -rotate-1 mb-6">ABOUT</div>
            <h2 className="font-display text-4xl md:text-6xl font-extrabold text-foreground uppercase tracking-tighter mb-8 leading-[0.9]">
              NOT A DESIGNER
              <br />
              WHO LEARNED
              <br />
              <span className="bg-brutal-green text-foreground px-2 inline-block rotate-1">STRATEGY</span>
            </h2>
            <div className="space-y-4 text-sm leading-relaxed text-muted-foreground max-w-lg">
              <p>
                A strategist who designs. The distinction matters. I don't start with
                mood boards — I start with market gaps, audience psychology, and competitive
                positioning.
              </p>
              <p>
                Design is my execution layer. Strategy is my foundation. The result is
                brands that don't just look right — they work right.
              </p>
              <p className="font-bold text-foreground">
                Brand is infrastructure, not decoration.
              </p>
            </div>
          </motion.div>

          {/* Right: timeline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="p-6 md:p-10 border-3 border-foreground border-t-0 lg:border-t-3 lg:border-l-0"
          >
            <span className="font-mono text-xs tracking-widest text-muted-foreground block mb-8">
              [ TIMELINE ]
            </span>
            <div className="space-y-0">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                  className="flex gap-4 border-b-2 border-foreground py-4 group hover:bg-foreground transition-colors duration-150 px-2 -mx-2"
                >
                  <div className={`w-16 h-8 ${item.color} brutal-border flex items-center justify-center flex-shrink-0`}>
                    <span className="font-mono text-xs font-bold text-foreground">{item.year}</span>
                  </div>
                  <p className="text-sm text-muted-foreground group-hover:text-background transition-colors leading-relaxed whitespace-pre-line">
                    {item.event}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
