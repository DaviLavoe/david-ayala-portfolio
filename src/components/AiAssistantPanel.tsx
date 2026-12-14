"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, RotateCcw, Send, Sparkles, X } from "lucide-react";
import { type ModuleId } from "@/data/portfolio";
import { type AssistantResponse } from "@/lib/assistant";

interface ChatMessage {
  id: number;
  role: "user" | "assistant";
  text: string;
  action?: AssistantResponse["action"];
}

interface AiAssistantPanelProps {
  open: boolean;
  externalQuery: { id: number; text: string } | null;
  onClose: () => void;
  onSelectModule: (module: ModuleId) => void;
  onInspectProject: (projectId: string) => void;
}

const STARTER_PROMPTS = [
  "¿Qué hace el Sistema Clínico Integral?",
  "Dame un resumen para reclutador",
  "¿Qué tecnologías usa con Next.js?",
  "¿Cuál es su meta profesional 2028?",
];

const INITIAL_MESSAGE: ChatMessage = {
  id: 1,
  role: "assistant",
  text: "Hola, soy **David.AI**, el asistente del portafolio de David Ayala. Pregúntame sobre sus sistemas en producción, su stack con Next.js, infraestructura Red Hat o su formación en SENATI.",
};

function renderFormattedText(text: string) {
  const segments = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return segments.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return <code key={idx}>{part.slice(1, -1)}</code>;
    }
    return <span key={idx}>{part}</span>;
  });
}

export default function AiAssistantPanel({
  open,
  externalQuery,
  onClose,
  onSelectModule,
  onInspectProject,
}: AiAssistantPanelProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [followUps, setFollowUps] = useState<string[]>(STARTER_PROMPTS);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const seqRef = useRef(2);
  const handledExternalIdRef = useRef<number>(0);

  const sendPrompt = async (promptText: string) => {
    const clean = promptText.trim();
    if (!clean || loading) return;

    const userMsgId = seqRef.current++;
    setMessages((prev) => [
      ...prev,
      { id: userMsgId, role: "user", text: clean },
    ]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: clean }),
      });
      const data = (await response.json()) as AssistantResponse & {
        error?: string;
      };

      const botId = seqRef.current++;
      if (!response.ok || data.error) {
        setMessages((prev) => [
          ...prev,
          {
            id: botId,
            role: "assistant",
            text: data.error ?? "No pude procesar esa consulta.",
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: botId,
            role: "assistant",
            text: data.reply,
            action: data.action,
          },
        ]);
        if (data.followUps?.length) {
          setFollowUps(data.followUps);
        }
      }
    } catch {
      const errId = seqRef.current++;
      setMessages((prev) => [
        ...prev,
        {
          id: errId,
          role: "assistant",
          text: "Hubo un problema al conectar con el asistente del portafolio.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (
      externalQuery &&
      externalQuery.id !== handledExternalIdRef.current &&
      externalQuery.text.trim()
    ) {
      handledExternalIdRef.current = externalQuery.id;
      void sendPrompt(externalQuery.text);
    }
  });

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading, open]);

  if (!open) return null;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    void sendPrompt(input);
  };

  return (
    <aside className="ai-panel" aria-label="Asistente IA de David Ayala">
      <div className="ai-head">
        <div className="ai-title-wrap">
          <span className="ai-badge-icon">
            <Sparkles size={15} />
          </span>
          <div>
            <strong>David.AI · Asistente</strong>
            <small>CONTEXTO VERIFICADO DEL PORTAFOLIO</small>
          </div>
        </div>

        <div style={{ display: "inline-flex", gap: 6 }}>
          <button
            type="button"
            className="top-btn"
            style={{ height: 28, padding: "0 8px" }}
            onClick={() => {
              setMessages([INITIAL_MESSAGE]);
              setFollowUps(STARTER_PROMPTS);
            }}
            title="Reiniciar conversación"
            aria-label="Reiniciar conversación"
          >
            <RotateCcw size={13} />
          </button>
          <button
            type="button"
            className="top-btn"
            style={{ height: 28, padding: "0 8px" }}
            onClick={onClose}
            title="Cerrar asistente"
            aria-label="Cerrar asistente"
          >
            <X size={13} />
          </button>
        </div>
      </div>

      <div className="ai-messages" ref={scrollRef}>
        {messages.map((msg) => (
          <div key={msg.id} className={`ai-msg ${msg.role}`}>
            <div>
              {msg.role === "assistant"
                ? renderFormattedText(msg.text)
                : msg.text}
            </div>

            {msg.action && (
              <button
                type="button"
                className="ai-action-btn"
                onClick={() => {
                  if (msg.action?.lightboxProjectId) {
                    onInspectProject(msg.action.lightboxProjectId);
                  } else if (msg.action?.module) {
                    onSelectModule(msg.action.module);
                  }
                }}
              >
                <span>{msg.action.label}</span>
                <ArrowRight size={12} />
              </button>
            )}
          </div>
        ))}

        {loading && (
          <div className="ai-msg assistant">
            <span style={{ fontFamily: "var(--font-mono), monospace" }}>
              Analizando perfil de David...
            </span>
          </div>
        )}
      </div>

      <div className="ai-prompts">
        {followUps.slice(0, 3).map((prompt) => (
          <button
            key={prompt}
            type="button"
            className="ai-prompt-chip"
            onClick={() => void sendPrompt(prompt)}
          >
            {prompt}
          </button>
        ))}
      </div>

      <form className="ai-composer" onSubmit={handleSubmit}>
        <input
          type="text"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Pregunta sobre proyectos, Next.js, IA..."
          aria-label="Pregunta para David.AI"
        />
        <button
          type="submit"
          className="btn-primary"
          style={{ height: 36, padding: "0 12px" }}
          disabled={loading || !input.trim()}
          aria-label="Enviar pregunta"
        >
          <Send size={14} />
        </button>
      </form>
    </aside>
  );
}
