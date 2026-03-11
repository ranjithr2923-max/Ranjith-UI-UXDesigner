import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" ref={ref} className="border-t-3 border-foreground">
      {/* Main CTA */}
      <div className="section-padding bg-foreground">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}>
            
            <div className="sticker sticker-green -rotate-2 mb-8">GET IN TOUCH</div>

            <h2 className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-[10vw] font-extrabold text-background uppercase tracking-tighter leading-[0.85] mb-8">
              LET'S{" "}
              <span className="bg-brutal-red text-background px-3 inline-block rotate-1">BREAK</span>
              <br />
              BORING
              <br />
              <span className="text-brutal-green">BRANDS.</span>
            </h2>

            <p className="font-mono text-xs text-background/50 mb-10 max-w-md tracking-wider">
              AVAILABLE FOR BRAND STRATEGY, IDENTITY SYSTEMS, AND DIGITAL EXPERIENCE PROJECTS. SELECTIVE WITH PARTNERSHIPS — QUALITY OVER VOLUME.
            </p>

            <a
              href="mailto:ranjithr2329@gmail.com"
              className="group inline-flex items-center gap-4 bg-brutal-green text-foreground px-8 py-5 text-sm font-bold tracking-wider normal-case brutal-border hover:translate-x-[-3px] hover:translate-y-[-3px] hover:shadow-[9px_9px_0px_hsl(45_30%_96%)] transition-all duration-200">
              ranjithr2329@gmail.com
              <span className="w-3 h-3 bg-foreground group-hover:bg-brutal-red transition-colors" />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-4 md:px-8 py-4 bg-background border-t-3 border-foreground flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase">© 2026 RANJITH — ALL RIGHTS RESERVED

        </span>
        <div className="flex items-center gap-2">
          {["TWITTER", "DRIBBBLE", "LINKEDIN", "BEHANCE"].map((social) =>
          <a
            key={social}
            href="#"
            className="font-mono text-[10px] tracking-wider text-foreground border-2 border-foreground px-3 py-1 hover:bg-brutal-green transition-colors duration-150">
            
              {social}
            </a>
          )}
        </div>
      </div>
    </section>);

};

export default ContactSection;