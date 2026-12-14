import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "David Ayala — Consola de Ingeniería & IA | @DaviLavoe",
  description:
    "AI Command Center de David Elias Ayala Torres (@DaviLavoe) — Desarrollador Full-Stack e Ing. de Software con IA (SENATI) en Pisco, Perú. Next.js, sistemas clínicos en producción, Red Hat, Docker y Deep Learning.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" data-theme="emerald" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
