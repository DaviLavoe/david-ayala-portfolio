export type ModuleId =
  | "overview"
  | "projects"
  | "stack"
  | "approach"
  | "profile"
  | "contact";

export type ThemeId = "emerald" | "cobalt" | "redhat" | "blueprint";

export type ProjectCategory = "all" | "salud" | "fullstack" | "frontend";

export type StackCategory =
  | "all"
  | "frontend"
  | "backend"
  | "database"
  | "infra"
  | "ai";

export interface ThemeOption {
  id: ThemeId;
  name: string;
  mode: "Dark" | "Light";
  swatch: string;
  accent2: string;
  description: string;
}

export interface ModuleDefinition {
  id: ModuleId;
  label: string;
  shortLabel: string;
  shortcut: string;
  eyebrow: string;
  description: string;
  badge?: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  kicker: string;
  category: Exclude<ProjectCategory, "all">;
  status: string;
  statusTone: "live" | "private" | "opensource";
  featured?: boolean;
  panoramic?: boolean;
  image: string | null;
  imageAlt?: string;
  frameLabel: string;
  description: string;
  highlights: string[];
  tags: string[];
  liveUrl?: string;
  repoUrl?: string;
  privacyNote?: string;
  architectureFlow?: string[];
}

export interface TechItem {
  name: string;
  role: string;
  highlight?: boolean;
}

export interface StackLayer {
  id: Exclude<StackCategory, "all">;
  index: string;
  kicker: string;
  title: string;
  summary: string;
  accentColor: "blue" | "red" | "amber" | "emerald" | "violet";
  technologies: TechItem[];
}

export interface ApproachPillar {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  metrics: string[];
}

export interface RoadmapStage {
  stage: string;
  period: string;
  title: string;
  detail: string;
  status: "completed" | "active" | "target";
}

export interface ProfileHighlight {
  kicker: string;
  title: string;
  detail: string;
  tone: "emerald" | "blue" | "red";
}

export const THEMES: ThemeOption[] = [
  {
    id: "emerald",
    name: "Obsidian Emerald",
    mode: "Dark",
    swatch: "#10b981",
    accent2: "#06b6d4",
    description: "Telemetría oscura con acento esmeralda y cian",
  },
  {
    id: "cobalt",
    name: "Cobalt Neural",
    mode: "Dark",
    swatch: "#3b82f6",
    accent2: "#8b5cf6",
    description: "Consola de IA en azul cobalto y violeta",
  },
  {
    id: "redhat",
    name: "Red Hat Crimson",
    mode: "Dark",
    swatch: "#ee0000",
    accent2: "#fb923c",
    description: "Inspirado en infraestructura Red Hat Linux",
  },
  {
    id: "blueprint",
    name: "Paper Blueprint",
    mode: "Light",
    swatch: "#059669",
    accent2: "#2563eb",
    description: "Modo claro técnico de alto contraste",
  },
];

export const MODULES: ModuleDefinition[] = [
  {
    id: "overview",
    label: "Centro de Mando",
    shortLabel: "Inicio",
    shortcut: "1",
    eyebrow: "MOD_01 // TELEMETRÍA GENERAL",
    description: "Resumen operativo, proyectos activos y estado del stack.",
  },
  {
    id: "projects",
    label: "Proyectos",
    shortLabel: "Proyectos",
    shortcut: "2",
    eyebrow: "MOD_02 // SISTEMAS EN PRODUCCIÓN",
    description: "Soluciones reales en sector salud, web full-stack y SPAs.",
    badge: "04",
  },
  {
    id: "stack",
    label: "Stack & Capas",
    shortLabel: "Stack",
    shortcut: "3",
    eyebrow: "MOD_03 // ARQUITECTURA POR CAPAS",
    description: "Frontend con Next.js, Backend, Datos, Infraestructura e IA.",
    badge: "05",
  },
  {
    id: "approach",
    label: "Enfoque & Ruta",
    shortLabel: "Enfoque",
    shortcut: "4",
    eyebrow: "MOD_04 // INGENIERÍA & ROADMAP",
    description: "Principios de diseño, despliegue y meta Cloud 2028.",
  },
  {
    id: "profile",
    label: "Perfil & SENATI",
    shortLabel: "Perfil",
    shortcut: "5",
    eyebrow: "MOD_05 // IDENTIDAD DEL OPERADOR",
    description: "Formación en Ing. de Software con IA y perfil personal.",
  },
  {
    id: "contact",
    label: "Contacto",
    shortLabel: "Contacto",
    shortcut: "6",
    eyebrow: "MOD_06 // CANAL DIRECTO",
    description: "Enlaces verificados y envío de propuestas.",
  },
];

