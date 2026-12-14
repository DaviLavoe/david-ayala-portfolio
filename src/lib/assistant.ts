import { type ModuleId } from "@/data/portfolio";

export interface AssistantResponse {
  reply: string;
  action?: {
    label: string;
    module?: ModuleId;
    lightboxProjectId?: string;
  };
  followUps: string[];
}

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

export function generateAssistantReply(rawInput: string): AssistantResponse {
  const q = normalizeText(rawInput);

  if (
    q.includes("clinico") ||
    q.includes("historia") ||
    q.includes("receta") ||
    q.includes("intranet") ||
    q.includes("php")
  ) {
    return {
      reply:
        "El **Sistema Clínico Integral** es uno de los proyectos centrales de David en producción. Está construido con **PHP y MySQL** sobre **WampServer** y un servidor **Red Hat con IP fija**. Permite buscar pacientes por nombre, apellido, DNI o número de historia, gestionar consultas y atención de tópico, automatizar recetas médicas y proteger reportes por roles.",
      action: {
        label: "Ampliar captura del Sistema Clínico",
        module: "projects",
        lightboxProjectId: "sistema-clinico",
      },
      followUps: [
        "¿Qué web pública hizo para la clínica?",
        "¿Qué tecnologías usa en infraestructura?",
        "¿Qué otros proyectos tiene?",
      ],
    };
  }

  if (
    q.includes("angeles") ||
    q.includes("clinica web") ||
    q.includes("hostinger") ||
    q.includes("whatsapp")
  ) {
    return {
      reply:
        "Para la **Clínica Integral Ángeles de la Salud E.I.R.L.** en Pisco, David diseñó y publicó su sitio web institucional en producción (`clinicaangelesdelasalud.com` en Hostinger). Incluye catálogo de más de **14 especialidades médicas**, staff profesional, reseñas verificadas y reserva rápida de citas vía WhatsApp.",
      action: {
        label: "Ver en Proyectos",
        module: "projects",
      },
      followUps: [
        "Cuéntame del Sistema Clínico Integral",
        "¿Usa Next.js y React?",
        "¿Cómo lo contacto?",
      ],
    };
  }

  if (q.includes("lavoe") || q.includes("vue") || q.includes("fania")) {
    return {
      reply:
        "**Héctor Lavoe · Tributo** es una SPA editorial construida con **Vue 3, Vue Router y Vite**, empaquetada con **Docker** y desplegada en **Vercel** (`hector-lavoe.vercel.app`). Incluye línea de tiempo biográfica, discografía de la era Fania y colaboradores legendarios.",
      action: {
        label: "Abrir módulo de Proyectos",
        module: "projects",
      },
      followUps: [
        "¿Qué es RC-SYSTEM?",
        "¿Qué stack frontend domina?",
      ],
    };
  }

  if (
    q.includes("rc-system") ||
    q.includes("rc system") ||
    q.includes("tarea07") ||
    q.includes("jwt") ||
    q.includes("sequelize")
  ) {
    return {
      reply:
        "**RC-SYSTEM (Registro de Clientes)** es un monorepo full-stack de código abierto (`github.com/DaviLavoe/Tarea07`) con **Node.js, Express, MySQL, Sequelize ORM, JWT y Bcrypt** en el backend, consumido por un frontend en **React**.",
      action: {
        label: "Ver arquitectura en Proyectos",
        module: "projects",
      },
      followUps: [
        "¿Qué proyectos tiene en producción?",
        "Muéstrame su stack Backend",
      ],
    };
  }

  if (
    q.includes("next") ||
    q.includes("react") ||
    q.includes("frontend") ||
    q.includes("tailwind") ||
    q.includes("typescript")
  ) {
    return {
      reply:
        "En Frontend, David trabaja con **Next.js (App Router)**, **React 19**, **TypeScript**, **Vue 3**, **HTML5/CSS3**, **Tailwind CSS**, además de librerías de animación y visualización como **GSAP**, **Framer Motion**, **Lenis**, **Recharts** y **Spline 3D**. Este mismo Command Center está construido en Next.js 15 + TypeScript.",
      action: {
        label: "Explorar Stack por Capas",
        module: "stack",
      },
      followUps: [
        "¿Qué maneja en Backend y Bases de Datos?",
        "¿Qué experiencia tiene en IA?",
      ],
    };
  }

  if (
    q.includes("backend") ||
    q.includes("node") ||
    q.includes("mysql") ||
    q.includes("supabase") ||
    q.includes("base de datos") ||
    q.includes("datos")
  ) {
    return {
      reply:
        "En Backend y Persistencia trabaja con **PHP**, **Node.js**, **Express.js**, **Python**, **Java**, **APIs REST**, **JWT & Bcrypt**, **Sequelize ORM**, y bases de datos **MySQL** y **Supabase** con modelado relacional ER.",
      action: {
        label: "Ver capas Backend y Datos",
        module: "stack",
      },
      followUps: [
        "¿Qué sabe de Red Hat y Docker?",
        "¿Cuál es su proyecto más complejo?",
      ],
    };
  }

  if (
    q.includes("red hat") ||
    q.includes("redhat") ||
    q.includes("linux") ||
    q.includes("docker") ||
    q.includes("infra") ||
    q.includes("devops") ||
    q.includes("ip fija")
  ) {
    return {
      reply:
        "En Infraestructura & DevOps cuenta con formación en **Red Hat Linux**, despliegue de servidores locales con **IP fija** en entorno clínico, **WampServer**, contenedores **Docker**, publicación en **Vercel** y **Hostinger**, y control de versiones con **Git & GitHub**.",
      action: {
        label: "Ver Enfoque e Infraestructura",
        module: "approach",
      },
      followUps: [
        "¿Cuál es su meta profesional al 2028?",
        "¿Qué estudia actualmente?",
      ],
    };
  }

  if (
    q.includes("ia") ||
    q.includes("inteligencia artificial") ||
    q.includes("tensorflow") ||
    q.includes("keras") ||
    q.includes("machine learning") ||
    q.includes("deep learning") ||
    q.includes("senati")
  ) {
    return {
      reply:
        "David estudia **Ingeniería de Software con Inteligencia Artificial en SENATI** (desde Pisco, Perú) y explora **Deep Learning** con **TensorFlow**, **Keras** y **Python para IA**, integrando esta base con desarrollo web Full-Stack.",
      action: {
        label: "Ver Perfil & SENATI",
        module: "profile",
      },
      followUps: [
        "¿Cuál es su meta al 2028?",
        "Dame un resumen para reclutador",
      ],
    };
  }

  if (
    q.includes("2028") ||
    q.includes("meta") ||
    q.includes("aws") ||
    q.includes("azure") ||
    q.includes("cloud") ||
    q.includes("roadmap") ||
    q.includes("futuro")
  ) {
    return {
      reply:
        "Su objetivo profesional rumbo a **2028** es alcanzar el nivel **Senior** en ingeniería de software y obtener certificaciones **Cloud en AWS y Microsoft Azure**, combinando su base Full-Stack e infraestructura con IA.",
      action: {
        label: "Ver Roadmap 2028",
        module: "approach",
      },
      followUps: [
        "¿Qué proyectos reales ya tiene en producción?",
        "¿Cómo contactarlo?",
      ],
    };
  }

  if (
    q.includes("resumen") ||
    q.includes("reclutador") ||
    q.includes("perfil") ||
    q.includes("quien es") ||
    q.includes("david") ||
    q.includes("pisco") ||
    q.includes("gaming") ||
    q.includes("valorant")
  ) {
    return {
      reply:
        "**David Elias Ayala Torres (`@DaviLavoe`)** es desarrollador Full-Stack y estudiante de **Ing. de Software con IA en SENATI** en Pisco, Perú. Destaca por haber llevado software real a producción en el sector salud (web institucional + Sistema Clínico Integral en Red Hat con IP fija), además de trabajar con **Next.js, React, Vue 3, Node.js, MySQL y Docker**. Fuera del código juega **Valorant, LoL y Blood Strike**.",
      action: {
        label: "Abrir Perfil Completo",
        module: "profile",
      },
      followUps: [
        "Ver proyectos en producción",
        "¿Cómo puedo contactarlo?",
      ],
    };
  }

  if (
    q.includes("proyecto") ||
    q.includes("portafolio") ||
    q.includes("produccion") ||
    q.includes("trabajo")
  ) {
    return {
      reply:
        "Actualmente el portafolio destaca **4 proyectos clave**: **01 · Sistema Clínico Integral** (intranet PHP/MySQL en producción), **02 · Clínica Ángeles de la Salud** (web pública en producción), **03 · Héctor Lavoe Tributo** (SPA en Vue 3 + Docker en Vercel) y **04 · RC-SYSTEM** (API REST Node/Express/MySQL/JWT + React).",
      action: {
        label: "Ir al módulo de Proyectos",
        module: "projects",
      },
      followUps: [
        "Detalla el Sistema Clínico Integral",
        "¿Qué tecnologías domina?",
      ],
    };
  }

  if (
    q.includes("contacto") ||
    q.includes("contratar") ||
    q.includes("github") ||
    q.includes("correo") ||
    q.includes("email") ||
    q.includes("disponible")
  ) {
    return {
      reply:
        "David está **disponible para proyectos Web & Full-Stack**. Puedes revisar su código en **github.com/DaviLavoe** o enviarle un mensaje directo desde el módulo de **Contacto** de esta consola.",
      action: {
        label: "Ir a Contacto",
        module: "contact",
      },
      followUps: [
        "Dame un resumen ejecutivo de David",
        "¿Qué proyectos tiene en producción?",
      ],
    };
  }

  return {
    reply:
      "Soy el asistente del Command Center de **David Ayala (`@DaviLavoe`)**. Puedo responder preguntas concretas sobre sus **proyectos en producción** (como el Sistema Clínico Integral o Clínica Ángeles), su stack (**Next.js, React, PHP, Node.js, MySQL, Red Hat, Docker, TensorFlow**), su formación en **SENATI** y su ruta Cloud hacia **2028**.",
    action: {
      label: "Ver Proyectos Destacados",
      module: "projects",
    },
    followUps: [
      "¿Qué hace el Sistema Clínico Integral?",
      "Dame un resumen para reclutador",
      "¿Qué stack domina con Next.js?",
    ],
  };
}
