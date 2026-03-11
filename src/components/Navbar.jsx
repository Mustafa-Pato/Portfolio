import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

const Navbar = () => {
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToSection = (id) => {
    setActive(id);
    setMobileOpen(false);

    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const section = document.getElementById(id);
    if (section) {
      window.scrollTo({
        top: section.offsetTop - 80,
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="fixed top-0 left-0 w-full z-50 transition-all duration-500"
        style={{
          background: scrolled
            ? "rgba(7, 11, 20, 0.85)"
            : "rgba(7, 11, 20, 0.4)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderBottom: scrolled
            ? "1px solid rgba(255,255,255,0.07)"
            : "1px solid transparent",
          boxShadow: scrolled ? "0 4px 40px rgba(0,0,0,0.4)" : "none",
        }}
      >
        {/* Top gradient line */}
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, #06b6d4 30%, #7c3aed 70%, transparent)",
            opacity: scrolled ? 1 : 0,
            transition: "opacity 0.5s",
          }}
        />

        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          {/* Logo */}
          <motion.button
            onClick={() => scrollToSection("home")}
            className="flex items-center gap-2 group"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {/* Logo mark */}
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black text-black shrink-0"
              style={{
                background: "linear-gradient(135deg, #22d3ee, #818cf8)",
              }}
            >
              MZ
            </div>
            <span
              className="text-lg md:text-xl font-extrabold tracking-tight"
              style={{
                background:
                  "linear-gradient(135deg, #ffffff 30%, #67e8f9 70%, #a78bfa 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Mustafa
              <span className="text-gray-500 font-normal text-sm ml-1.5 hidden sm:inline">
                / Data Analyst
              </span>
            </span>
          </motion.button>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => scrollToSection(link.id)}
                  className="relative px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-300 group"
                  style={{
                    color: active === link.id ? "#fff" : "rgba(156,163,175,1)",
                  }}
                >
                  {/* Active background */}
                  {active === link.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-lg"
                      style={{ background: "rgba(255,255,255,0.07)" }}
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}

                  {/* Hover state */}
                  <span className="absolute inset-0 rounded-lg bg-white/0 group-hover:bg-white/5 transition-colors duration-300" />

                  <span className="relative z-10">{link.label}</span>

                  {/* Active dot indicator */}
                  {active === link.id && (
                    <motion.span
                      layoutId="nav-dot"
                      className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
                      style={{
                        background: "linear-gradient(90deg, #22d3ee, #818cf8)",
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>

          {/* Right side — CV button + mobile hamburger */}
          <div className="flex items-center gap-3">
            <motion.a
              href="/Mustafa_Zain_Data_Analyst_CV.pdf"
              download
              className="hidden md:inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold text-black transition-all duration-300"
              style={{
                background: "linear-gradient(135deg, #22d3ee, #818cf8)",
              }}
              whileHover={{ scale: 1.05, y: -1 }}
              whileTap={{ scale: 0.97 }}
            >
              <span>↓</span> Download CV
            </motion.a>

            {/* Mobile menu toggle */}
            <button
              className="md:hidden flex flex-col justify-center items-center w-9 h-9 gap-1.5 rounded-lg border border-white/10 hover:border-cyan-400/30 transition-colors duration-300"
              style={{ background: "rgba(255,255,255,0.04)" }}
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              <motion.span
                className="block w-4 h-px bg-gray-400"
                animate={
                  mobileOpen ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }
                }
                transition={{ duration: 0.25 }}
              />
              <motion.span
                className="block w-4 h-px bg-gray-400"
                animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
                transition={{ duration: 0.2 }}
              />
              <motion.span
                className="block w-4 h-px bg-gray-400"
                animate={
                  mobileOpen ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }
                }
                transition={{ duration: 0.25 }}
              />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {/* Backdrop */}
            <div
              className="absolute inset-0"
              style={{
                background: "rgba(7,11,20,0.8)",
                backdropFilter: "blur(8px)",
              }}
              onClick={() => setMobileOpen(false)}
            />

            {/* Panel */}
            <motion.div
              className="absolute top-[72px] left-4 right-4 rounded-2xl border border-white/[0.08] overflow-hidden"
              style={{ background: "rgba(10,15,28,0.98)" }}
              initial={{ opacity: 0, y: -16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.97 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              {/* Panel top gradient line */}
              <div
                className="h-px w-full"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, #06b6d4 40%, #7c3aed 60%, transparent)",
                }}
              />

              <div className="p-4 space-y-1">
                {navLinks.map((link, i) => (
                  <motion.button
                    key={link.id}
                    onClick={() => scrollToSection(link.id)}
                    className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 group"
                    style={{
                      background:
                        active === link.id
                          ? "rgba(255,255,255,0.06)"
                          : "transparent",
                      color:
                        active === link.id ? "#fff" : "rgba(156,163,175,1)",
                    }}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className="text-xs font-mono"
                        style={{
                          color:
                            active === link.id ? "#22d3ee" : "rgba(75,85,99,1)",
                        }}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {link.label}
                    </span>
                    {active === link.id && (
                      <span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{
                          background:
                            "linear-gradient(90deg, #22d3ee, #818cf8)",
                        }}
                      />
                    )}
                  </motion.button>
                ))}

                {/* CV button in mobile */}
                <div className="pt-3 border-t border-white/[0.06]">
                  <a
                    href="/Mustafa_Zain_Data_Analyst_CV.pdf"
                    download
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-semibold text-black"
                    style={{
                      background: "linear-gradient(135deg, #22d3ee, #818cf8)",
                    }}
                    onClick={() => setMobileOpen(false)}
                  >
                    ↓ Download CV
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
