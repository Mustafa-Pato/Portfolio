import { motion } from "framer-motion";

const skills = [
  { label: "Excel Automation", level: "Advanced", pct: 88 },
  { label: "Power BI Dashboards", level: "Professional", pct: 92 },
  { label: "Python Data Analysis", level: "Advanced", pct: 85 },
  { label: "SQL & Databases", level: "Expert", pct: 94 },
  { label: "KPI & Performance", level: "Expert", pct: 96 },
];

const levelColor = {
  Advanced: "text-cyan-400",
  Professional: "text-purple-400",
  Expert: "text-emerald-400",
};

const barColor = {
  Advanced: "from-cyan-500 to-cyan-400",
  Professional: "from-purple-500 to-violet-400",
  Expert: "from-emerald-500 to-teal-400",
};

const tools = ["Excel", "Power BI", "Python", "SQL", "DAX", "Pandas"];

const Hero = () => {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden"
      style={{ background: "#070b14" }}
    >
      {/* Ambient orbs */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className="absolute top-0 left-0 w-[700px] h-[700px] rounded-full opacity-20 blur-[140px]"
          style={{
            background: "radial-gradient(circle, #06b6d4, transparent)",
          }}
        />
        <div
          className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full opacity-15 blur-[140px]"
          style={{
            background: "radial-gradient(circle, #7c3aed, transparent)",
          }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[300px] rounded-full opacity-10 blur-[160px]"
          style={{
            background: "radial-gradient(ellipse, #0ea5e9, transparent)",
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

      {/* Floating data dots decoration */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="pointer-events-none absolute rounded-full"
          style={{
            width: Math.random() * 4 + 2,
            height: Math.random() * 4 + 2,
            background: i % 2 === 0 ? "#22d3ee" : "#a78bfa",
            top: `${15 + i * 13}%`,
            left: `${5 + i * 8}%`,
            opacity: 0.4,
          }}
          animate={{ y: [0, -12, 0], opacity: [0.4, 0.8, 0.4] }}
          transition={{
            duration: 3 + i * 0.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.4,
          }}
        />
      ))}

      <div className="relative max-w-6xl w-full grid md:grid-cols-2 gap-16 items-center">
        {/* ── Left Content ── */}
        <div>
          {/* Eyebrow */}
          <motion.div
            className="flex items-center gap-3 mb-6"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
            </span>
            <span className="text-xs font-semibold tracking-[0.3em] uppercase text-cyan-400/70">
              Available for work
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            className="text-5xl md:text-7xl font-extrabold leading-tight tracking-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.05 }}
          >
            <span className="block text-white">Hi, I'm</span>
            <span
              className="block mt-1"
              style={{
                background:
                  "linear-gradient(135deg, #67e8f9 0%, #38bdf8 40%, #a78bfa 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Mustafa
            </span>
            <span
              className="block"
              style={{
                background: "linear-gradient(135deg, #a78bfa 0%, #67e8f9 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Zainhom
            </span>
          </motion.h1>

          {/* Role */}
          <motion.div
            className="mt-5 flex items-center gap-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.7 }}
          >
            <span className="h-px w-8 bg-gradient-to-r from-cyan-400 to-transparent" />
            <h2 className="text-base md:text-lg font-semibold tracking-wide text-gray-300">
              Data Analyst
            </h2>
          </motion.div>

          {/* Tool pills */}
          <motion.div
            className="mt-4 flex flex-wrap gap-2"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.6 }}
          >
            {tools.map((tool, i) => (
              <span
                key={tool}
                className="text-xs px-3 py-1 rounded-full border border-white/10 text-gray-400 font-medium"
                style={{ background: "rgba(255,255,255,0.04)" }}
              >
                {tool}
              </span>
            ))}
          </motion.div>

          {/* Bio */}
          <motion.p
            className="mt-7 text-gray-400 leading-relaxed max-w-lg text-sm md:text-base"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.7 }}
          >
            I specialize in transforming raw data into actionable insights —
            building KPI dashboards, automation systems, and advanced analytics
            solutions for business performance optimization.
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="mt-9 flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.7 }}
          >
            <motion.a
              href="#projects"
              className="relative inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-sm text-black overflow-hidden"
              style={{
                background: "linear-gradient(135deg, #22d3ee, #818cf8)",
              }}
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.97 }}
            >
              View Projects
              <span>→</span>
            </motion.a>

            <motion.a
              href="/Mustafa_Zain_Data_Analyst_CV.pdf"
              download
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-sm text-white border border-white/10 hover:border-cyan-400/40 transition-colors duration-300"
              style={{ background: "rgba(255,255,255,0.04)" }}
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.97 }}
            >
              ↓ Download CV
            </motion.a>
          </motion.div>
        </div>

        {/* ── Right — Analytics Card ── */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          {/* Card glow */}
          <div
            className="absolute inset-0 rounded-3xl blur-2xl opacity-30"
            style={{ background: "linear-gradient(135deg, #06b6d4, #7c3aed)" }}
          />

          <div
            className="relative rounded-3xl border border-white/[0.08] p-8 backdrop-blur-sm"
            style={{ background: "rgba(255,255,255,0.03)" }}
          >
            {/* Shimmer top line */}
            <div
              className="absolute top-0 left-8 right-8 h-px"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(255,255,255,0.25), transparent)",
              }}
            />

            {/* Card header */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="text-xs font-semibold tracking-[0.25em] uppercase text-gray-500 mb-1">
                  Analytics Snapshot
                </p>
                <h3
                  className="text-xl font-bold"
                  style={{
                    background: "linear-gradient(90deg, #67e8f9, #a78bfa)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Skill Proficiency
                </h3>
              </div>
              {/* Live indicator */}
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                Live
              </div>
            </div>

            {/* Skill bars */}
            <div className="space-y-5">
              {skills.map((skill, i) => (
                <motion.div
                  key={skill.label}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
                >
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-gray-300 text-sm font-medium">
                      {skill.label}
                    </span>
                    <span
                      className={`text-xs font-bold tracking-wide ${levelColor[skill.level]}`}
                    >
                      {skill.level}
                    </span>
                  </div>
                  <div
                    className="h-1.5 rounded-full overflow-hidden"
                    style={{ background: "rgba(255,255,255,0.06)" }}
                  >
                    <motion.div
                      className={`h-full rounded-full bg-gradient-to-r ${barColor[skill.level]}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.pct}%` }}
                      transition={{
                        delay: 0.7 + i * 0.1,
                        duration: 0.9,
                        ease: "easeOut",
                      }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Bottom stats row */}
            <div className="mt-8 pt-6 grid grid-cols-3 gap-4 border-t border-white/[0.06]">
              {[
                { value: "50+", label: "Projects" },
                { value: "3+", label: "Years Exp." },
                { value: "100%", label: "Dedication" },
              ].map(({ value, label }) => (
                <div key={label} className="text-center">
                  <p
                    className="text-xl font-extrabold"
                    style={{
                      background: "linear-gradient(135deg, #67e8f9, #a78bfa)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    {value}
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
