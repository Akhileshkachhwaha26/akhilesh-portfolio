import { useEffect, useState, useRef } from "react";

export default function SkillBar({ skill, delay = 0 }) {
  const [width, setWidth] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setWidth(skill.level), delay);
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [skill.level, delay]);

  return (
    <div ref={ref} style={{ marginBottom: "1rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
        <span style={{ fontSize: "0.9rem", fontWeight: 600, color: "var(--text-primary)" }}>
          {skill.icon} {skill.name}
        </span>
        <span style={{ fontSize: "0.8rem", color: "var(--accent)", fontWeight: 700 }}>{skill.level}%</span>
      </div>
      <div style={{ height: 6, background: "var(--bg-tint-strong)", borderRadius: 99, overflow: "hidden" }}>
        <div
          style={{
            height: "100%",
            width: `${width}%`,
            background: "linear-gradient(90deg,var(--accent),var(--accent-2))",
            borderRadius: 99,
            transition: "width 1.2s cubic-bezier(0.4,0,0.2,1)",
          }}
        />
      </div>
    </div>
  );
}
