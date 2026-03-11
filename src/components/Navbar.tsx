import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
{ label: "WORK", href: "#case-studies" },
{ label: "MANIFESTO", href: "#manifesto" },
{ label: "HUMAN×AI", href: "#human-ai" },
{ label: "ABOUT", href: "#about" },
{ label: "CONTACT", href: "#contact" },
{ label: "RESUME ↓", href: "#", isDownload: true }];



const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 md:px-8 py-4 transition-all duration-300 ${
        scrolled ? "bg-background border-b-3 border-foreground" : ""}`
        }>
        
        <a href="#" className="font-display text-xl font-extrabold tracking-tighter text-foreground">Ranjith

          <span className="inline-block w-3 h-3 bg-brutal-green ml-1 -mb-0.5" />
        </a>

        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) =>
          <a
            key={item.label}
            href={item.href}
            className="text-xs font-bold tracking-wider text-foreground px-3 py-2 border-2 border-transparent hover:border-foreground hover:bg-brutal-green transition-all duration-150">
            
              {item.label}
            </a>
          )}
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden brutal-border px-3 py-2 text-xs font-bold tracking-wider bg-brutal-green hover:bg-brutal-red transition-colors"
          aria-label="Toggle menu">
          
          {menuOpen ? "CLOSE" : "MENU"}
        </button>
      </motion.nav>

      <AnimatePresence>
        {menuOpen &&
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="fixed inset-0 z-40 bg-foreground flex flex-col items-start justify-center gap-4 p-8">
          
            {navItems.map((item, i) =>
          <motion.a
            key={item.label}
            href={item.href}
            onClick={() => setMenuOpen(false)}
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: i * 0.05 }}
            className="font-display text-5xl font-extrabold text-background hover:text-brutal-green transition-colors">
            
                {item.label}
              </motion.a>
          )}
          </motion.div>
        }
      </AnimatePresence>
    </>);

};

export default Navbar;