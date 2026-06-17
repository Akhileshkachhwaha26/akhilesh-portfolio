import { motion } from "framer-motion";

export default function ProjectCard({ project, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -6 }}
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border-soft)",
        borderRadius: 20,
        padding: "1.75rem",
        transition: "border-color 0.3s, box-shadow 0.3s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = project.color + "60";
        e.currentTarget.style.boxShadow = `0 20px 40px ${project.color}20`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "var(--border-soft)";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: "1rem" }}>
        <span style={{ fontSize: "2rem" }}>{project.icon}</span>
        <div
          style={{
            fontSize: "0.7rem",
            background: project.color + "22",
            color: project.color,
            padding: "2px 10px",
            borderRadius: 99,
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          {project.category}
        </div>
      </div>
      <h3 className="font-display" style={{ fontSize: "1.15rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: 4 }}>
        {project.title}
      </h3>
      <p style={{ fontSize: "0.8rem", color: project.color, fontWeight: 600, marginBottom: 12 }}>{project.subtitle}</p>
      <p style={{ fontSize: "0.88rem", color: "var(--text-secondary)", lineHeight: 1.7, marginBottom: "1.25rem" }}>
        {project.description}
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: "1.25rem" }}>
        {project.tech.map((t) => (
          <span
            key={t}
            style={{
              fontSize: "0.72rem",
              background: "var(--bg-tint-strong)",
              color: "var(--accent-soft)",
              padding: "3px 10px",
              borderRadius: 99,
              fontWeight: 600,
              border: "1px solid var(--border-medium)",
            }}
          >
            {t}
          </span>
        ))}
      </div>
      <div style={{ display: "flex", gap: 10 }}>
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            flex: 1,
            textAlign: "center",
            padding: "8px 0",
            border: "1px solid var(--border-medium)",
            borderRadius: 10,
            fontSize: "0.8rem",
            color: "var(--accent-soft)",
            fontWeight: 600,
          }}
        >
          GitHub ↗
        </a>
        <a
          href={project.demo}
          style={{
            flex: 1,
            textAlign: "center",
            padding: "8px 0",
            background: "linear-gradient(135deg,var(--accent),var(--accent-2))",
            borderRadius: 10,
            fontSize: "0.8rem",
            color: "#fff",
            fontWeight: 600,
          }}
        >
          Live Demo ↗
        </a>
      </div>
    </motion.div>
  );
}
