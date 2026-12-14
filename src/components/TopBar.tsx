"use client";

import { useEffect, useRef, useState } from "react";
import {
  Check,
  ChevronDown,
  Menu,
  Palette,
  Search,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";
import { MODULES, THEMES, type ModuleId, type ThemeId } from "@/data/portfolio";

interface TopBarProps {
  activeModule: ModuleId;
  theme: ThemeId;
  terminalOpen: boolean;
  aiOpen: boolean;
  mobileNavOpen: boolean;
  onSelectModule: (module: ModuleId) => void;
  onSelectTheme: (theme: ThemeId) => void;
  onToggleTerminal: () => void;
  onToggleAi: () => void;
  onToggleMobileNav: () => void;
  onOpenCommandPalette: () => void;
}

export default function TopBar({
  activeModule,
  theme,
  terminalOpen,
  aiOpen,
  mobileNavOpen,
  onSelectModule,
  onSelectTheme,
  onToggleTerminal,
  onToggleAi,
  onToggleMobileNav,
  onOpenCommandPalette,
}: TopBarProps) {
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const themeWrapRef = useRef<HTMLDivElement | null>(null);

  const currentModule =
    MODULES.find((item) => item.id === activeModule) ?? MODULES[0];
  const currentTheme =
    THEMES.find((item) => item.id === theme) ?? THEMES[0];

  useEffect(() => {
    if (!themeMenuOpen) return;
    const handleOutside = (event: MouseEvent) => {
      if (
        themeWrapRef.current &&
        !themeWrapRef.current.contains(event.target as Node)
      ) {
        setThemeMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [themeMenuOpen]);

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          type="button"
          className="mobile-nav-btn"
          onClick={onToggleMobileNav}
          aria-label={mobileNavOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={mobileNavOpen}
        >
          {mobileNavOpen ? <X size={16} /> : <Menu size={16} />}
        </button>

        <button
          type="button"
          className="brand-mark"
          onClick={() => onSelectModule("overview")}
        >
          <span className="brand-badge">DA</span>
          <span className="brand-title">
            <strong>DAVID AYALA</strong>
            <span>COMMAND CENTER · v2.6</span>
          </span>
        </button>

        <span className="status-pill" title="Disponible para proyectos">
          <span className="status-dot" aria-hidden="true" />
          ONLINE · PISCO, PE
        </span>

        <span className="topbar-crumb" aria-label="Ruta actual">
          <span>/</span>
          <strong>{currentModule.shortLabel}</strong>
        </span>
      </div>

      <button
        type="button"
        className="cmd-trigger"
        onClick={onOpenCommandPalette}
        aria-label="Abrir paleta de comandos (Ctrl+K)"
      >
        <span className="cmd-trigger-left">
          <Search size={14} />
          <span className="cmd-trigger-text">
            Buscar módulos, proyectos o temas...
          </span>
        </span>
        <kbd className="kbd">Ctrl K</kbd>
      </button>

      <div className="topbar-right">
        <div className="theme-wrap" ref={themeWrapRef}>
          <button
            type="button"
            className="top-btn"
            onClick={() => setThemeMenuOpen((prev) => !prev)}
            aria-expanded={themeMenuOpen}
            aria-label="Cambiar tema visual"
          >
            <span
              className="theme-swatch-dot"
              style={{ background: currentTheme.swatch }}
            />
            <Palette size={14} />
            <span className="top-btn-label">{currentTheme.name}</span>
            <ChevronDown size={13} />
          </button>

          {themeMenuOpen && (
            <div
              className="theme-popover"
              role="menu"
              aria-label="Selector de tema"
            >
              <div className="theme-popover-title">Temas del Command Center</div>
              {THEMES.map((item) => {
                const selected = item.id === theme;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="menuitemradio"
                    aria-checked={selected}
                    className={`theme-option${selected ? " is-selected" : ""}`}
                    onClick={() => {
                      onSelectTheme(item.id);
                      setThemeMenuOpen(false);
                    }}
                  >
                    <span className="theme-option-swatches" aria-hidden="true">
                      <span style={{ background: item.swatch }} />
                      <span style={{ background: item.accent2 }} />
                    </span>
                    <span className="theme-option-meta">
                      <strong>
                        <span>
                          {item.name} · {item.mode}
                        </span>
                        {selected && <Check size={13} />}
                      </strong>
                      <small>{item.description}</small>
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <button
          type="button"
          className={`top-btn${terminalOpen ? " is-active" : ""}`}
          onClick={onToggleTerminal}
          aria-pressed={terminalOpen}
          title="Alternar consola interactiva (Ctrl + `)"
        >
          <Terminal size={14} />
          <span className="top-btn-label">Consola</span>
        </button>

        <button
          type="button"
          className={`top-btn top-btn-ai${aiOpen ? " is-active" : ""}`}
          onClick={onToggleAi}
          aria-pressed={aiOpen}
          title="Abrir asistente IA del portafolio (Ctrl + J)"
        >
          <Sparkles size={14} />
          <span className="top-btn-label">Asistente IA</span>
        </button>
      </div>
    </header>
  );
}
