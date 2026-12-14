"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  Cpu,
  ExternalLink,
  FolderKanban,
  Layers,
  Maximize2,
  Server,
  Sparkles,
  Terminal,
} from "lucide-react";
import {
  OPERATOR,
  PROJECTS,
  STACK_LAYERS,
  type ModuleId,
} from "@/data/portfolio";
import { type LightboxItem } from "@/components/LightboxModal";

interface OverviewModuleProps {
  onSelectModule: (module: ModuleId) => void;
  onOpenTerminal: () => void;
  onOpenAi: () => void;
  onOpenLightbox: (item: LightboxItem) => void;
}

export default function OverviewModule({
  onSelectModule,
  onOpenTerminal,
  onOpenAi,
  onOpenLightbox,
}: OverviewModuleProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedLength, setTypedLength] = useState(
    OPERATOR.typewriterRoles[0].length
  );
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentText = OPERATOR.typewriterRoles[roleIndex];
    let delay = deleting ? 32 : 55;

    if (!deleting && typedLength === currentText.length) {
      delay = 1800;
    } else if (deleting && typedLength === 0) {
      delay = 280;
    }

    const timer = window.setTimeout(() => {
      if (!deleting && typedLength === currentText.length) {
        setDeleting(true);
      } else if (deleting && typedLength === 0) {
        setDeleting(false);
        setRoleIndex((prev) => (prev + 1) % OPERATOR.typewriterRoles.length);
      } else {
        setTypedLength((prev) => prev + (deleting ? -1 : 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [deleting, roleIndex, typedLength]);

  const flagship = PROJECTS[0];
  const visibleTyped = OPERATOR.typewriterRoles[roleIndex].slice(
    0,
    typedLength
  );

  return (
    <div className="cc-module-wrap">
      <div className="module-header">
        <div>
          <span className="module-eyebrow">MOD_01 // TELEMETRÍA GENERAL</span>
          <h1 className="module-title">Centro de Mando de Ingeniería</h1>
          <p className="module-sub">
            Portafolio interactivo construido en Next.js 15 &amp; TypeScript.
            Explora proyectos en producción, stack por capas, consola o consulta
            al asistente IA.
          </p>
        </div>
        <span className="chip chip-accent">
          <Sparkles size={13} />
          Next.js 15 · App Router
        </span>
      </div>

      {/* Hero Bento Card */}
      <section className="hero-bento">
        <div className="hero-copy-col">
          <div>
            <span className="chip chip-accent">
              DISPONIBLE · WEB &amp; FULL-STACK
            </span>
            <h2 className="hero-h1">
              Construyo software
              <br />
              en <span>producción.</span>
            </h2>
            <div className="typewriter-line" aria-live="polite">
              <span>$ role --active &quot;{visibleTyped}&quot;</span>
              <span className="type-cursor" aria-hidden="true" />
            </div>
          </div>

          <p className="hero-bio">
            Soy <strong>{OPERATOR.name}</strong> ({OPERATOR.handle}).{" "}
            {OPERATOR.bio}
          </p>

          <div className="hero-actions">
            <button
              type="button"
              className="btn-primary"
              onClick={() => onSelectModule("projects")}
            >
              <FolderKanban size={16} />
              Explorar Proyectos (04)
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={onOpenTerminal}
            >
              <Terminal size={16} />
              Abrir Consola
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={onOpenAi}
            >
              <Sparkles size={16} />
              Preguntar a mi IA
            </button>
          </div>
        </div>

        {/* Clean Portrait Card */}
        <div className="hero-portrait-card">
          <div className="hero-portrait-head">
            <span>OPERADOR // DAVILAVOE</span>
            <span>PISCO, PE</span>
          </div>
          <div className="hero-portrait-img-wrap">
            <img
              src={OPERATOR.avatar}
              alt={`Retrato profesional de ${OPERATOR.name}`}
            />
          </div>
          <div className="hero-portrait-foot">
            <strong>SENATI · Ing. Software IA</strong>
            <span>VERIFICADO</span>
          </div>
        </div>
      </section>

      {/* 4 Telemetry KPI Cards */}
      <section className="kpi-grid" aria-label="Indicadores clave">
        <button
          type="button"
          className="kpi-card"
          onClick={() => onSelectModule("projects")}
        >
          <div className="kpi-top">
            <span>SISTEMAS ACTIVOS</span>
            <FolderKanban size={15} style={{ color: "var(--accent)" }} />
          </div>
          <div className="kpi-value">04 Proyectos</div>
          <div className="kpi-note">2 en producción clínica real + OSS</div>
        </button>

        <button
          type="button"
          className="kpi-card"
          onClick={() => onSelectModule("stack")}
        >
          <div className="kpi-top">
            <span>ARQUITECTURA</span>
            <Layers size={15} style={{ color: "var(--accent-2)" }} />
          </div>
          <div className="kpi-value">05 Capas</div>
          <div className="kpi-note">Next.js, PHP, Node, MySQL, IA</div>
        </button>

        <button
          type="button"
          className="kpi-card"
          onClick={() => onSelectModule("approach")}
        >
          <div className="kpi-top">
            <span>INFRAESTRUCTURA</span>
            <Server size={15} style={{ color: "var(--accent)" }} />
          </div>
          <div className="kpi-value">Red Hat · IP Fija</div>
          <div className="kpi-note">Docker, WampServer, Vercel</div>
        </button>

        <button
          type="button"
          className="kpi-card"
          onClick={() => onSelectModule("profile")}
        >
          <div className="kpi-top">
            <span>HORIZONTE CLOUD</span>
            <Cpu size={15} style={{ color: "var(--accent-2)" }} />
          </div>
          <div className="kpi-value">Meta 2028</div>
          <div className="kpi-note">Senior + Certificaciones AWS/Azure</div>
        </button>
      </section>

      {/* Flagship Spotlight + Quick Stack */}
      <section className="overview-split">
        <article className="panel-card">
          <div className="spotlight-head">
            <div>
              <span
                className="module-eyebrow"
                style={{ marginBottom: 4, fontSize: 10 }}
              >
                SISTEMA DESTACADO EN INTRANET
              </span>
              <h2>{flagship.title}</h2>
            </div>
            <button
              type="button"
              className="btn-secondary"
              style={{ height: 34, padding: "0 12px", fontSize: 12 }}
              onClick={() => onSelectModule("projects")}
            >
              Ver todos <ArrowRight size={14} />
            </button>
          </div>

          <div className="showcase-frame" style={{ marginBottom: 14 }}>
            <div className="showcase-frame-bar">
              <span className="showcase-frame-url">{flagship.frameLabel}</span>
              <button
                type="button"
                className="zoom-action-btn"
                onClick={() =>
                  onOpenLightbox({
                    src: flagship.image!,
                    title: flagship.title,
                    caption: `${flagship.title} — ${flagship.privacyNote}`,
                  })
                }
              >
                <Maximize2 size={11} />
                AMPLIAR
              </button>
            </div>
            <button
              type="button"
              className="panoramic-img-btn"
              onClick={() =>
                onOpenLightbox({
                  src: flagship.image!,
                  title: flagship.title,
                  caption: `${flagship.title} — ${flagship.privacyNote}`,
                })
              }
              aria-label="Ampliar captura del Sistema Clínico Integral"
            >
              <img src={flagship.image!} alt={flagship.imageAlt} />
            </button>
          </div>

          <p className="project-desc">{flagship.description}</p>
        </article>

        <article className="panel-card">
          <div className="spotlight-head">
            <div>
              <span
                className="module-eyebrow"
                style={{ marginBottom: 4, fontSize: 10 }}
              >
                NÚCLEO TECNOLÓGICO
              </span>
              <h2>Stack Principal</h2>
            </div>
          </div>

          <p className="project-desc">
            Combinación de desarrollo web moderno con <strong>Next.js</strong>,
            sistemas clínicos robustos en PHP/MySQL y formación en{" "}
            <strong>Deep Learning</strong>.
          </p>

          <div className="quick-stack-list">
            {STACK_LAYERS.flatMap((layer) =>
              layer.technologies.filter((tech) => tech.highlight)
            ).map((tech) => (
              <span key={tech.name} className="chip chip-accent">
                {tech.name}
              </span>
            ))}
          </div>

          <div
            style={{
              marginTop: 18,
              paddingTop: 14,
              borderTop: "1px solid var(--border)",
              display: "flex",
              flexDirection: "column",
              gap: 8,
            }}
          >
            <button
              type="button"
              className="btn-secondary"
              style={{ width: "100%", justifyContent: "space-between" }}
              onClick={() => onSelectModule("stack")}
            >
              <span>Inspeccionar las 5 capas</span>
              <ArrowRight size={14} />
            </button>
            <a
              href={OPERATOR.prodUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              style={{ width: "100%", justifyContent: "space-between" }}
            >
              <span>Web en producción (Clínica)</span>
              <ExternalLink size={14} />
            </a>
          </div>
        </article>
      </section>
    </div>
  );
}
