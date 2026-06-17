import { useState } from "react";
import { motion } from "framer-motion";
import { SKILLS } from "../data.js";
import SkillBar from "./SkillBar.jsx";

export default function Skills() {
  const [skillFilter, setSkillFilter] = useState("All");
  const skillCategories = ["All", ...new Set(SKILLS.map((s) => s.category))];
  const filteredSkills = skillFilter === "All" ? SKILLS : SKILLS.filter((s) => s.category === skillFilter);

  return (
    <section id="skills">
      <div className="section">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-title">Technical Skills</div>
          <p className="section-sub">Technologies I work with</p>
        </motion.div>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: "2.5rem" }}>
          {skillCategories.map((c) => (
            <button key={c} className={`filter-btn ${skillFilter === c ? "active" : ""}`} onClick={() => setSkillFilter(c)}>
              {c}
            </button>
          ))}
        </div>

        <motion.div
          key={skillFilter}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="grid-2"
        >
          {filteredSkills.map((skill, i) => (
            <SkillBar key={skill.name} skill={skill} delay={i * 60} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
