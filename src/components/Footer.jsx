import { motion } from "framer-motion";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navLinks = [
    { label: "Home", href: null },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Dashboard", href: "#dashboard" },
    { label: "Contact", href: "#contact" },
  ];

  const socialLinks = [
    {
      label: "your.email@example.com",
      href: "mailto:your.email@example.com",
      icon: "✉",
    },
    { label: "LinkedIn Profile", href: "https://linkedin.com", icon: "in" },
    { label: "GitHub Portfolio", href: "https://github.com", icon: "/" },
  ];

  return (
    <footer
      className="relative overflow-hidden border-t border-white/[0.06] px-6 pt-20 pb-10"
      style={{ background: "#070b14" }}
    >
      {/* Ambient glow orbs */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className="absolute -bottom-32 -left-32 w-[500px] h-[500px] rounded-full opacity-20 blur-[120px]"
          style={{
            background: "radial-gradient(circle, #06b6d4, transparent)",
          }}
        />
        <div
          className="absolute -bottom-20 right-0 w-[400px] h-[400px] rounded-full opacity-15 blur-[120px]"
          style={{
            background: "radial-gradient(circle, #7c3aed, transparent)",
          }}
        />
      </div>

      {/* Grid overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(6,182,212,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,0.8) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative max-w-7xl mx-auto">
        {/* Top gradient divider */}
        <div
          className="absolute -top-px left-0 right-0 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, #06b6d4 30%, #7c3aed 70%, transparent)",
          }}
        />

        <div className="grid md:grid-cols-3 gap-12 items-start">
          {/* Left — Brand */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="h-px w-6 bg-gradient-to-r from-cyan-400 to-transparent" />
              <span className="text-xs font-semibold tracking-[0.3em] uppercase text-cyan-400/60">
                Portfolio
              </span>
            </div>

            <h2
              className="text-3xl font-extrabold tracking-tight mb-1"
              style={{
                background:
                  "linear-gradient(135deg, #ffffff 30%, #67e8f9 60%, #a78bfa 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Mustafa
            </h2>
            <p className="text-sm font-semibold tracking-widest text-gray-500 uppercase mb-4">
              Data Analyst
            </p>

            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Transforming raw data into actionable insights through advanced
              analytics, automation, and business intelligence solutions.
            </p>

            {/* Scroll to top */}
            <motion.button
              onClick={scrollToTop}
              className="cursor-pointer mt-8 group flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-gray-500 hover:text-cyan-400 transition-colors duration-300"
              whileHover={{ y: -2 }}
            >
              <span
                className="flex items-center justify-center w-8 h-8 rounded-full border border-white/10 group-hover:border-cyan-400/40 transition-colors duration-300"
                style={{ background: "rgba(255,255,255,0.03)" }}
              >
                ↑
              </span>
              Back to top
            </motion.button>
          </motion.div>

          {/* Center — Quick Links */}
          <motion.div
            className="md:justify-self-center"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-xs font-semibold tracking-[0.3em] uppercase text-gray-500 mb-6">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {navLinks.map(({ label, href }, i) => (
                <motion.li
                  key={label}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.07, duration: 0.4 }}
                >
                  {href ? (
                    <a
                      href={href}
                      className="group flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors duration-300"
                    >
                      <span className="h-px w-0 group-hover:w-4 bg-gradient-to-r from-cyan-400 to-purple-500 transition-all duration-300" />
                      {label}
                    </a>
                  ) : (
                    <button
                      onClick={scrollToTop}
                      className="group flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors duration-300"
                    >
                      <span className="h-px w-0 group-hover:w-4 bg-gradient-to-r from-cyan-400 to-purple-500 transition-all duration-300" />
                      {label}
                    </button>
                  )}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Right — Connect */}
          <motion.div
            className="md:justify-self-end"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-xs font-semibold tracking-[0.3em] uppercase text-gray-500 mb-6">
              Connect
            </h3>
            <ul className="space-y-4">
              {socialLinks.map(({ label, href, icon }, i) => (
                <motion.li
                  key={label}
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.08, duration: 0.4 }}
                >
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 text-sm text-gray-400 hover:text-white transition-colors duration-300"
                  >
                    <span
                      className="flex items-center justify-center w-8 h-8 rounded-lg border border-white/10 group-hover:border-cyan-400/40 text-xs font-bold text-gray-500 group-hover:text-cyan-400 transition-all duration-300"
                      style={{
                        background: "rgba(255,255,255,0.03)",
                        fontFamily: "monospace",
                      }}
                    >
                      {icon}
                    </span>
                    <span className="group-hover:translate-x-0.5 transition-transform duration-300">
                      {label}
                    </span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          className="relative mt-16 pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          {/* Gradient hairline */}
          <div
            className="absolute top-0 left-0 right-0 h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(255,255,255,0.08) 50%, transparent)",
            }}
          />

          <p className="text-gray-600 text-xs tracking-wide">
            © {currentYear} Mustafa. All rights reserved.
          </p>

          <p className="text-gray-600 text-xs tracking-wide">
            Built with{" "}
            <span
              style={{
                background: "linear-gradient(90deg, #67e8f9, #a78bfa)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
              className="font-semibold"
            >
              React & Tailwind
            </span>
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
