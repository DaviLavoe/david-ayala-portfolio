"use client";

import { useState, type FormEvent } from "react";
import {
  Check,
  Copy,
  ExternalLink,
  Globe,
  MapPin,
  Send,
} from "lucide-react";
import GitHubIcon from "@/components/GitHubIcon";
import { OPERATOR } from "@/data/portfolio";

export default function ContactModule() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState("Aplicación Web Full-Stack (Next.js)");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [copiedGithub, setCopiedGithub] = useState(false);

  const handleCopyGithub = async () => {
    try {
      await navigator.clipboard.writeText(OPERATOR.github);
      setCopiedGithub(true);
      window.setTimeout(() => setCopiedGithub(false), 2000);
    } catch {
      setCopiedGithub(false);
    }
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    setFeedback(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, projectType, message }),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setFeedback({
          type: "error",
          text: data.error ?? "Verifica los campos e inténtalo nuevamente.",
        });
      } else {
        setFeedback({
          type: "success",
          text: data.message ?? "Mensaje registrado correctamente.",
        });
        setName("");
        setEmail("");
        setMessage("");
      }
    } catch {
      setFeedback({
        type: "error",
        text: "Error de conexión al enviar el mensaje.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="cc-module-wrap">
      <div className="module-header">
        <div>
          <span className="module-eyebrow">MOD_06 // CANAL DIRECTO</span>
          <h1 className="module-title">Construyamos algo real.</h1>
          <p className="module-sub">
            Disponible para proyectos web con Next.js, sistemas de gestión a
            medida, automatización de procesos y colaboración en equipos
            Full-Stack.
          </p>
        </div>
      </div>

      <section className="contact-grid">
        <div className="panel-card">
          <span className="module-eyebrow" style={{ marginBottom: 6 }}>
            CANALES VERIFICADOS
          </span>
          <h2
            style={{
              fontFamily: "var(--font-display), sans-serif",
              fontSize: 20,
              fontWeight: 700,
              marginBottom: 8,
            }}
          >
            Conecta con {OPERATOR.shortName}
          </h2>
          <p className="project-desc">
            <MapPin
              size={14}
              style={{
                display: "inline",
                verticalAlign: "-2px",
                marginRight: 6,
                color: "var(--accent)",
              }}
            />
            Pisco, Ica, Perú · {OPERATOR.availability}
          </p>

          <div className="contact-links-list">
            <a
              href={OPERATOR.github}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link-card"
            >
              <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
                <GitHubIcon size={17} style={{ color: "var(--accent)" }} />
                <span>
                  <strong style={{ display: "block", fontSize: 13 }}>
                    GitHub · {OPERATOR.handle}
                  </strong>
                  <small style={{ fontSize: 11.5, color: "var(--text-muted)" }}>
                    Repositorios y código abierto
                  </small>
                </span>
              </span>
              <ExternalLink size={15} />
            </a>

            <a
              href={OPERATOR.prodUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link-card"
            >
              <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
                <Globe size={17} style={{ color: "var(--accent-2)" }} />
                <span>
                  <strong style={{ display: "block", fontSize: 13 }}>
                    Clínica Ángeles de la Salud
                  </strong>
                  <small style={{ fontSize: 11.5, color: "var(--text-muted)" }}>
                    Trabajo real en producción
                  </small>
                </span>
              </span>
              <ExternalLink size={15} />
            </a>

            <a
              href="https://hector-lavoe.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link-card"
            >
              <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
                <Globe size={17} style={{ color: "var(--accent)" }} />
                <span>
                  <strong style={{ display: "block", fontSize: 13 }}>
                    Héctor Lavoe · Tributo SPA
                  </strong>
                  <small style={{ fontSize: 11.5, color: "var(--text-muted)" }}>
                    Demo en vivo (Vue 3 + Docker)
                  </small>
                </span>
              </span>
              <ExternalLink size={15} />
            </a>
          </div>

          <button
            type="button"
            className="btn-secondary"
            style={{ width: "100%", marginTop: 14 }}
            onClick={handleCopyGithub}
          >
            {copiedGithub ? <Check size={15} /> : <Copy size={15} />}
            {copiedGithub
              ? "Enlace de GitHub copiado"
              : "Copiar enlace de GitHub"}
          </button>
        </div>

        <div className="panel-card">
          <span className="module-eyebrow" style={{ marginBottom: 6 }}>
            ENVÍO DE PROPUESTA
          </span>
          <h2
            style={{
              fontFamily: "var(--font-display), sans-serif",
              fontSize: 20,
              fontWeight: 700,
              marginBottom: 14,
            }}
          >
            Mensaje Directo
          </h2>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-field">
              <label htmlFor="contactName">NOMBRE *</label>
              <input
                id="contactName"
                type="text"
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Tu nombre o empresa"
              />
            </div>

            <div className="form-field">
              <label htmlFor="contactEmail">CORREO ELECTRÓNICO *</label>
              <input
                id="contactEmail"
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="nombre@empresa.com"
              />
            </div>

            <div className="form-field">
              <label htmlFor="contactType">TIPO DE COLABORACIÓN</label>
              <select
                id="contactType"
                value={projectType}
                onChange={(event) => setProjectType(event.target.value)}
              >
                <option>Aplicación Web Full-Stack (Next.js)</option>
                <option>Sistema de Gestión / Sector Salud</option>
                <option>API REST &amp; Base de Datos</option>
                <option>Oportunidad Laboral / Prácticas</option>
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="contactMessage">DETALLE DEL PROYECTO *</label>
              <textarea
                id="contactMessage"
                rows={4}
                required
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Cuéntame el objetivo, plazos o requerimientos..."
              />
            </div>

            {feedback && (
              <div
                className={`form-feedback ${
                  feedback.type === "error" ? "is-error" : "is-success"
                }`}
                role="status"
              >
                {feedback.text}
              </div>
            )}

            <button
              type="submit"
              className="btn-primary"
              disabled={submitting}
              style={{ width: "100%" }}
            >
              <Send size={15} />
              {submitting ? "Enviando mensaje..." : "Enviar propuesta"}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
