"use client";

import { APPROACH_PILLARS, OPERATOR, ROADMAP } from "@/data/portfolio";

export default function ApproachModule() {
  return (
    <div className="cc-module-wrap">
      <div className="module-header">
        <div>
          <span className="module-eyebrow">
            MOD_04 // INGENIERÍA &amp; ROADMAP
          </span>
          <h1 className="module-title">
            De la base de datos a la interfaz final.
          </h1>
          <p className="module-sub">
            Metodología pragmática enfocada en sistemas mantenibles, despliegues
            reales y evolución continua hacia arquitectura Cloud e IA.
          </p>
        </div>
      </div>

      <div className="quote-banner">
        <blockquote>&ldquo;{OPERATOR.quote}&rdquo;</blockquote>
      </div>

      <section className="pillars-grid" aria-label="Pilares de trabajo">
        {APPROACH_PILLARS.map((pillar) => (
          <article key={pillar.index} className="pillar-card">
            <span className="pillar-num">PILAR {pillar.index}</span>
            <div>
              <h3>{pillar.title}</h3>
              <div className="pillar-sub">{pillar.subtitle}</div>
            </div>
            <p>{pillar.description}</p>
            <div className="project-tags" style={{ marginTop: "auto" }}>
              {pillar.metrics.map((item) => (
                <span key={item} className="chip">
                  {item}
                </span>
              ))}
            </div>
          </article>
        ))}
      </section>

      <div style={{ marginBottom: 14 }}>
        <span className="module-eyebrow">RUTA DE EVOLUCIÓN 2026 → 2028</span>
      </div>

      <section className="roadmap-grid" aria-label="Roadmap profesional">
        {ROADMAP.map((item) => (
          <article
            key={item.stage}
            className={`roadmap-card${item.status === "active" ? " is-active" : ""}`}
          >
            <div className="roadmap-top">
              <span>{item.stage}</span>
              <span
                style={{
                  color:
                    item.status === "active"
                      ? "var(--accent)"
                      : item.status === "target"
                        ? "var(--accent-2)"
                        : "var(--text-muted)",
                }}
              >
                {item.period}
              </span>
            </div>
            <h4>{item.title}</h4>
            <p>{item.detail}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
