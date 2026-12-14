"use client";

import { useEffect, useRef } from "react";
import { ExternalLink, X } from "lucide-react";

export interface LightboxItem {
  src: string;
  title: string;
  caption: string;
  liveUrl?: string;
}

interface LightboxModalProps {
  item: LightboxItem | null;
  onClose: () => void;
}

export default function LightboxModal({ item, onClose }: LightboxModalProps) {
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!item) return;
    closeRef.current?.focus();

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="lightbox-modal">
        <div className="lightbox-bar">
          <span>{item.caption}</span>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
            {item.liveUrl && (
              <a
                href={item.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
                style={{ height: 30, padding: "0 10px", fontSize: 11 }}
              >
                Abrir web <ExternalLink size={12} />
              </a>
            )}
            <button
              ref={closeRef}
              type="button"
              className="btn-primary"
              style={{ height: 30, padding: "0 10px", fontSize: 11 }}
              onClick={onClose}
              aria-label="Cerrar vista ampliada"
            >
              Cerrar <X size={13} />
            </button>
          </div>
        </div>
        <div className="lightbox-body">
          <img src={item.src} alt={item.caption} />
        </div>
      </div>
    </div>
  );
}
