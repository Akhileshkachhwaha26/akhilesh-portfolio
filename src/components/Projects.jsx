import { useState } from "react";
import { motion } from "framer-motion";
import { PROJECTS } from "../data.js";
import ProjectCard from "./ProjectCard.jsx";

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");
  const categories = ["All", ...new Set(PROJECTS.map((p) => p.category))];
  const filteredProjects = activeFilter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section
      id="projects"
      style={{
        background: "var(--bg-secondary)",
        borderTop: "1px solid var(--border-soft)",
        borderBottom: "1px solid var(--border-soft)",
      }}
    >
      <div className="section">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-title">Projects</div>
          <p className="section-sub">What I've built</p>
        </motion.div>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: "2.5rem" }}>
          {categories.map((c) => (
            <button key={c} className={`filter-btn ${activeFilter === c ? "active" : ""}`} onClick={() => setActiveFilter(c)}>
              {c}
            </button>
          ))}
        </div>

        <div className="grid-3">
          {filteredProjects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
