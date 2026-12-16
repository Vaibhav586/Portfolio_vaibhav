"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { data } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="section-pad" style={{ background: "var(--paper-deep)" }}>
      <div className="container-main">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 90, alignItems: "start" }}>

          {/* Left — heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6, ease: [0.22,1,0.36,1] }}
          >
            <p className="eyebrow"><span className="eyebrow-dot" />About me</p>
            <h2 style={{ font: `600 clamp(48px,6vw,76px)/1 var(--display)`, letterSpacing: "-.075em", color: "var(--ink)", margin: 0 }}>
              My <span style={{ color: "var(--red)" }}>Journey</span>
            </h2>

            {/* Profile photo */}
            <div style={{ marginTop: 40, position: "relative", width: 260, height: 300, borderRadius: 4, overflow: "hidden", boxShadow: "8px 12px 0 var(--line)" }}>
              <Image
                src="/vaibhav2.png"
                alt="Vaibhav"
                fill
                sizes="260px"
                style={{ objectFit: "cover", objectPosition: "center top" }}
              />
            </div>
          </motion.div>

          {/* Right — copy + timeline */}
          <motion.div
            initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1, ease: [0.22,1,0.36,1] }}
            style={{ paddingTop: 38 }}
          >
            <p style={{ font: `500 21px/1.45 var(--display)`, letterSpacing: "-.04em", color: "var(--ink)", marginBottom: 20 }}>
              From curiosity to crafting production AI systems — the story so far.
            </p>
            <p style={{ color: "var(--muted)", fontSize: 13, lineHeight: 1.9, marginBottom: 28 }}>
              {data.bio}
            </p>

            <div style={{ height: 1, background: "var(--line)", margin: "28px 0" }} />

            <p className="eyebrow">Skills</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 28 }}>
              {["Python", "PyTorch", "LangChain", "FastAPI", "React", "Next.js", "AWS", "Docker"].map(s => (
                <span key={s} style={{
                  padding: "9px 12px", border: "1px solid var(--line)",
                  borderRadius: 999, fontSize: 10, color: "var(--ink)",
                }}>{s}</span>
              ))}
            </div>

            <div style={{ height: 1, background: "var(--line)", margin: "28px 0" }} />

            <p className="eyebrow">Timeline</p>
            <div style={{ position: "relative" }}>
              <div style={{ position: "absolute", left: 15, top: 0, bottom: 0, width: 1, background: "var(--line)" }} />
              {data.timeline.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.45 }}
                  style={{ position: "relative", paddingLeft: 44, paddingBottom: i < data.timeline.length - 1 ? 22 : 0 }}
                >
                  <div style={{
                    position: "absolute", left: 0, top: 4,
                    width: 30, height: 30, borderRadius: "50%",
                    background: "var(--paper)", border: "1px solid var(--line)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--red)" }} />
                  </div>
                  <div style={{ background: "var(--paper)", border: "1px solid var(--line)", borderRadius: 8, padding: "12px 16px" }}>
                    <span style={{ font: `9px var(--mono)`, color: "var(--red)", fontWeight: 600, display: "block", marginBottom: 3, letterSpacing: ".08em" }}>{item.year}</span>
                    <span style={{ fontSize: "0.88rem", color: "var(--ink)", fontWeight: 500 }}>{item.event}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 620px) {
          #about .container-main > div { grid-template-columns: 1fr !important; gap: 12px !important; }
        }
      `}</style>
    </section>
  );
}