export const OPERATOR = {
  name: "David Elias Ayala Torres",
  shortName: "David Ayala",
  handle: "@DaviLavoe",
  roleTitle: "Desarrollador Full-Stack & Ing. de Software con IA",
  location: "Pisco, Perú",
  institution: "SENATI · Ing. de Software con Inteligencia Artificial",
  availability: "Disponible para proyectos Web & Full-Stack",
  github: "https://github.com/DaviLavoe",
  prodUrl: "https://www.clinicaangelesdelasalud.com/",
  avatar: "/assets/david-portrait.png",
  collage: "/assets/hero-collage.jpg",
  quote:
    "Si funciona, no lo toques — pero diseña bien los cimientos desde el primer commit.",
  bio: "Diseño y construyo soluciones tecnológicas completas desde Pisco, Perú — abarcando el modelado de base de datos, servidores con IP fija, APIs y frontend moderno con Next.js y React.",
  typewriterRoles: [
    "Full-Stack con Next.js & React",
    "Sistemas Clínicos en Producción",
    "Infraestructura Red Hat & Docker",
    "Deep Learning · TensorFlow & Keras",
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "sistema-clinico",
    index: "01",
    title: "Sistema Clínico Integral",
    kicker: "SISTEMA INTEGRAL · SECTOR SALUD",
    category: "salud",
    status: "PRODUCCIÓN · INTRANET IP FIJA",
    statusTone: "private",
    featured: true,
    panoramic: true,
    image: "/assets/sistema-clinico.png",
    imageAlt:
      "Interfaz completa del Sistema de Historia Clínica Individual mostrando barra de usuario, menú de módulos, acciones rápidas y buscador de pacientes",
    frameLabel: "intranet // historia-clinica-individual",
    description:
      "Sistema web de Historias Clínicas Individuales y automatización de recetas médicas desplegado en servidor local con IP fija. Permite búsqueda por DNI o N° de historia, registro de pacientes, consultas, atención de tópico y reportes protegidos por roles.",
    highlights: [
      "Búsqueda instantánea por nombre, apellido, DNI o número de historia clínica",
      "Automatización de recetas médicas y registro estructurado de consultas y tópico",
      "Control de acceso por roles (Administrador / Médico) sobre red local Red Hat con IP fija",
    ],
    tags: ["PHP", "MySQL", "WampServer", "Red Hat · IP Fija"],
    privacyNote: "Vista administrativa limpia · sin datos sensibles de pacientes",
    architectureFlow: [
      "Red Hat · IP Fija",
      "Apache + PHP",
      "MySQL Relacional",
      "Roles & Recetas",
    ],
  },
  {
    id: "clinica-web",
    index: "02",
    title: "Clínica Ángeles de la Salud",
    kicker: "WEB INSTITUCIONAL · SECTOR SALUD",
    category: "salud",
    status: "EN PRODUCCIÓN",
    statusTone: "live",
    image: "/assets/clinica-web.png",
    imageAlt:
      "Captura de la página web oficial de Clínica Integral Ángeles de la Salud en Pisco",
    frameLabel: "clinicaangelesdelasalud.com",
    description:
      "Sitio web institucional en producción para la Clínica Integral Ángeles de la Salud E.I.R.L. en Pisco. Integra catálogo de más de 14 especialidades médicas, staff profesional, reseñas verificadas de pacientes y reserva rápida de citas vía WhatsApp.",
    highlights: [
      "Más de 14 especialidades médicas organizadas con navegación clara",
      "Flujo directo de reserva de citas mediante WhatsApp y UI responsiva",
    ],
    tags: ["HTML5 & CSS3", "JavaScript", "UI Responsiva", "Hostinger"],
    liveUrl: "https://www.clinicaangelesdelasalud.com/",
  },
  {
    id: "hector-lavoe",
    index: "03",
    title: "Héctor Lavoe · Tributo",
    kicker: "EXPERIENCIA EDITORIAL · VUE 3 SPA",
    category: "frontend",
    status: "LIVE EN VERCEL",
    statusTone: "live",
    image: "/assets/hector-lavoe.png",
    imageAlt:
      "Captura de pantalla de la página web tributo a Héctor Lavoe, El Cantante de los Cantantes",
    frameLabel: "hector-lavoe.vercel.app",
    description:
      "Aplicación web homenaje a “El Cantante de los Cantantes” con dirección de arte editorial oscura y acentos dorados. Incluye línea de tiempo biográfica, discografía esencial de la era Fania, colaboradores legendarios y transiciones fluidas con Vue Router.",
    highlights: [
      "Arquitectura SPA modular en Vue 3 + Vue Router empaquetada con Vite",
      "Contenedor Docker reproducible y despliegue continuo en Vercel",
    ],
    tags: ["Vue 3", "Vue Router", "Vite", "Docker", "Vercel"],
    liveUrl: "https://hector-lavoe.vercel.app/",
    repoUrl: "https://github.com/DaviLavoe/Hector-Lavoe",
  },
  {
    id: "rc-system",
    index: "04",
    title: "RC-SYSTEM · Registro de Clientes",
    kicker: "ARQUITECTURA MONOREPO · API REST & JWT",
    category: "fullstack",
    status: "OPEN SOURCE",
    statusTone: "opensource",
    image: null,
    frameLabel: "github.com/DaviLavoe/Tarea07",
    description:
      "Aplicación full-stack estructurada en capas independientes: API REST construida con Node.js y Express, persistencia en MySQL mediante Sequelize ORM, hashing de credenciales con Bcrypt y control de acceso por tokens JWT, consumida por un frontend en React con estética retro-terminal.",
    highlights: [
      "Separación limpia entre frontend React y backend Node.js/Express",
      "Autenticación stateless con JWT, contraseñas cifradas con Bcrypt y ORM Sequelize",
    ],
    tags: [
      "Node.js",
      "Express",
      "MySQL",
      "Sequelize ORM",
      "JWT & Bcrypt",
      "React",
    ],
    repoUrl: "https://github.com/DaviLavoe/Tarea07",
    architectureFlow: [
      "React UI",
      "Express REST API",
      "JWT + Bcrypt",
      "Sequelize ORM",
      "MySQL",
    ],
  },
];

