import { motion } from "framer-motion";

const stats = [
  {
    value: "3+",
    label: "Years Working with Data",
    gradient: "from-cyan-500/20 via-sky-600/10 to-blue-600/20",
    glow: "hover:shadow-cyan-500/20",
    border: "group-hover:border-cyan-400/50",
    text: "text-cyan-400",
    bar: "from-cyan-500 to-sky-400",
    pct: 75,
  },
  {
    value: "20+",
    label: "Dashboards & Reports",
    gradient: "from-purple-500/20 via-violet-600/10 to-indigo-600/20",
    glow: "hover:shadow-purple-500/20",
    border: "group-hover:border-purple-400/50",
    text: "text-purple-400",
    bar: "from-purple-500 to-violet-400",
    pct: 85,
  },
  {
    value: "Advanced",
    label: "Excel & VBA Automation",
    gradient: "from-emerald-500/20 via-teal-600/10 to-cyan-500/20",
    glow: "hover:shadow-emerald-500/20",
    border: "group-hover:border-emerald-400/50",
    text: "text-emerald-400",
    bar: "from-emerald-500 to-teal-400",
    pct: 88,
  },
  {
    value: "Pro",
    label: "Power BI & Python Analysis",
    gradient: "from-orange-500/20 via-amber-600/10 to-yellow-500/20",
    glow: "hover:shadow-orange-500/20",
    border: "group-hover:border-orange-400/50",
    text: "text-orange-400",
    bar: "from-orange-500 to-amber-400",
    pct: 92,
  },
];

const highlights = [
  { icon: "⚡", text: "KPI dashboards & performance reporting" },
  { icon: "🔁", text: "VBA & Python automation pipelines" },
  { icon: "📊", text: "Descriptive, diagnostic & predictive models" },
  { icon: "🎯", text: "Data-driven business strategy consulting" },
];

const About = () => {
  return (
    <section
      id="about"
      className="relative py-32 px-6 overflow-hidden border-t border-white/[0.05]"
      style={{ background: "#070b14" }}
    >
      {/* Ambient orbs */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className="absolute top-0 right-0 w-[550px] h-[550px] rounded-full opacity-15 blur-[130px]"
          style={{
            background: "radial-gradient(circle, #7c3aed, transparent)",
          }}
        />
        <div
          className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full opacity-15 blur-[130px]"
          style={{
            background: "radial-gradient(circle, #06b6d4, transparent)",
          }}
        />
      </div>

      {/* Grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(6,182,212,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,0.8) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative max-w-6xl mx-auto">
        {/* Section label */}
        <motion.div
          className="flex items-center gap-3 mb-6"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="h-px w-10 bg-gradient-to-r from-cyan-400 to-transparent" />
          <span className="text-xs font-semibold tracking-[0.3em] uppercase text-cyan-400/60">
            Who I Am
          </span>
        </motion.div>

        {/* Title */}
        <motion.h2
          className="text-4xl md:text-6xl font-extrabold tracking-tight mb-16"
          style={{
            background:
              "linear-gradient(135deg, #ffffff 30%, #67e8f9 60%, #a78bfa 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          About Me
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left — Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-gray-200 leading-relaxed mb-5 text-lg font-light">
              I'm a passionate Data Analyst specializing in transforming raw
              business data into actionable insights and strategic decisions,
              with deep expertise in Excel automation, KPI analysis, and
              performance optimization across business departments.
            </p>

            <p className="text-gray-400 leading-relaxed mb-5 text-sm md:text-base">
              I build advanced dashboards, automation systems using VBA, and
              analytical models with Python to improve operational efficiency
              and decision-making — covering descriptive, diagnostic, and
              predictive analysis to identify performance gaps and growth
              opportunities.
            </p>

            <p className="text-gray-400 leading-relaxed mb-10 text-sm md:text-base">
              Currently working with Excel, Power BI, and Python to analyze
              performance metrics, automate reporting processes, and design
              data-driven solutions for business performance improvement.
            </p>

            {/* Highlight list */}
            <div className="space-y-3">
              {highlights.map(({ icon, text }, i) => (
                <motion.div
                  key={text}
                  className="flex items-center gap-3"
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                >
                  <div
                    className="flex items-center justify-center w-8 h-8 rounded-lg text-sm flex-shrink-0 border border-white/10"
                    style={{ background: "rgba(255,255,255,0.04)" }}
                  >
                    {icon}
                  </div>
                  <span className="text-sm text-gray-300">{text}</span>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.a
              href="#contact"
              className="inline-flex items-center gap-2 mt-10 px-6 py-3 rounded-xl text-sm font-semibold text-black"
              style={{
                background: "linear-gradient(135deg, #22d3ee, #818cf8)",
              }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.97 }}
            >
              Get in touch →
            </motion.a>
          </motion.div>

          {/* Right — Stat Cards */}
          <motion.div
            className="grid grid-cols-2 gap-5"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                className={`group relative rounded-2xl border border-white/[0.07] ${stat.border} transition-all duration-500 hover:shadow-2xl ${stat.glow} overflow-hidden cursor-default`}
                style={{ background: "rgba(255,255,255,0.03)" }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.12, duration: 0.6 }}
                whileHover={{ y: -5 }}
              >
                {/* Inner gradient on hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />

                {/* Shimmer top */}
                <div
                  className="absolute top-0 left-4 right-4 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)",
                  }}
                />

                <div className="relative z-10 p-6">
                  <span className="text-xs font-mono text-white/15 group-hover:text-white/30 transition-colors duration-300">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <h3
                    className={`text-2xl font-extrabold mt-2 mb-1 ${stat.text}`}
                  >
                    {stat.value}
                  </h3>

                  <p className="text-gray-400 text-xs leading-snug mb-4 group-hover:text-gray-300 transition-colors duration-300">
                    {stat.label}
                  </p>

                  {/* Animated bar */}
                  <div
                    className="h-1 rounded-full overflow-hidden"
                    style={{ background: "rgba(255,255,255,0.06)" }}
                  >
                    <motion.div
                      className={`h-full rounded-full bg-gradient-to-r ${stat.bar}`}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${stat.pct}%` }}
                      transition={{
                        delay: 0.4 + i * 0.1,
                        duration: 0.9,
                        ease: "easeOut",
                      }}
                    />
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Wide bottom card */}
            <motion.div
              className="col-span-2 relative rounded-2xl border border-white/[0.07] overflow-hidden"
              style={{ background: "rgba(255,255,255,0.03)" }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.6 }}
            >
              <div
                className="absolute inset-0 opacity-40"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(6,182,212,0.08), rgba(124,58,237,0.08))",
                }}
              />
              <div
                className="absolute top-0 left-8 right-8 h-px"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgba(255,255,255,0.12), transparent)",
                }}
              />
              <div className="relative z-10 p-6 flex items-center gap-5">
                <div
                  className="text-3xl w-12 h-12 flex items-center justify-center rounded-xl border border-white/10 flex-shrink-0"
                  style={{ background: "rgba(255,255,255,0.04)" }}
                >
                  🚀
                </div>
                <div>
                  <p
                    className="text-sm font-semibold mb-0.5"
                    style={{
                      background: "linear-gradient(90deg, #67e8f9, #a78bfa)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    Always Learning
                  </p>
                  <p className="text-gray-400 text-xs leading-relaxed">
                    Continuously expanding skills in machine learning, data
                    engineering, and advanced business intelligence.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
