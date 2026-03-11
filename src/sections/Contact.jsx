import { motion } from "framer-motion";

const contacts = [
  {
    label: "Email",
    value: "your.email@example.com",
    sub: "Drop me a message anytime",
    href: "mailto:your.email@example.com",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="w-6 h-6"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
        />
      </svg>
    ),
    gradient: "from-cyan-500/20 via-sky-600/10 to-cyan-500/5",
    border: "hover:border-cyan-400/50",
    glow: "hover:shadow-cyan-500/25",
    iconBg: "from-cyan-500 to-sky-400",
    tag: "bg-cyan-500/10 text-cyan-300 border-cyan-500/25",
    tagLabel: "Direct",
  },
  {
    label: "LinkedIn",
    value: "Mustafa Zainhom",
    sub: "Connect professionally",
    href: "https://linkedin.com",
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
    gradient: "from-blue-500/20 via-indigo-600/10 to-blue-500/5",
    border: "hover:border-blue-400/50",
    glow: "hover:shadow-blue-500/25",
    iconBg: "from-blue-500 to-indigo-400",
    tag: "bg-blue-500/10 text-blue-300 border-blue-500/25",
    tagLabel: "Open to connect",
  },
  {
    label: "GitHub",
    value: "github.com/mustafa",
    sub: "Browse my repositories",
    href: "https://github.com",
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      </svg>
    ),
    gradient: "from-purple-500/20 via-violet-600/10 to-purple-500/5",
    border: "hover:border-purple-400/50",
    glow: "hover:shadow-purple-500/25",
    iconBg: "from-purple-500 to-violet-400",
    tag: "bg-purple-500/10 text-purple-300 border-purple-500/25",
    tagLabel: "50+ repos",
  },
];

const Contact = () => {
  return (
    <section
      id="contact"
      className="relative py-32 px-6 overflow-hidden"
      style={{ background: "#070b14" }}
    >
      {/* Ambient orbs */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full opacity-20 blur-[140px]"
          style={{
            background: "radial-gradient(ellipse, #06b6d4, transparent)",
          }}
        />
        <div
          className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-15 blur-[120px]"
          style={{
            background: "radial-gradient(circle, #7c3aed, transparent)",
          }}
        />
        <div
          className="absolute bottom-0 right-0 w-[350px] h-[350px] rounded-full opacity-10 blur-[120px]"
          style={{
            background: "radial-gradient(circle, #0ea5e9, transparent)",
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

      {/* Top border gradient */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, #06b6d4 30%, #7c3aed 70%, transparent)",
        }}
      />

      <div className="relative max-w-4xl mx-auto text-center">
        {/* Eyebrow */}
        <motion.div
          className="flex items-center justify-center gap-3 mb-6"
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-cyan-400" />
          <span className="text-xs font-semibold tracking-[0.3em] uppercase text-cyan-400/60">
            Let's Talk
          </span>
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-cyan-400" />
        </motion.div>

        {/* Title */}
        <motion.h2
          className="text-4xl md:text-6xl font-extrabold tracking-tight mb-5 leading-tight"
          style={{
            background:
              "linear-gradient(135deg, #ffffff 30%, #67e8f9 60%, #a78bfa 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          Get In Touch
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          className="text-gray-400 text-base md:text-lg mb-16 max-w-xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          I'm open to Data Analyst opportunities, freelance projects, and
          collaborations. Whether it's a quick question or a full project — feel
          free to reach out.
        </motion.p>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-3 gap-5 mb-12">
          {contacts.map(
            (
              {
                label,
                value,
                sub,
                href,
                external,
                icon,
                gradient,
                border,
                glow,
                iconBg,
                tag,
                tagLabel,
              },
              i,
            ) => (
              <motion.a
                key={label}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className={`group relative rounded-2xl border border-white/[0.07] ${border} transition-all duration-500 hover:shadow-xl ${glow} overflow-hidden text-left block`}
                style={{ background: "rgba(255,255,255,0.03)" }}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                whileHover={{ y: -6 }}
              >
                {/* Hover gradient fill */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />
                {/* Shimmer top */}
                <div
                  className="absolute top-0 left-6 right-6 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)",
                  }}
                />

                <div className="relative z-10 p-7">
                  {/* Icon + tag row */}
                  <div className="flex items-center justify-between mb-5">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center text-black bg-gradient-to-br ${iconBg} shadow-lg`}
                    >
                      {icon}
                    </div>
                    <span
                      className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${tag}`}
                    >
                      {tagLabel}
                    </span>
                  </div>

                  {/* Label */}
                  <h3 className="text-lg font-bold text-white mb-1 group-hover:text-white transition-colors duration-300">
                    {label}
                  </h3>

                  {/* Value */}
                  <p className="text-sm text-gray-300 font-medium mb-1 truncate">
                    {value}
                  </p>

                  {/* Sub */}
                  <p className="text-xs text-gray-500 group-hover:text-gray-400 transition-colors duration-300">
                    {sub}
                  </p>

                  {/* Arrow */}
                  <div className="mt-5 flex items-center gap-1.5 text-xs font-semibold text-gray-500 group-hover:text-white transition-colors duration-300">
                    <span>Open</span>
                    <span className="group-hover:translate-x-1 transition-transform duration-300">
                      →
                    </span>
                  </div>
                </div>
              </motion.a>
            ),
          )}
        </div>

        {/* CTA bottom row */}
        <motion.div
          className="relative rounded-2xl border border-white/[0.06] overflow-hidden p-8"
          style={{ background: "rgba(255,255,255,0.02)" }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.6 }}
        >
          <div
            className="absolute inset-0 opacity-30"
            style={{
              background:
                "linear-gradient(135deg, rgba(6,182,212,0.07), rgba(124,58,237,0.07))",
            }}
          />
          <div
            className="absolute top-0 left-0 right-0 h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(6,182,212,0.4), rgba(124,58,237,0.4), transparent)",
            }}
          />

          <div className="relative flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <p className="text-xs font-semibold tracking-[0.25em] uppercase text-gray-500 mb-2">
                Prefer a direct introduction?
              </p>
              <p
                className="text-xl font-bold"
                style={{
                  background: "linear-gradient(90deg, #67e8f9, #a78bfa)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Download my CV and let's connect
              </p>
            </div>

            <motion.a
              href="/Mustafa_Zain_Data_Analyst_CV.pdf"
              download
              className="shrink-0 inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold text-black"
              style={{
                background: "linear-gradient(135deg, #22d3ee, #818cf8)",
              }}
              whileHover={{ scale: 1.05, y: -1 }}
              whileTap={{ scale: 0.97 }}
            >
              ↓ Download CV
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