export const STACK_FILTERS: { id: StackCategory; label: string }[] = [
  { id: "all", label: "Todas (05)" },
  { id: "frontend", label: "01 · Frontend" },
  { id: "backend", label: "02 · Backend" },
  { id: "database", label: "03 · Bases de Datos" },
  { id: "infra", label: "04 · Infra & DevOps" },
  { id: "ai", label: "05 · IA & ML" },
];

export const STACK_LAYERS: StackLayer[] = [
  {
    id: "frontend",
    index: "01",
    kicker: "CAPA VISUAL & INTERACCIÓN",
    title: "Frontend & Motion",
    summary:
      "Construcción de aplicaciones con Next.js, SPAs en React y Vue 3, y sitios editoriales con animaciones fluidas y diseño responsivo.",
    accentColor: "blue",
    technologies: [
      { name: "Next.js", role: "App Router · Core", highlight: true },
      { name: "React 19", role: "UI Components", highlight: true },
      { name: "TypeScript", role: "Tipado estricto", highlight: true },
      { name: "JavaScript (ES6+)", role: "Lógica Web" },
      { name: "Vue 3 & Vue Router", role: "SPA Modular" },
      { name: "HTML5 & CSS3", role: "Semántica & Layout" },
      { name: "Tailwind CSS", role: "Diseño UI" },
      { name: "GSAP", role: "Animación" },
      { name: "Framer Motion", role: "Transiciones" },
      { name: "Lenis Scroll", role: "Scroll suave" },
      { name: "Vite", role: "Bundler" },
      { name: "Recharts", role: "Visualización" },
      { name: "Spline 3D", role: "Escenas 3D" },
    ],
  },
  {
    id: "backend",
    index: "02",
    kicker: "LÓGICA DE SERVIDOR & SEGURIDAD",
    title: "Backend & APIs",
    summary:
      "Desarrollo de arquitecturas REST, autenticación con JWT, módulos de gestión clínica y lógica de negocio en múltiples lenguajes.",
    accentColor: "red",
    technologies: [
      { name: "PHP", role: "Producción Clínica", highlight: true },
      { name: "Node.js", role: "Runtime Backend", highlight: true },
      { name: "Express.js", role: "APIs REST" },
      { name: "Python", role: "Scripting & IA" },
      { name: "Java", role: "POO" },
      { name: "APIs REST", role: "Arquitectura" },
      { name: "JWT & Bcrypt", role: "Autenticación" },
      { name: "Sequelize ORM", role: "Capa de datos" },
    ],
  },
  {
    id: "database",
    index: "03",
    kicker: "PERSISTENCIA & MODELADO",
    title: "Bases de Datos & BaaS",
    summary:
      "Diseño relacional, consultas optimizadas e integración en la nube para historias clínicas y plataformas de registro.",
    accentColor: "amber",
    technologies: [
      { name: "MySQL", role: "Producción Clínica", highlight: true },
      { name: "Supabase", role: "Postgres & Auth" },
      { name: "SQL Relacional", role: "Consultas" },
      { name: "Modelado ER", role: "Normalización" },
    ],
  },
  {
    id: "infra",
    index: "04",
    kicker: "DESPLIEGUE & SISTEMAS",
    title: "Infraestructura & DevOps",
    summary:
      "Configuración de redes locales con IP fija bajo formación Red Hat, contenedores Docker y publicación en Vercel y Hostinger.",
    accentColor: "emerald",
    technologies: [
      { name: "Red Hat Linux", role: "Servidores", highlight: true },
      { name: "Servidores IP Fija", role: "Intranet Clínica", highlight: true },
      { name: "Docker", role: "Contenedores" },
      { name: "WampServer", role: "Entorno Local" },
      { name: "Vercel", role: "Cloud Deploy" },
      { name: "Hostinger", role: "Producción Web" },
      { name: "Git & GitHub", role: "Control de versiones" },
    ],
  },
  {
    id: "ai",
    index: "05",
    kicker: "ESPECIALIZACIÓN ACADÉMICA · SENATI",
    title: "IA & Machine Learning",
    summary:
      "Integración de fundamentos de Deep Learning con TensorFlow y Keras junto al desarrollo full-stack tradicional.",
    accentColor: "violet",
    technologies: [
      { name: "TensorFlow", role: "Deep Learning", highlight: true },
      { name: "Keras", role: "Redes Neuronales", highlight: true },
      { name: "Deep Learning", role: "Modelado" },
      { name: "Python para IA", role: "Data & Training" },
      { name: "Rumbo AWS / Azure 2028", role: "Certificación Cloud" },
    ],
  },
];

