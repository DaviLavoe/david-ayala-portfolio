"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  PROJECTS,
  type ModuleId,
  type ThemeId,
} from "@/data/portfolio";
import TopBar from "@/components/TopBar";
import Sidebar from "@/components/Sidebar";
import TerminalDrawer from "@/components/TerminalDrawer";
import AiAssistantPanel from "@/components/AiAssistantPanel";
import CommandPalette from "@/components/CommandPalette";
import LightboxModal, { type LightboxItem } from "@/components/LightboxModal";
import OverviewModule from "@/components/modules/OverviewModule";
import ProjectsModule from "@/components/modules/ProjectsModule";
import StackModule from "@/components/modules/StackModule";
import ApproachModule from "@/components/modules/ApproachModule";
import ProfileModule from "@/components/modules/ProfileModule";
import ContactModule from "@/components/modules/ContactModule";

const MODULE_BY_KEY: Record<string, ModuleId> = {
  "1": "overview",
  "2": "projects",
  "3": "stack",
  "4": "approach",
  "5": "profile",
  "6": "contact",
};

const VALID_THEMES: ThemeId[] = ["emerald", "cobalt", "redhat", "blueprint"];

export default function CommandCenter() {
  const [activeModule, setActiveModule] = useState<ModuleId>("overview");
  const [theme, setTheme] = useState<ThemeId>("emerald");
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [lightbox, setLightbox] = useState<LightboxItem | null>(null);
  const [externalAiQuery, setExternalAiQuery] = useState<{
    id: number;
    text: string;
  } | null>(null);
  const canvasRef = useRef<HTMLDivElement | null>(null);
  const aiSeqRef = useRef(1);

  // Restore saved theme & open AI dock by default on wide desktop screens
  useEffect(() => {
    try {
      const storedTheme = window.localStorage.getItem("da-cc-theme") as ThemeId | null;
      if (storedTheme && VALID_THEMES.includes(storedTheme)) {
        setTheme(storedTheme);
        document.documentElement.setAttribute("data-theme", storedTheme);
      }
    } catch {
      // Ignore storage failures
    }

    if (window.innerWidth >= 1360) {
      setAiOpen(true);
    }
  }, []);

  const handleSelectTheme = useCallback((nextTheme: ThemeId) => {
    setTheme(nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
    try {
      window.localStorage.setItem("da-cc-theme", nextTheme);
    } catch {
      // Ignore storage failures
    }
  }, []);

  const handleSelectModule = useCallback((nextModule: ModuleId) => {
    setActiveModule(nextModule);
    if (canvasRef.current) {
      canvasRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  const handleInspectProject = useCallback(
    (projectId: string) => {
      const project = PROJECTS.find((p) => p.id === projectId);
      setActiveModule("projects");
      if (project?.image) {
        setLightbox({
          src: project.image,
          title: project.title,
          caption: project.privacyNote
            ? `${project.title} — ${project.privacyNote}`
            : project.title,
          liveUrl: project.liveUrl,
        });
      }
    },
    []
  );

  const handleAskAiFromTerminal = useCallback((question: string) => {
    setAiOpen(true);
    setExternalAiQuery({ id: aiSeqRef.current++, text: question });
  }, []);

  // Global keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable);

      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((prev) => !prev);
        return;
      }

      if ((event.ctrlKey || event.metaKey) && event.key === "`") {
        event.preventDefault();
        setTerminalOpen((prev) => !prev);
        return;
      }

      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "j") {
        event.preventDefault();
        setAiOpen((prev) => !prev);
        return;
      }

      if (!isTyping && !event.ctrlKey && !event.metaKey && !event.altKey) {
        const mapped = MODULE_BY_KEY[event.key];
        if (mapped && !paletteOpen && !lightbox) {
          event.preventDefault();
          handleSelectModule(mapped);
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleSelectModule, lightbox, paletteOpen]);

  return (
    <div className="cc-shell">
      <TopBar
        activeModule={activeModule}
        theme={theme}
        terminalOpen={terminalOpen}
        aiOpen={aiOpen}
        mobileNavOpen={mobileNavOpen}
        onSelectModule={handleSelectModule}
        onSelectTheme={handleSelectTheme}
        onToggleTerminal={() => setTerminalOpen((prev) => !prev)}
        onToggleAi={() => setAiOpen((prev) => !prev)}
        onToggleMobileNav={() => setMobileNavOpen((prev) => !prev)}
        onOpenCommandPalette={() => setPaletteOpen(true)}
      />

      <div className={`cc-body${aiOpen ? " with-ai" : ""}`}>
        <Sidebar
          activeModule={activeModule}
          mobileOpen={mobileNavOpen}
          onSelectModule={handleSelectModule}
          onCloseMobile={() => setMobileNavOpen(false)}
        />

        <div className="cc-center">
          <main className="cc-canvas" ref={canvasRef}>
            {activeModule === "overview" && (
              <OverviewModule
                onSelectModule={handleSelectModule}
                onOpenTerminal={() => setTerminalOpen(true)}
                onOpenAi={() => setAiOpen(true)}
                onOpenLightbox={setLightbox}
              />
            )}

            {activeModule === "projects" && (
              <ProjectsModule onOpenLightbox={setLightbox} />
            )}

            {activeModule === "stack" && <StackModule />}

            {activeModule === "approach" && <ApproachModule />}

            {activeModule === "profile" && (
              <ProfileModule onOpenLightbox={setLightbox} />
            )}

            {activeModule === "contact" && <ContactModule />}
          </main>

          <TerminalDrawer
            open={terminalOpen}
            onClose={() => setTerminalOpen(false)}
            onSelectModule={handleSelectModule}
            onSelectTheme={handleSelectTheme}
            onInspectProject={handleInspectProject}
            onAskAi={handleAskAiFromTerminal}
          />
        </div>

        <AiAssistantPanel
          open={aiOpen}
          externalQuery={externalAiQuery}
          onClose={() => setAiOpen(false)}
          onSelectModule={handleSelectModule}
          onInspectProject={handleInspectProject}
        />
      </div>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onSelectModule={handleSelectModule}
        onSelectTheme={handleSelectTheme}
        onInspectProject={handleInspectProject}
        onToggleTerminal={() => setTerminalOpen((prev) => !prev)}
        onToggleAi={() => setAiOpen((prev) => !prev)}
      />

      <LightboxModal item={lightbox} onClose={() => setLightbox(null)} />
    </div>
  );
}
