"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Compass,
  FolderKanban,
  Palette,
  Search,
  Sparkles,
  Terminal,
} from "lucide-react";
import GitHubIcon from "@/components/GitHubIcon";
import {
  MODULES,
  OPERATOR,
  PROJECTS,
  THEMES,
  type ModuleId,
  type ThemeId,
} from "@/data/portfolio";

interface CommandAction {
  id: string;
  label: string;
  group: string;
  hint: string;
  kind: "module" | "project" | "theme" | "toggle" | "external";
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectModule: (module: ModuleId) => void;
  onSelectTheme: (theme: ThemeId) => void;
  onInspectProject: (projectId: string) => void;
  onToggleTerminal: () => void;
  onToggleAi: () => void;
}

export default function CommandPalette({
  open,
  onClose,
  onSelectModule,
  onSelectTheme,
  onInspectProject,
  onToggleTerminal,
  onToggleAi,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const actions = useMemo<CommandAction[]>(() => {
    const moduleActions: CommandAction[] = MODULES.map((mod) => ({
      id: `mod-${mod.id}`,
      label: `Ir a ${mod.label}`,
      group: "Módulos",
      hint: `Atajo ${mod.shortcut}`,
      kind: "module",
      run: () => onSelectModule(mod.id),
    }));

    const projectActions: CommandAction[] = PROJECTS.map((proj) => ({
      id: `proj-${proj.id}`,
      label: `Proyecto ${proj.index}: ${proj.title}`,
      group: "Proyectos",
      hint: proj.status,
      kind: "project",
      run: () => onInspectProject(proj.id),
    }));

    const themeActions: CommandAction[] = THEMES.map((theme) => ({
      id: `theme-${theme.id}`,
      label: `Tema: ${theme.name} (${theme.mode})`,
      group: "Apariencia",
      hint: theme.description,
      kind: "theme",
      run: () => onSelectTheme(theme.id),
    }));

    const systemActions: CommandAction[] = [
      {
        id: "toggle-terminal",
        label: "Alternar Consola Interactiva",
        group: "Herramientas",
        hint: "Ctrl + `",
        kind: "toggle",
        run: onToggleTerminal,
      },
      {
        id: "toggle-ai",
        label: "Alternar Asistente IA (David.AI)",
        group: "Herramientas",
        hint: "Ctrl + J",
        kind: "toggle",
        run: onToggleAi,
      },
      {
        id: "open-github",
        label: "Abrir GitHub @DaviLavoe",
        group: "Enlaces externos",
        hint: "github.com",
        kind: "external",
        run: () => window.open(OPERATOR.github, "_blank", "noopener,noreferrer"),
      },
    ];

    return [...moduleActions, ...projectActions, ...systemActions, ...themeActions];
  }, [
    onInspectProject,
    onSelectModule,
    onSelectTheme,
    onToggleAi,
    onToggleTerminal,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setSelectedIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  useEffect(() => {
    if (selectedIndex >= filtered.length) {
      setSelectedIndex(0);
    }
  }, [filtered.length, selectedIndex]);

  if (!open) return null;

  const execute = (action: CommandAction | undefined) => {
    if (!action) return;
    action.run();
    onClose();
  };

  const renderIcon = (kind: CommandAction["kind"]) => {
    switch (kind) {
      case "module":
        return <Compass size={15} />;
      case "project":
        return <FolderKanban size={15} />;
      case "theme":
        return <Palette size={15} />;
      case "external":
        return <GitHubIcon size={15} />;
      default:
        return kind === "toggle" ? <Terminal size={15} /> : <Sparkles size={15} />;
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Paleta de comandos"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="cmd-modal">
        <div className="cmd-input-wrap">
          <Search size={16} style={{ color: "var(--accent)" }} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                event.preventDefault();
                onClose();
              } else if (event.key === "ArrowDown") {
                event.preventDefault();
                setSelectedIndex((prev) =>
                  filtered.length ? (prev + 1) % filtered.length : 0
                );
              } else if (event.key === "ArrowUp") {
                event.preventDefault();
                setSelectedIndex((prev) =>
                  filtered.length
                    ? (prev - 1 + filtered.length) % filtered.length
                    : 0
                );
              } else if (event.key === "Enter") {
                event.preventDefault();
                execute(filtered[selectedIndex]);
              }
            }}
            placeholder="Escribe un módulo, proyecto, tema o herramienta..."
          />
          <kbd className="kbd">ESC</kbd>
        </div>

        <div className="cmd-results">
          {filtered.length === 0 ? (
            <div
              style={{
                padding: "20px 12px",
                textAlign: "center",
                fontSize: 13,
                color: "var(--text-muted)",
              }}
            >
              No se encontraron comandos para &ldquo;{query}&rdquo;.
            </div>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={`cmd-item${idx === selectedIndex ? " is-active" : ""}`}
                onMouseEnter={() => setSelectedIndex(idx)}
                onClick={() => execute(item)}
              >
                <span className="cmd-item-left">
                  {renderIcon(item.kind)}
                  <span style={{ fontSize: 13, fontWeight: 600 }}>
                    {item.label}
                  </span>
                </span>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                  <small>{item.hint}</small>
                  <ArrowRight size={13} />
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
