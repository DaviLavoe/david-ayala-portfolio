"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Terminal as TerminalIcon, X } from "lucide-react";
import {
  MODULES,
  OPERATOR,
  PROJECTS,
  ROADMAP,
  STACK_LAYERS,
  THEMES,
  type ModuleId,
  type ThemeId,
} from "@/data/portfolio";

interface LogEntry {
  id: number;
  kind: "cmd" | "out" | "err";
  text: string;
}

interface TerminalDrawerProps {
  open: boolean;
  onClose: () => void;
  onSelectModule: (module: ModuleId) => void;
  onSelectTheme: (theme: ThemeId) => void;
  onInspectProject: (projectId: string) => void;
  onAskAi: (question: string) => void;
}

const KNOWN_COMMANDS = [
  "help",
  "whoami",
  "projects",
  "stack",
  "open",
  "inspect",
  "theme",
  "roadmap",
  "status",
  "ai",
  "clear",
];

export default function TerminalDrawer({
  open,
  onClose,
  onSelectModule,
  onSelectTheme,
  onInspectProject,
  onAskAi,
}: TerminalDrawerProps) {
  const [logs, setLogs] = useState<LogEntry[]>([
    {
      id: 1,
      kind: "out",
      text: "Consola interactiva de David Ayala (@DaviLavoe) lista. Escribe 'help' para ver los comandos.",
    },
  ]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const seqRef = useRef(2);

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [logs, open]);

  if (!open) return null;

  const appendLog = (kind: LogEntry["kind"], text: string) => {
    const id = seqRef.current++;
    setLogs((prev) => [...prev, { id, kind, text }]);
  };

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    appendLog("cmd", `davilavoe@pisco:~$ ${trimmed}`);
    setHistory((prev) => [trimmed, ...prev.slice(0, 29)]);
    setHistoryIdx(-1);

    const [cmdRaw, ...rest] = trimmed.split(/\s+/);
    const cmd = cmdRaw.toLowerCase();
    const arg = rest.join(" ").trim();

    switch (cmd) {
      case "help": {
        appendLog(
          "out",
          [
            "Comandos disponibles:",
            "  whoami              -> Información del operador",
            "  projects            -> Lista los 4 proyectos reales",
            "  stack [capa]        -> Lista tecnologías (frontend|backend|database|infra|ai)",
            "  open <modulo>       -> Abre módulo (overview|projects|stack|approach|profile|contact)",
            "  inspect <id>        -> Abre captura (sistema-clinico|clinica-web|hector-lavoe)",
            "  theme <id>          -> Cambia tema (emerald|cobalt|redhat|blueprint)",
            "  roadmap             -> Muestra ruta SENATI -> Meta Cloud 2028",
            "  status              -> Telemetría del sistema",
            "  ai <pregunta>       -> Consulta al asistente David.AI",
            "  clear               -> Limpia la consola",
          ].join("\n")
        );
        break;
      }

      case "whoami": {
        appendLog(
          "out",
          `${OPERATOR.name} (${OPERATOR.handle})\nRol: ${OPERATOR.roleTitle}\nUbicación: ${OPERATOR.location} · ${OPERATOR.institution}\nGitHub: ${OPERATOR.github}`
        );
        break;
      }

      case "projects": {
        const lines = PROJECTS.map(
          (p) => `[${p.index}] ${p.title} (${p.status}) — id: ${p.id}`
        );
        appendLog("out", lines.join("\n"));
        break;
      }

      case "stack": {
        const target = arg.toLowerCase();
        const layers = target
          ? STACK_LAYERS.filter((l) => l.id === target)
          : STACK_LAYERS;
        if (layers.length === 0) {
          appendLog(
            "err",
            `Capa '${arg}' no encontrada. Usa: frontend, backend, database, infra, ai.`
          );
        } else {
          const text = layers
            .map(
              (l) =>
                `${l.index} · ${l.title}: ${l.technologies.map((t) => t.name).join(", ")}`
            )
            .join("\n");
          appendLog("out", text);
        }
        break;
      }

      case "open": {
        const modMap: Record<string, ModuleId> = {
          overview: "overview",
          inicio: "overview",
          projects: "projects",
          proyectos: "projects",
          stack: "stack",
          approach: "approach",
          enfoque: "approach",
          profile: "profile",
          perfil: "profile",
          contact: "contact",
          contacto: "contact",
        };
        const target = modMap[arg.toLowerCase()];
        if (!target) {
          appendLog(
            "err",
            `Módulo inválido. Opciones: ${MODULES.map((m) => m.id).join(", ")}`
          );
        } else {
          onSelectModule(target);
          appendLog("out", `Navegando al módulo '${target}'...`);
        }
        break;
      }

      case "inspect": {
        const aliasMap: Record<string, string> = {
          sistema: "sistema-clinico",
          "sistema-clinico": "sistema-clinico",
          clinico: "sistema-clinico",
          clinica: "clinica-web",
          "clinica-web": "clinica-web",
          lavoe: "hector-lavoe",
          "hector-lavoe": "hector-lavoe",
          rc: "rc-system",
          "rc-system": "rc-system",
        };
        const resolved = aliasMap[arg.toLowerCase()];
        if (!resolved) {
          appendLog(
            "err",
            "Uso: inspect <sistema-clinico | clinica-web | hector-lavoe>"
          );
        } else {
          onInspectProject(resolved);
          appendLog("out", `Inspeccionando '${resolved}'...`);
        }
        break;
      }

      case "theme": {
        const found = THEMES.find((t) => t.id === arg.toLowerCase());
        if (!found) {
          appendLog(
            "err",
            `Temas disponibles: ${THEMES.map((t) => t.id).join(", ")}`
          );
        } else {
          onSelectTheme(found.id);
          appendLog("out", `Tema cambiado a '${found.name}'.`);
        }
        break;
      }

      case "roadmap": {
        appendLog(
          "out",
          ROADMAP.map(
            (r) => `${r.stage} (${r.period}): ${r.title}`
          ).join("\n")
        );
        break;
      }

      case "status": {
        appendLog(
          "out",
          "Engine: Next.js 15 + React 19 + TypeScript\nEstado: ONLINE · Disponible para proyectos Web & Full-Stack\nProducción: clinicaangelesdelasalud.com + Intranet Clínica Red Hat"
        );
        break;
      }

      case "ai": {
        if (!arg) {
          appendLog("err", "Uso: ai <tu pregunta sobre David>");
        } else {
          onAskAi(arg);
          appendLog("out", `Enviando consulta a David.AI: "${arg}"`);
        }
        break;
      }

      case "clear": {
        setLogs([]);
        break;
      }

      default: {
        appendLog(
          "err",
          `Comando no reconocido: '${cmd}'. Escribe 'help' para ver las opciones.`
        );
      }
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      runCommand(input);
      setInput("");
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (history.length === 0) return;
      const next = Math.min(historyIdx + 1, history.length - 1);
      setHistoryIdx(next);
      setInput(history[next]);
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput("");
      } else {
        const next = historyIdx - 1;
        setHistoryIdx(next);
        setInput(history[next]);
      }
    } else if (event.key === "Tab") {
      event.preventDefault();
      const val = input.trim().toLowerCase();
      if (!val) return;
      const match = KNOWN_COMMANDS.find((c) => c.startsWith(val));
      if (match) {
        setInput(match + " ");
      }
    }
  };

  return (
    <section className="terminal-drawer" aria-label="Consola interactiva">
      <div className="terminal-bar">
        <div className="terminal-title">
          <TerminalIcon size={13} style={{ color: "var(--accent)" }} />
          <span>CONSOLA DE COMANDOS · davilavoe@pisco</span>
        </div>

        <div className="terminal-quick-chips">
          {["help", "projects", "stack", "roadmap"].map((quick) => (
            <button
              key={quick}
              type="button"
              className="terminal-chip"
              onClick={() => runCommand(quick)}
            >
              {quick}
            </button>
          ))}
          <button
            type="button"
            className="terminal-chip"
            onClick={onClose}
            aria-label="Cerrar consola"
          >
            <X size={12} style={{ verticalAlign: "-2px" }} />
          </button>
        </div>
      </div>

      <div
        className="terminal-body"
        ref={bodyRef}
        onClick={() => inputRef.current?.focus()}
      >
        {logs.map((entry) => (
          <div key={entry.id} className={`term-line ${entry.kind}`}>
            {entry.text}
          </div>
        ))}
      </div>

      <div className="term-input-row">
        <span className="term-prompt">davilavoe@pisco:~$</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Escribe un comando (ej. help, projects, open stack, ai next.js)..."
          aria-label="Entrada de comandos"
        />
      </div>
    </section>
  );
}
