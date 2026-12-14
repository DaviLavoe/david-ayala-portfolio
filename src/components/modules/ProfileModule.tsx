"use client";

import { Maximize2 } from "lucide-react";
import { OPERATOR, PROFILE_HIGHLIGHTS } from "@/data/portfolio";
import { type LightboxItem } from "@/components/LightboxModal";

interface ProfileModuleProps {
  onOpenLightbox: (item: LightboxItem) => void;
}

export default function ProfileModule({ onOpenLightbox }: ProfileModuleProps) {
  return (
    <div className="cc-module-wrap">
      <div className="module-header">
        <div>
          <span className="module-eyebrow">
            MOD_05 // IDENTIDAD DEL OPERADOR
          </span>
          <h1 className="module-title">Perfil, SENATI &amp; Horizonte</h1>
          <p className="module-sub">
            Más allá del editor de código: formación técnica en Pisco, visión
            hacia Cloud 2028 y pasatiempos competitivos.
          </p>
        </div>
      </div>

      <section className="profile-hero">
        <div className="profile-photo-box">
          <img
            src={OPERATOR.avatar}
            alt={`Fotografía de ${OPERATOR.name}`}
          />
        </div>

        <div>
          <span className="chip chip-accent" style={{ marginBottom: 10 }}>
            EXPEDIENTE TÉCNICO // {OPERATOR.handle}
          </span>
          <h2
            style={{
              fontFamily: "var(--font-display), sans-serif",
              fontSize: 26,
              fontWeight: 700,
              marginBottom: 8,
            }}
          >
            {OPERATOR.name}
          </h2>
          <p className="project-desc">{OPERATOR.bio}</p>

          <div className="spec-grid">
            <div className="spec-item">
              <small>UBICACIÓN BASE</small>
              <strong>{OPERATOR.location}</strong>
            </div>
            <div className="spec-item">
              <small>INSTITUCIÓN</small>
              <strong>SENATI · Ing. Software con IA</strong>
            </div>
            <div className="spec-item">
              <small>ESPECIALIDAD</small>
              <strong>Next.js · Full-Stack · Sector Salud</strong>
            </div>
            <div className="spec-item">
              <small>OBJETIVO 2028</small>
              <strong>Senior Dev · AWS &amp; Azure</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="highlights-grid">
        {PROFILE_HIGHLIGHTS.map((item) => (
          <article
            key={item.kicker}
            className={`highlight-card tone-${item.tone}`}
          >
            <small>{item.kicker}</small>
            <h3>{item.title}</h3>
            <p>{item.detail}</p>
          </article>
        ))}
      </section>

      <section className="collage-card">
        <div>
          <span className="module-eyebrow" style={{ marginBottom: 6 }}>
            ARTE EDITORIAL PERSONALIZADO
          </span>
          <h3
            style={{
              fontFamily: "var(--font-display), sans-serif",
              fontSize: 20,
              fontWeight: 700,
              marginBottom: 8,
            }}
          >
            Collage Identidad · Redes Neuronales &amp; Retrato
          </h3>
          <p className="project-desc" style={{ marginBottom: 14 }}>
            Composición visual que une tu retrato con diagramas de redes
            neuronales e ingeniería de software. Haz clic para verla a tamaño
            completo.
          </p>
          <button
            type="button"
            className="btn-secondary"
            style={{ height: 36, padding: "0 14px", fontSize: 12 }}
            onClick={() =>
              onOpenLightbox({
                src: OPERATOR.collage,
                title: "Collage Editorial — David Ayala",
                caption:
                  "Collage editorial con retrato de David Ayala y redes neuronales",
              })
            }
          >
            <Maximize2 size={13} />
            Ver collage en alta resolución
          </button>
        </div>

        <button
          type="button"
          className="collage-thumb"
          onClick={() =>
            onOpenLightbox({
              src: OPERATOR.collage,
              title: "Collage Editorial — David Ayala",
              caption:
                "Collage editorial con retrato de David Ayala y redes neuronales",
            })
          }
          aria-label="Ampliar collage editorial"
        >
          <img
            src={OPERATOR.collage}
            alt="Collage editorial con retrato de David Ayala"
          />
        </button>
      </section>
    </div>
  );
}
