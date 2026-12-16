"use client";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { data } from "@/lib/data";

export default function Hero() {
  const seq = data.titles.flatMap(t => [t, 2200]);

  return (
    <section id="hero" style={{
      minHeight: 665, paddingTop: 96, paddingBottom: 64,
      display: "grid", gridTemplateColumns: "1.1fr .9fr",
      alignItems: "center", gap: 42, position: "relative",
    }} className="container-main">

      {/* Left — copy */}
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22,1,0.36,1] }}>
        <p className="eyebrow">
          <span className="eyebrow-dot" />
          AI ENGINEER · MACHINE LEARNING · GENAI
        </p>

        <h1 style={{
          margin: 0,
          font: `600 clamp(55px,7.4vw,94px)/.98 var(--display)`,
          letterSpacing: "-.085em", color: "var(--ink)",
        }}>
          Making AI<br />
          <span style={{ color: "var(--red)" }}>
            <TypeAnimation sequence={seq} wrapper="span" speed={52} repeat={Infinity} />
          </span><br />
          happen<span style={{ color: "var(--red)" }}>.</span>
        </h1>

        <p style={{ maxWidth: 480, margin: "28px 0 0", color: "var(--muted)", fontSize: 15, lineHeight: 1.8 }}>
          {data.bio}
        </p>

        {/* Availability badge */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 32 }}>
          <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#22c55e", display: "inline-block" }} />
          <span style={{ font: `500 11px var(--mono)`, letterSpacing: ".08em", color: "var(--muted)" }}>OPEN TO AI / ML ROLES</span>
        </div>
      </motion.div>

      {/* Right — hero art card */}
      <motion.div
        initial={{ opacity: 0, x: 32 }} animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.22,1,0.36,1] }}
        style={{ justifySelf: "end" }}
      >
        <div style={{
          width: "min(100%, 400px)", aspectRatio: ".91",
          position: "relative", overflow: "hidden",
          background: "var(--red)", color: "white",
          padding: 23, transform: "rotate(2deg)",
          boxShadow: "16px 20px 0 var(--paper-deep)",
        }}>
          {/* Top bar */}
          <div style={{ display: "flex", justifyContent: "space-between", font: `9px var(--mono)`, letterSpacing: ".08em", position: "relative", zIndex: 2 }}>
            <span>AI ENGINEER / 2026</span>
            <span>SRMIST · CSE-AIML</span>
          </div>

          {/* Big type */}
          <div style={{
            position: "absolute", left: "8%", top: "20%", zIndex: 2,
            font: `700 clamp(64px,8vw,100px)/.78 var(--display)`,
            letterSpacing: "-.1em",
          }}>
            BUILD<br />
            <em style={{ color: "var(--lime)", fontStyle: "normal" }}>AI</em><br />
            SHIP<span style={{ color: "var(--lime)", fontSize: ".32em", verticalAlign: "top", marginLeft: 8 }}>✳</span>
          </div>

          {/* Circles */}
          <div style={{ position: "absolute", width: 330, height: 330, right: -100, bottom: -70, border: "1px solid rgba(255,255,255,.7)", borderRadius: "50%" }} />
          <div style={{ position: "absolute", width: 220, height: 220, right: -45, bottom: -15, border: "1px solid rgba(255,255,255,.7)", borderRadius: "50%" }} />

          {/* Bottom bar */}
          <div style={{
            position: "absolute", bottom: 22, left: 23, right: 23,
            display: "flex", justifyContent: "space-between",
            font: `9px var(--mono)`, letterSpacing: ".08em", zIndex: 2,
          }}>
            <span>PYTORCH · LANGCHAIN · FASTAPI</span>
            <span>OPEN TO ROLES</span>
          </div>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <div style={{
        position: "absolute", bottom: 20, left: 0,
        display: "flex", alignItems: "center", gap: 13,
        font: `9px var(--mono)`, color: "var(--muted)", letterSpacing: ".1em",
      }}>
        <span style={{ color: "var(--red)" }}>01</span>
        <span style={{ width: 45, height: 1, background: "var(--line)", display: "inline-block" }} />
        <span>SCROLL TO EXPLORE</span>
      </div>

      <style>{`
        @media (max-width: 800px) {
          #hero { grid-template-columns: 1fr .8fr; gap: 24px; }
        }
        @media (max-width: 620px) {
          #hero { display: flex; flex-direction: column; padding-top: 62px; padding-bottom: 84px; gap: 48px; }
        }
      `}</style>
    </section>
  );
}
