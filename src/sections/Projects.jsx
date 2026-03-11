import { motion } from "framer-motion";

// Sample data — replace with your actual import: import { projects } from "../data/projects";
const projects = [
  {
    title: "Neural Dashboard",
    description:
      "A real-time analytics platform powered by ML inference, delivering predictive insights across distributed data streams.",
    tech: ["React", "Python", "TensorFlow", "WebSockets"],
  },
  {
    title: "Quantum Auth",
    description:
      "Zero-trust authentication system using cryptographic proofs and biometric verification for enterprise-scale deployments.",
    tech: ["Rust", "WebAuthn", "PostgreSQL", "Docker"],
  },
  {
    title: "Orbit CMS",
    description:
      "Headless content management with a visual block editor, multi-tenant support, and edge-cached delivery.",
    tech: ["Next.js", "GraphQL", "Prisma", "Vercel"],
  },
  {
    title: "Flux Pipeline",
    description:
      "Event-driven data pipeline orchestrator with visual DAG builder and fault-tolerant distributed execution.",
    tech: ["Go", "Kafka", "Redis", "Kubernetes"],
  },
  {
    title: "Prism UI Kit",
    description:
      "A design system with 200+ accessible components, motion primitives, and multi-theme token architecture.",
    tech: ["TypeScript", "Radix", "Tailwind", "Storybook"],
  },
  {
    title: "Nebula API",
    description:
      "High-throughput REST & gRPC gateway with intelligent rate limiting, request tracing, and schema validation.",
    tech: ["Node.js", "Protobuf", "MongoDB", "Prometheus"],
  },
];

const cardGradients = [
  "from-cyan-500/20 via-blue-600/10 to-purple-600/20",
  "from-purple-500/20 via-pink-600/10 to-rose-500/20",
  "from-emerald-500/20 via-teal-600/10 to-cyan-500/20",
  "from-orange-500/20 via-amber-600/10 to-yellow-400/20",
  "from-indigo-500/20 via-violet-600/10 to-purple-500/20",
  "from-rose-500/20 via-fuchsia-600/10 to-pink-500/20",
];

const glowColors = [
  "group-hover:shadow-cyan-500/30",
  "group-hover:shadow-purple-500/30",
  "group-hover:shadow-emerald-500/30",
  "group-hover:shadow-orange-500/30",
  "group-hover:shadow-indigo-500/30",
  "group-hover:shadow-rose-500/30",
];

const borderColors = [
  "group-hover:border-cyan-400/60",
  "group-hover:border-purple-400/60",
  "group-hover:border-emerald-400/60",
  "group-hover:border-orange-400/60",
  "group-hover:border-indigo-400/60",
  "group-hover:border-rose-400/60",
];

const tagColors = [
  "bg-cyan-500/10 text-cyan-300 border-cyan-500/30",
  "bg-purple-500/10 text-purple-300 border-purple-500/30",
  "bg-emerald-500/10 text-emerald-300 border-emerald-500/30",
  "bg-orange-500/10 text-orange-300 border-orange-500/30",
  "bg-indigo-500/10 text-indigo-300 border-indigo-500/30",
  "bg-rose-500/10 text-rose-300 border-rose-500/30",
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="relative py-32 px-6 overflow-hidden"
      style={{ background: "#070b14" }}
    >
      {/* Ambient background orbs */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full opacity-20 blur-[120px]"
          style={{
            background: "radial-gradient(circle, #06b6d4, transparent)",
          }}
        />
        <div
          className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full opacity-15 blur-[120px]"
          style={{
            background: "radial-gradient(circle, #7c3aed, transparent)",
          }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full opacity-10 blur-[150px]"
          style={{
            background: "radial-gradient(ellipse, #0ea5e9, transparent)",
          }}
        />
      </div>

      {/* Subtle grid overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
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
          <span
            className="text-xs font-semibold tracking-[0.3em] uppercase"
            style={{ color: "#22d3ee" }}
          >
            Portfolio
          </span>
        </motion.div>

        {/* Title */}
        <motion.h2
          className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight tracking-tight"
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
          Featured Projects
        </motion.h2>

        <motion.p
          className="text-gray-400 text-base mb-20 max-w-xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          A selection of work spanning systems design, developer tooling, and
          interactive experiences.
        </motion.p>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className={`group cursor-pointer relative rounded-2xl border border-white/[0.07] ${borderColors[index % borderColors.length]} transition-all duration-500 ${glowColors[index % glowColors.length]} hover:shadow-2xl`}
              style={{ background: "rgba(255,255,255,0.03)" }}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * 0.1,
                duration: 0.6,
                ease: "easeOut",
              }}
              whileHover={{ y: -6 }}
            >
              {/* Card inner gradient */}
              <div
                className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${cardGradients[index % cardGradients.length]} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />

              {/* Shimmer line at top */}
              <div
                className="absolute top-0 left-6 right-6 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)",
                }}
              />

              {/* Content */}
              <div className="relative z-10 p-7">
                {/* Number badge */}
                <div className="flex items-center justify-between mb-5">
                  <span className="text-xs font-mono font-bold tracking-widest text-white/20 group-hover:text-white/40 transition-colors duration-300">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {/* Arrow icon */}
                  <motion.span
                    className="text-white/20 group-hover:text-white/60 transition-colors duration-300 text-lg"
                    initial={false}
                    animate={{}}
                  >
                    ↗
                  </motion.span>
                </div>

                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-white transition-colors duration-300 leading-snug">
                  {project.title}
                </h3>

                <p className="text-gray-400 text-sm leading-relaxed mb-7 group-hover:text-gray-300 transition-colors duration-300">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className={`text-xs px-3 py-1 rounded-full border font-medium tracking-wide ${tagColors[index % tagColors.length]}`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <a
            href="#"
            className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 hover:text-white border border-cyan-400/30 hover:border-white/30 px-6 py-3 rounded-full transition-all duration-300 hover:bg-white/5"
          >
            View all projects
            <span className="text-base">→</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
