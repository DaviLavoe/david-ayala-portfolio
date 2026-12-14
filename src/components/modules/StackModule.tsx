"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import {
  STACK_FILTERS,
  STACK_LAYERS,
  type StackCategory,
} from "@/data/portfolio";

export default function StackModule() {
  const [activeLayer, setActiveLayer] = useState<StackCategory>("all");
  const [query, setQuery] = useState("");

  const filteredLayers = useMemo(() => {
    const q = query.trim().toLowerCase();

    return STACK_LAYERS.filter(
      (layer) => activeLayer === "all" || layer.id === activeLayer
    )
      .map((layer) => {
        if (!q) return layer;
        const matchingTechs = layer.technologies.filter(
          (tech) =>
            tech.name.toLowerCase().includes(q) ||
            tech.role.toLowerCase().includes(q)
        );
        const layerMatches =
          layer.title.toLowerCase().includes(q) ||
          layer.summary.toLowerCase().includes(q);
        return {
          ...layer,
          technologies: layerMatches ? layer.technologies : matchingTechs,
        };
      })
      .filter((layer) => layer.technologies.length > 0);
  }, [activeLayer, query]);

  return (
    <div className="cc-module-wrap">
      <div className="module-header">
        <div>
          <span className="module-eyebrow">
            MOD_03 // ARQUITECTURA POR CAPAS
          </span>
          <h1 className="module-title">Stack Tecnológico</h1>
          <p className="module-sub">
            Herramientas reales organizadas por responsabilidad técnica: desde
            Next.js y React en el cliente hasta Red Hat, Docker y Deep Learning.
          </p>
        </div>
      </div>

      <div className="stack-toolbar">
        <div
          className="filter-pills"
          role="tablist"
          aria-label="Filtrar capas tecnológicas"
        >
          {STACK_FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={activeLayer === item.id}
              className={`filter-pill${activeLayer === item.id ? " is-active" : ""}`}
              onClick={() => setActiveLayer(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <label className="search-box" aria-label="Buscar tecnología">
          <Search size={14} style={{ color: "var(--text-muted)" }} />
          <input
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Filtrar (ej. Next.js, PHP, Docker)..."
          />
        </label>
      </div>

      {filteredLayers.length === 0 ? (
        <div className="panel-card" style={{ textAlign: "center", padding: 36 }}>
          <p className="project-desc">
            No se encontraron tecnologías para &ldquo;{query}&rdquo;.
          </p>
        </div>
      ) : (
        <div className="stack-layers-grid">
          {filteredLayers.map((layer) => {
            const isFull =
              filteredLayers.length === 1 || layer.id === "ai";
            return (
              <article
                key={layer.id}
                className={`layer-card${isFull ? " is-full" : ""}`}
              >
                <div className="layer-head">
                  <div>
                    <div className="layer-kicker">
                      {layer.index} // {layer.kicker}
                    </div>
                    <h2 className="layer-title">{layer.title}</h2>
                  </div>
                  <span className="layer-count">
                    {layer.technologies.length} tech
                  </span>
                </div>

                <p className="layer-summary">{layer.summary}</p>

                <div className="tech-grid">
                  {layer.technologies.map((tech) => (
                    <span
                      key={tech.name}
                      className={`tech-pill${tech.highlight ? " is-highlight" : ""}`}
                    >
                      <span>{tech.name}</span>
                      <small>{tech.role}</small>
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
