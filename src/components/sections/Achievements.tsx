"use client";
import { motion } from "framer-motion";
import { data } from "@/lib/data";
import { Trophy, Award, BookOpen, Star } from "lucide-react";

const ICONS = [Trophy, Award, BookOpen, Star];

export default function Achievements() {
  return (
    <section id="achievements" className="section-pad" style={{ background: "var(--paper)" }}>
      <div className="container-main">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          style={{ marginBottom: 64 }}
        >
          <p className="eyebrow"><span className="eyebrow-dot" />Achievements</p>
          <h2 style={{ font: `600 clamp(44px,6vw,68px)/.98 var(--display)`, letterSpacing: "-.075em", color: "var(--ink)", margin: "0 0 12px" }}>
            <span style={{ color: "var(--red)" }}>Achievements</span> & Awards
          </h2>
          <p style={{ fontSize: "1rem", color: "var(--muted)" }}>Recognition for building things that matter.</p>
        </motion.div>

        {/* Achievement cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 18, marginBottom: 72 }}>
          {data.achievements.map((a, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.09, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -8, scale: 1.03 }}
                className="glass"
                style={{
                  borderRadius: 4, padding: "28px 22px", textAlign: "center",
                  cursor: "default", position: "relative", overflow: "hidden",
                  border: "1px solid var(--line)",
                }}
              >
                <div style={{
                  position: "absolute", top: 0, left: 0, right: 0, height: 2,
                  background: "var(--red)",
                }} />

                <motion.div
                  whileHover={{ rotate: 8, scale: 1.1 }}
                  style={{
                    width: 52, height: 52, borderRadius: 4,
                    background: "rgba(236,77,54,.08)", border: "1px solid rgba(236,77,54,.15)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    margin: "0 auto 16px",
                  }}
                >
                  <Icon size={22} style={{ color: "var(--red)" }} />
                </motion.div>

                <h3 style={{ fontWeight: 700, fontSize: "0.95rem", color: "var(--ink)", marginBottom: 8 }}>{a.title}</h3>
                <p style={{ fontSize: "0.8rem", color: "var(--muted)", lineHeight: 1.6 }}>{a.desc}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Certifications */}
        <motion.h3
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ font: `600 clamp(32px,4vw,44px)/.98 var(--display)`, letterSpacing: "-.05em", marginBottom: 32, color: "var(--ink)" }}
        >
          Certifications
        </motion.h3>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 18 }}>
          {data.certifications.map((cert, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="flip-card"
              style={{ height: 180 }}
            >
              <div className="flip-card-inner">
                {/* Front */}
                <div className="flip-card-front glass" style={{ borderRadius: 4, border: "1px solid var(--line)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 20 }}>
                  <div style={{
                    width: 48, height: 48, borderRadius: 4,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "0.75rem", fontWeight: 800, color: "var(--red)",
                    border: "1px solid var(--line)", marginBottom: 12,
                  }}>
                    {cert.logo}
                  </div>
                  <p style={{ fontWeight: 600, fontSize: "0.85rem", color: "var(--ink)", textAlign: "center", marginBottom: 4 }}>{cert.name}</p>
                  <p style={{ fontSize: "0.72rem", color: "var(--muted)", textAlign: "center" }}>{cert.issuer}</p>
                </div>
                {/* Back */}
                <div className="flip-card-back glass" style={{
                  borderRadius: 4, display: "flex", flexDirection: "column",
                  alignItems: "center", justifyContent: "center", padding: 20,
                  background: "rgba(236,77,54,.06)", border: "1px solid rgba(236,77,54,.2)",
                }}>
                  <p style={{ fontSize: "0.7rem", color: "var(--muted)", marginBottom: 4 }}>Issued {cert.date}</p>
                  <p style={{ fontFamily: "var(--mono)", fontSize: "0.7rem", color: "var(--red)", marginBottom: 14 }}>{cert.credential}</p>
                  <button style={{
                    padding: "6px 16px", borderRadius: 999,
                    background: "transparent", border: "1px solid var(--line)",
                    color: "var(--ink)", fontSize: "0.75rem", fontWeight: 600, cursor: "pointer",
                  }}>
                    Verify ↗
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
