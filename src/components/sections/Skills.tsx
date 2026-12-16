"use client";
import { motion } from "framer-motion";
import { data } from "@/lib/data";

export default function Skills() {
  const entries = Object.entries(data.skills);

  return (
    <section id="skills" className="section-pad" style={{ background: "var(--paper-deep)" }}>
      <div className="container-main">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "start" }}>

          {/* Left — heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6, ease: [0.22,1,0.36,1] }}
          >
            <p className="eyebrow"><span className="eyebrow-dot" />Skills</p>
            <h2 style={{ font: `600 clamp(44px,6vw,68px)/1 var(--display)`, letterSpacing: "-.075em", color: "var(--ink)", margin: "0 0 20px" }}>
              Skills &<br /><span style={{ color: "var(--red)" }}>Expertise</span>
            </h2>
            <p style={{ color: "var(--muted)", fontSize: 13, lineHeight: 1.9, maxWidth: 320 }}>
              Technologies I use to build intelligent systems — from model training to production deployment.
            </p>

            {/* Summary counts */}
            <div style={{ display: "flex", gap: 32, marginTop: 40 }}>
              {[
                { n: "8+", label: "Categories" },
                { n: "40+", label: "Technologies" },
                { n: "3+", label: "Years" },
              ].map(({ n, label }) => (
                <div key={label}>
                  <div style={{ font: `600 clamp(28px,4vw,40px)/.9 var(--display)`, letterSpacing: "-.06em", color: "var(--ink)" }}>{n}</div>
                  <div style={{ font: `9px var(--mono)`, letterSpacing: ".1em", color: "var(--muted)", marginTop: 4 }}>{label.toUpperCase()}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — table */}
          <motion.div
            initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1, ease: [0.22,1,0.36,1] }}
          >
            {entries.map(([cat, skills], i) => (
              <motion.div
                key={cat}
                initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.06, duration: 0.4 }}
                style={{
                  display: "grid", gridTemplateColumns: "120px 1fr",
                  gap: 20, alignItems: "baseline",
                  padding: "16px 0",
                  borderTop: "1px solid var(--line)",
                  ...(i === entries.length - 1 ? { borderBottom: "1px solid var(--line)" } : {}),
                }}
              >
                <span style={{ font: `500 10px var(--mono)`, letterSpacing: ".1em", color: "var(--muted)", textTransform: "uppercase", paddingTop: 2 }}>
                  {cat}
                </span>
                <span style={{ fontSize: 13, color: "var(--ink)", lineHeight: 1.8 }}>
                  {skills.join(" · ")}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 700px) {
          #skills .container-main > div { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </section>
  );
}
