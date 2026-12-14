"use client";

import { useState } from "react";
import {
  CheckCircle2,
  ExternalLink,
  Globe,
  Lock,
  Maximize2,
} from "lucide-react";
import GitHubIcon from "@/components/GitHubIcon";
import { PROJECTS, type ProjectCategory } from "@/data/portfolio";
import { type LightboxItem } from "@/components/LightboxModal";

interface ProjectsModuleProps {
  onOpenLightbox: (item: LightboxItem) => void;
}

const PROJECT_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "Todos (04)" },
  { id: "salud", label: "Sector Salud (02)" },
  { id: "frontend", label: "Frontend SPA (01)" },
  { id: "fullstack", label: "Full-Stack API (01)" },
];

export default function ProjectsModule({ onOpenLightbox }: ProjectsModuleProps) {
  const [filter, setFilter] = useState<ProjectCategory>("all");

  const visibleProjects = PROJECTS.filter(
    (proj) => filter === "all" || proj.category === filter
  );

  return (
    <div className="cc-module-wrap">
      <div className="module-header">
        <div>
          <span className="module-eyebrow">
            MOD_02 // SISTEMAS EN PRODUCCIÓN
          </span>
          <h1 className="module-title">Proyectos Reales &amp; Código Abierto</h1>
          <p className="module-sub">
            Software implementado para clínicas reales en Pisco y aplicaciones
            web modernas con arquitecturas limpias. Haz clic en cualquier captura
            para inspeccionarla a tamaño completo.
          </p>
        </div>
      </div>

      <div className="filter-bar">
        <div
          className="filter-pills"
          role="tablist"
          aria-label="Filtrar proyectos"
        >
          {PROJECT_FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={filter === item.id}
              className={`filter-pill${filter === item.id ? " is-active" : ""}`}
              onClick={() => setFilter(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="projects-layout">
        {visibleProjects.map((project) => {
          const isWide = Boolean(project.panoramic || !project.image);

          return (
            <article
              key={project.id}
              className={`project-card${isWide ? " is-wide" : ""}`}
            >
              <div className="project-card-top">
                <div>
                  <div className="project-kicker-row">
                    <span className="project-num">{project.index}</span>
                    <span className="project-kicker">{project.kicker}</span>
                  </div>
                  <h2 className="project-title">{project.title}</h2>
                </div>

                <span className={`status-tag ${project.statusTone}`}>
                  {project.status}
                </span>
              </div>

              {/* Screenshot Showcase Frame */}
              {project.image && (
                <figure className="showcase-frame">
                  <div className="showcase-frame-bar">
                    <span className="showcase-frame-url">
                      <Globe size={12} />
                      {project.frameLabel}
                    </span>
                    <button
                      type="button"
                      className="zoom-action-btn"
                      onClick={() =>
                        onOpenLightbox({
                          src: project.image!,
                          title: project.title,
                          caption: project.privacyNote
                            ? `${project.title} — ${project.privacyNote}`
                            : project.title,
                          liveUrl: project.liveUrl,
                        })
                      }
                    >
                      <Maximize2 size={11} />
                      AMPLIAR
                    </button>
                  </div>

                  <button
                    type="button"
                    className={
                      project.panoramic ? "panoramic-img-btn" : "frame-img-btn"
                    }
                    onClick={() =>
                      onOpenLightbox({
                        src: project.image!,
                        title: project.title,
                        caption: project.privacyNote
                          ? `${project.title} — ${project.privacyNote}`
                          : project.title,
                        liveUrl: project.liveUrl,
                      })
                    }
                    aria-label={`Ampliar captura de ${project.title}`}
                  >
                    <img
                      src={project.image}
                      alt={project.imageAlt ?? project.title}
                      loading="lazy"
                    />
                  </button>
                </figure>
              )}

              {/* Architecture Flow Pipeline */}
              {project.architectureFlow && (
                <div
                  className="arch-flow"
                  aria-label={`Arquitectura de ${project.title}`}
                >
                  {project.architectureFlow.map((node, idx) => (
                    <span
                      key={node}
                      style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
                    >
                      <span className="arch-node">{node}</span>
                      {idx < project.architectureFlow!.length - 1 && (
                        <span className="arch-arrow" aria-hidden="true">
                          →
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              )}

              <p className="project-desc">{project.description}</p>

              <ul className="project-highlights">
                {project.highlights.map((point) => (
                  <li key={point}>
                    <CheckCircle2 size={14} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="project-footer">
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="chip">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="project-links">
                  {project.privacyNote && (
                    <span className="privacy-note">
                      <Lock size={12} />
                      {project.privacyNote}
                    </span>
                  )}

                  {project.image && !project.liveUrl && (
                    <button
                      type="button"
                      className="btn-primary"
                      style={{ height: 36, padding: "0 14px", fontSize: 12 }}
                      onClick={() =>
                        onOpenLightbox({
                          src: project.image!,
                          title: project.title,
                          caption: `${project.title} — ${project.privacyNote ?? ""}`,
                        })
                      }
                    >
                      <Maximize2 size={13} />
                      Ver interfaz completa
                    </button>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary"
                      style={{ height: 36, padding: "0 14px", fontSize: 12 }}
                    >
                      Visitar sitio
                      <ExternalLink size={13} />
                    </a>
                  )}

                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary"
                      style={{ height: 36, padding: "0 14px", fontSize: 12 }}
                    >
                      <GitHubIcon size={13} />
                      Código GitHub
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
