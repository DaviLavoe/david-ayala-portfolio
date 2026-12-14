"use client";

import { useEffect, useState } from "react";
import {
  Activity,
  Compass,
  FolderKanban,
  Layers,
  Mail,
  ShieldCheck,
  UserCheck,
  ArrowUpRight,
} from "lucide-react";
import GitHubIcon from "@/components/GitHubIcon";
import { MODULES, OPERATOR, type ModuleId } from "@/data/portfolio";

interface SidebarProps {
  activeModule: ModuleId;
  mobileOpen: boolean;
  onSelectModule: (module: ModuleId) => void;
  onCloseMobile: () => void;
}

function ModuleIcon({ id }: { id: ModuleId }) {
  switch (id) {
    case "overview":
      return <Activity size={16} />;
    case "projects":
      return <FolderKanban size={16} />;
    case "stack":
      return <Layers size={16} />;
    case "approach":
      return <Compass size={16} />;
    case "profile":
      return <UserCheck size={16} />;
    case "contact":
      return <Mail size={16} />;
  }
}

export default function Sidebar({
  activeModule,
  mobileOpen,
  onSelectModule,
  onCloseMobile,
}: SidebarProps) {
  const [peruTime, setPeruTime] = useState<string>("--:--:--");

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("es-PE", {
          timeZone: "America/Lima",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date());
        setPeruTime(formatted);
      } catch {
        setPeruTime("17:00:00");
      }
    };

    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <>
      <div
        className={`sidebar-backdrop${mobileOpen ? " is-open" : ""}`}
        onClick={onCloseMobile}
        aria-hidden="true"
      />
      <aside
        className={`sidebar${mobileOpen ? " is-open" : ""}`}
        aria-label="Módulos del Command Center"
      >
        <div>
          <div className="operator-card">
            <img
              src={OPERATOR.avatar}
              alt={OPERATOR.name}
              className="operator-avatar"
            />
            <div className="operator-info">
              <strong>{OPERATOR.shortName}</strong>
              <span>{OPERATOR.handle}</span>
              <small>SENATI · Ing. Software IA</small>
            </div>
          </div>

          <div className="nav-section-label">Módulos de Ingeniería</div>
          <nav className="sidebar-nav">
            {MODULES.map((mod) => {
              const isActive = activeModule === mod.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  className={`nav-item${isActive ? " is-active" : ""}`}
                  onClick={() => {
                    onSelectModule(mod.id);
                    onCloseMobile();
                  }}
                >
                  <span className="nav-item-left">
                    <ModuleIcon id={mod.id} />
                    <span>{mod.label}</span>
                  </span>
                  <span className="nav-item-right">
                    {mod.badge && <span className="nav-badge">{mod.badge}</span>}
                    <kbd className="kbd">{mod.shortcut}</kbd>
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="sidebar-footer">
          <div className="telemetry-box">
            <div className="telemetry-row">
              <span>HORA PISCO (PET)</span>
              <strong>{peruTime}</strong>
            </div>
            <div className="telemetry-row">
              <span>MOTOR</span>
              <strong>Next.js 15 · React 19</strong>
            </div>
            <div className="telemetry-row">
              <span>ESTADO</span>
              <strong style={{ color: "var(--accent)" }}>
                <ShieldCheck
                  size={11}
                  style={{ display: "inline", verticalAlign: "-1px", marginRight: 4 }}
                />
                OPERATIVO
              </strong>
            </div>
          </div>

          <a
            href={OPERATOR.github}
            target="_blank"
            rel="noopener noreferrer"
            className="sidebar-github"
          >
            <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
              <GitHubIcon size={15} />
              <span>github.com/DaviLavoe</span>
            </span>
            <ArrowUpRight size={14} />
          </a>
        </div>
      </aside>
    </>
  );
}
