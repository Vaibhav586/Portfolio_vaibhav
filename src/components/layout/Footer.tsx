"use client";
import { data } from "@/lib/data";

export default function Footer() {
  const links = ["About", "Experience", "Projects", "Research", "Skills", "Contact"];

  return (
    <footer style={{ background: "var(--ink)", color: "white" }}>
      <div className="container-main" style={{ minHeight: 82, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 20, flexWrap: "wrap", paddingBlock: 16 }}>
        <p style={{ margin: 0, color: "#aaa69f", fontSize: 10, fontFamily: "var(--mono)" }}>
          © {new Date().getFullYear()} Vaibhav · AI & ML Engineer · SRMIST
        </p>
        <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
          {links.map(l => (
            <button key={l}
              onClick={() => document.getElementById(l.toLowerCase())?.scrollIntoView({ behavior: "smooth" })}
              style={{ background: "none", border: "none", cursor: "pointer", color: "#aaa69f", fontSize: 10, fontFamily: "var(--mono)", letterSpacing: ".06em", transition: "color .2s" }}
              onMouseEnter={e => (e.currentTarget.style.color = "white")}
              onMouseLeave={e => (e.currentTarget.style.color = "#aaa69f")}
            >{l.toUpperCase()}</button>
          ))}
        </div>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          style={{ background: "none", border: "none", cursor: "pointer", color: "#aaa69f", fontSize: 10, fontFamily: "var(--mono)", transition: "color .2s" }}
          onMouseEnter={e => (e.currentTarget.style.color = "white")}
          onMouseLeave={e => (e.currentTarget.style.color = "#aaa69f")}
        >↑ BACK TO TOP</button>
      </div>
    </footer>
  );
}
