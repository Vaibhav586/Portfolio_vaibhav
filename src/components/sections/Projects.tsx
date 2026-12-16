"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { data } from "@/lib/data";

function Modal({ p, onClose }: { p: typeof data.projects[0]; onClose: () => void }) {
  return (
    <motion.div
      style={{ position: "fixed", inset: 0, zIndex: 9000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <div style={{ position: "absolute", inset: 0, background: "rgba(20,20,20,.65)", backdropFilter: "blur(4px)" }} />
      <motion.div
        style={{
          position: "relative", borderRadius: 0, maxWidth: 620, width: "100%",
          maxHeight: "88vh", overflowY: "auto",
          background: "var(--paper)", color: "var(--ink)",
          boxShadow: "0 24px 80px rgba(0,0,0,.24)",
        }}
        initial={{ scale: 0.94, y: 24 }} animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.94, y: 24 }} transition={{ duration: 0.3, ease: [0.22,1,0.36,1] }}
        onClick={e => e.stopPropagation()}
      >
        <div style={{ position: "relative", padding: 42 }}>
          <button onClick={onClose} style={{
            position: "absolute", top: 18, right: 18,
            width: 34, height: 34, border: "1px solid var(--line)",
            borderRadius: "50%", background: "transparent", cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 18, color: "var(--muted)",
          }}>×</button>

          <p className="eyebrow">{p.tech.slice(0,3).join(" · ")}</p>
          <h2 style={{ font: `600 42px/.98 var(--display)`, letterSpacing: "-.07em", marginBottom: 12, maxWidth: 460 }}>{p.title}</h2>
          <p style={{ color: "var(--muted)", fontSize: 13, lineHeight: 1.7, marginBottom: 24 }}>{p.description}</p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, padding: "24px 0 12px", borderTop: "1px solid var(--line)" }}>
            {[{ label: "Problem", text: p.problem }, { label: "Solution", text: p.solution }].map(({ label, text }) => (
              <div key={label}>
                <p style={{ color: "var(--red)", font: `10px var(--mono)`, letterSpacing: ".1em", marginBottom: 8 }}>{label.toUpperCase()}</p>
                <p style={{ color: "#5d5952", fontSize: 12, lineHeight: 1.7 }}>{text}</p>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 20 }}>
            {p.metrics.map((m, i) => (
              <span key={i} style={{ padding: "9px 14px", border: "1px solid var(--line)", borderRadius: 999, font: `700 10px var(--mono)`, letterSpacing: ".08em" }}>{m}</span>
            ))}
          </div>

          <div style={{ marginTop: 20, display: "flex", flexWrap: "wrap", gap: 8 }}>
            {p.tech.map(t => (
              <span key={t} style={{ padding: "6px 12px", border: "1px solid var(--line)", borderRadius: 999, fontSize: 10, color: "var(--muted)" }}>{t}</span>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [sel, setSel] = useState<typeof data.projects[0] | null>(null);

  return (
    <section id="projects" className="section-pad" style={{ background: "var(--paper-deep)" }}>
      <div className="container-main">
        <div className="section-heading">
          <div>
            <p className="eyebrow">A few things I've built</p>
            <h2 style={{ font: `600 clamp(44px,6vw,68px)/.98 var(--display)`, letterSpacing: "-.075em", margin: 0 }}>
              Featured <span style={{ color: "var(--red)" }}>work</span>
              <sup style={{ display: "inline-block", marginLeft: 10, color: "var(--red)", font: `500 12px var(--mono)`, letterSpacing: 0, verticalAlign: "top" }}>
                {String(data.projects.length).padStart(2, "0")}
              </sup>
            </h2>
          </div>
          <p className="section-intro">
            Production-grade AI systems built from research to deployment. Click a project to see the thinking behind it.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 28 }}>
          {data.projects.map((p, i) => (
            <motion.button
              key={p.id}
              type="button"
              onClick={() => setSel(p)}
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.09, duration: 0.5 }}
              style={{
                background: "none", border: "none", cursor: "pointer", textAlign: "left",
                display: "flex", flexDirection: "column",
              }}
            >
              {/* Art */}
              <div style={{
                width: "100%", aspectRatio: "1.23", position: "relative", overflow: "hidden",
                background: `linear-gradient(135deg, ${p.color}18, ${p.color}06)`,
                border: "1px solid var(--line)",
              }}>
                <div style={{
                  position: "absolute", inset: 0,
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <span style={{ font: `700 clamp(48px,7vw,80px)/.88 var(--display)`, letterSpacing: "-.08em", color: p.color, opacity: .15 }}>
                    {p.title.split(" ").slice(0,2).join("\n")}
                  </span>
                </div>
                <div style={{
                  position: "absolute", top: "7%", left: "7%",
                  font: `9px var(--mono)`, letterSpacing: ".12em", color: "var(--muted)",
                }}>{p.tech.slice(0,2).join(" · ")}</div>
                <motion.div
                  initial={{ opacity: 0 }} whileHover={{ opacity: 1 }}
                  style={{
                    position: "absolute", inset: 0, background: "rgba(236,77,54,.06)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}
                >
                  <span style={{
                    padding: "8px 18px", background: "var(--ink)", color: "white",
                    fontSize: "0.8rem", fontWeight: 700, borderRadius: 999,
                  }}>Open ↗</span>
                </motion.div>
              </div>

              {/* Meta */}
              <div style={{
                display: "flex", justifyContent: "space-between", alignItems: "flex-start",
                padding: "14px 0 0", gap: 12,
              }}>
                <div>
                  <strong style={{ fontSize: "0.95rem", color: "var(--ink)", display: "block", marginBottom: 3 }}>{p.title}</strong>
                  <small style={{ color: "var(--muted)", fontSize: "0.78rem" }}>{p.tech.slice(0,3).join(" · ")}</small>
                </div>
                <span style={{ color: "var(--red)", fontSize: 18, flexShrink: 0 }}>↗</span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>{sel && <Modal p={sel} onClose={() => setSel(null)} />}</AnimatePresence>
    </section>
  );
}
