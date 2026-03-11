import { motion } from "framer-motion";

const skills = [
  {
    name: "Excel & VBA Automation",
    level: 95,
    label: "Expert",
    icon: "⊞",
    gradient: "from-cyan-500 to-sky-400",
    cardGradient: "from-cyan-500/15 via-sky-600/8 to-cyan-500/5",
    border: "hover:border-cyan-400/50",
    glow: "hover:shadow-cyan-500/25",
    tag: "bg-cyan-500/10 text-cyan-300 border-cyan-500/25",
  },
  {
    name: "Power BI Dashboards",
    level: 90,
    label: "Professional",
    icon: "◈",
    gradient: "from-purple-500 to-violet-400",
    cardGradient: "from-purple-500/15 via-violet-600/8 to-purple-500/5",
    border: "hover:border-purple-400/50",
    glow: "hover:shadow-purple-500/25",
    tag: "bg-purple-500/10 text-purple-300 border-purple-500/25",
  },
  {
    name: "Python Data Analysis",
    level: 85,
    label: "Advanced",
    icon: "◉",
    gradient: "from-emerald-500 to-teal-400",
    cardGradient: "from-emerald-500/15 via-teal-600/8 to-emerald-500/5",
    border: "hover:border-emerald-400/50",
    glow: "hover:shadow-emerald-500/25",
    tag: "bg-emerald-500/10 text-emerald-300 border-emerald-500/25",
  },
  {
    name: "SQL & Data Querying",
    level: 80,
    label: "Advanced",
    icon: "◆",
    gradient: "from-orange-500 to-amber-400",
    cardGradient: "from-orange-500/15 via-amber-600/8 to-orange-500/5",
    border: "hover:border-orange-400/50",
    glow: "hover:shadow-orange-500/25",
    tag: "bg-orange-500/10 text-orange-300 border-orange-500/25",
  },
  {
    name: "KPI & Performance Analysis",
    level: 92,
    label: "Expert",
    icon: "◎",
    gradient: "from-pink-500 to-rose-400",
    cardGradient: "from-pink-500/15 via-rose-600/8 to-pink-500/5",
    border: "hover:border-pink-400/50",
    glow: "hover:shadow-pink-500/25",
    tag: "bg-pink-500/10 text-pink-300 border-pink-500/25",
  },
  {
    name: "Business Intelligence",
    level: 88,
    label: "Professional",
    icon: "◇",
    gradient: "from-indigo-500 to-blue-400",
    cardGradient: "from-indigo-500/15 via-blue-600/8 to-indigo-500/5",
    border: "hover:border-indigo-400/50",
    glow: "hover:shadow-indigo-500/25",
    tag: "bg-indigo-500/10 text-indigo-300 border-indigo-500/25",
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="relative py-32 px-6 overflow-hidden"
      style={{ background: "#070b14" }}
    >
      {/* Ambient orbs */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className="absolute top-0 left-1/4 w-[600px] h-[400px] rounded-full opacity-15 blur-[140px]"
          style={{
            background: "radial-gradient(ellipse, #06b6d4, transparent)",
          }}
        />
        <div
          className="absolute bottom-0 right-1/4 w-[500px] h-[400px] rounded-full opacity-15 blur-[130px]"
          style={{
            background: "radial-gradient(ellipse, #7c3aed, transparent)",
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

      <div className="relative max-w-6xl mx-auto">
        {/* Eyebrow */}
        <motion.div
          className="flex items-center gap-3 mb-6"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="h-px w-10 bg-gradient-to-r from-cyan-400 to-transparent" />
          <span className="text-xs font-semibold tracking-[0.3em] uppercase text-cyan-400/60">
            Expertise
          </span>
        </motion.div>

        {/* Title */}
        <motion.h2
          className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 leading-tight"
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
          Skills & Expertise
        </motion.h2>

        <motion.p
          className="text-gray-400 text-base mb-20 max-w-xl"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          A curated set of analytical and technical capabilities honed across
          real-world data projects and business intelligence deployments.
        </motion.p>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-5">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              className={`group relative cursor-default rounded-2xl border border-white/[0.07] ${skill.border} transition-all duration-500 hover:shadow-xl ${skill.glow} overflow-hidden`}
              style={{ background: "rgba(255,255,255,0.03)" }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08, duration: 0.6 }}
              whileHover={{ y: -4 }}
            >
              {/* Hover gradient fill */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${skill.cardGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />
              {/* Shimmer top */}
              <div
                className="absolute top-0 left-6 right-6 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)",
                }}
              />

              <div className="relative z-10 p-6">
                {/* Header row */}
                <div className="flex items-start justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-mono text-white/20 group-hover:text-white/50 transition-colors duration-300">
                      {skill.icon}
                    </span>
                    <span className="text-gray-200 font-semibold text-sm md:text-base group-hover:text-white transition-colors duration-300">
                      {skill.name}
                    </span>
                  </div>

                  <span
                    className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${skill.tag} shrink-0 ml-2`}
                  >
                    {skill.label}
                  </span>
                </div>

                {/* Bar + percentage row */}
                <div className="flex items-center gap-4">
                  {/* Progress bar */}
                  <div
                    className="flex-1 rounded-full overflow-hidden"
                    style={{
                      height: "6px",
                      background: "rgba(255,255,255,0.06)",
                    }}
                  >
                    <motion.div
                      className={`h-full rounded-full bg-gradient-to-r ${skill.gradient}`}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{
                        delay: 0.3 + index * 0.08,
                        duration: 1.1,
                        ease: "easeOut",
                      }}
                    />
                  </div>

                  {/* Percentage */}
                  <motion.span
                    className="text-sm font-bold tabular-nums shrink-0"
                    style={{
                      background: `linear-gradient(90deg, var(--from-color), var(--to-color))`,
                    }}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.5 + index * 0.08, duration: 0.5 }}
                  >
                    <span
                      className={`bg-gradient-to-r ${skill.gradient} bg-clip-text text-transparent font-extrabold`}
                    >
                      {skill.level}%
                    </span>
                  </motion.span>
                </div>

                {/* Tick marks beneath bar */}
                <div className="flex justify-between mt-2 px-0.5">
                  {[0, 25, 50, 75, 100].map((tick) => (
                    <span
                      key={tick}
                      className="text-[9px] text-gray-600 tabular-nums"
                    >
                      {tick}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom summary bar */}
        <motion.div
          className="mt-12 relative rounded-2xl border border-white/[0.06] overflow-hidden p-6 flex flex-col md:flex-row items-center justify-between gap-6"
          style={{ background: "rgba(255,255,255,0.02)" }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <div
            className="absolute inset-0 opacity-20"
            style={{
              background:
                "linear-gradient(135deg, rgba(6,182,212,0.07), rgba(124,58,237,0.07))",
            }}
          />
          <div
            className="absolute top-0 left-0 right-0 h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(6,182,212,0.3), rgba(124,58,237,0.3), transparent)",
            }}
          />

          <div className="relative text-center md:text-left">
            <p className="text-xs font-semibold tracking-[0.25em] uppercase text-gray-500 mb-1">
              Average Proficiency
            </p>
            <p
              className="text-2xl font-extrabold"
              style={{
                background: "linear-gradient(90deg, #67e8f9, #a78bfa)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {Math.round(
                skills.reduce((a, s) => a + s.level, 0) / skills.length,
              )}
              %
              <span className="text-sm font-medium text-gray-500 ml-2">
                across all skills
              </span>
            </p>
          </div>

          <div className="relative flex gap-4">
            {["Expert", "Professional", "Advanced"].map((tier, i) => {
              const colors = [
                "text-cyan-400 border-cyan-400/30 bg-cyan-500/10",
                "text-purple-400 border-purple-400/30 bg-purple-500/10",
                "text-emerald-400 border-emerald-400/30 bg-emerald-500/10",
              ];
              return (
                <span
                  key={tier}
                  className={`text-xs font-semibold px-3 py-1.5 rounded-full border ${colors[i]}`}
                >
                  {tier}
                </span>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