export const APPROACH_PILLARS: ApproachPillar[] = [
  {
    index: "01",
    title: "Desarrollo Web · Sector Salud",
    subtitle: "Impacto operativo real en clínica",
    description:
      "Creación del Sistema Integral de Historias Clínicas y automatización de recetas médicas en PHP y MySQL, además de la presencia web pública de la Clínica Ángeles de la Salud en Pisco.",
    metrics: ["14+ Especialidades", "Historias & Recetas", "Control por Roles"],
  },
  {
    index: "02",
    title: "Infraestructura y Despliegue",
    subtitle: "Del servidor local a la nube",
    description:
      "Configuración de servidores locales con IP fija respaldada por formación Red Hat, entornos WampServer, contenedores Docker y despliegues continuos en Vercel y Hostinger.",
    metrics: ["Red Hat Linux", "IP Fija Local", "Docker & Vercel"],
  },
  {
    index: "03",
    title: "IA, Machine Learning & Cloud",
    subtitle: "Ingeniería moderna con Next.js",
    description:
      "Exploración activa de modelos de Deep Learning con TensorFlow y Keras en SENATI, combinando frontend moderno en Next.js con una ruta clara hacia certificaciones Cloud (AWS y Azure).",
    metrics: ["Next.js 15", "TensorFlow & Keras", "Meta AWS/Azure 2028"],
  },
];

export const ROADMAP: RoadmapStage[] = [
  {
    stage: "FASE 01",
    period: "Formación Base",
    title: "Ing. de Software con IA · SENATI",
    detail:
      "Fundamentos sólidos de algoritmos, bases de datos relacionales, POO (Java, Python) y arquitectura de software en Pisco.",
    status: "completed",
  },
  {
    stage: "FASE 02",
    period: "En Producción",
    title: "Soluciones Reales · Sector Salud",
    detail:
      "Despliegue de la web institucional y del Sistema Clínico Integral en intranet con IP fija, PHP, MySQL y Red Hat.",
    status: "completed",
  },
  {
    stage: "FASE 03",
    period: "Actualidad · 2026",
    title: "Full-Stack Moderno & Deep Learning",
    detail:
      "Construcción con Next.js, React 19, TypeScript, Node.js, Docker y experimentación aplicada con TensorFlow y Keras.",
    status: "active",
  },
  {
    stage: "FASE 04",
    period: "Horizonte · 2028",
    title: "Nivel Senior & Cloud AWS / Azure",
    detail:
      "Consolidar arquitectura de software de nivel Senior y obtener certificaciones oficiales en nube (AWS y Microsoft Azure).",
    status: "target",
  },
];

export const PROFILE_HIGHLIGHTS: ProfileHighlight[] = [
  {
    kicker: "META PROFESIONAL · 2028",
    title: "Alcanzar el nivel Senior y obtener certificaciones Cloud en AWS y Azure.",
    detail:
      "Evolucionar desde sistemas en producción locales hacia arquitecturas cloud escalables y seguras.",
    tone: "emerald",
  },
  {
    kicker: "INGENIERÍA · SENATI",
    title: "Formación en Ingeniería de Software con IA desde Pisco para proyectos reales.",
    detail:
      "Combinando práctica académica en Deep Learning con entregas funcionales para negocios locales.",
    tone: "blue",
  },
  {
    kicker: "DATO CURIOSO · GAMING",
    title: "Cuando no estoy programando, me encontrarás rankeando en Valorant, LoL o Blood Strike.",
    detail:
      "Trabajo en equipo, lectura rápida de mapas y toma de decisiones bajo presión.",
    tone: "red",
  },
];
