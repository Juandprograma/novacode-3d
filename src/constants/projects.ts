import type { ProjectItem } from "@/types";

/* ============================================================
 *  PROYECTOS Y SITIOS EN PRODUCCIÓN — Fuente única de verdad.
 *  Orden: trabajo profesional reciente → producción → repos.
 * ============================================================ */

export const PROJECTS: ProjectItem[] = [
  {
    id: "fundacion-libertad",
    name: "Fundación Libertad y Justicia",
    desc: "Plataforma web institucional en producción. Arquitectura orientada a estabilidad en hosting, correo transaccional (Resend API) y SEO técnico.",
    tags: ["Next.js 14 LTS", "React 18", "Tailwind CSS", "Resend API"],
    url: "https://fundacionlibertadyjusticia.com/",
    urlLabel: "Visitar sitio",
    highlight: true,
    period: "Dic 2026",
  },
  {
    id: "fideliza-saas",
    name: "Fideliza (SaaS Demo)",
    desc: "Fidelización por puntos (1 pt / $1.000 COP), QR + PIN de cajero y compras virtuales con aprobación administrativa. Demo navegable con <Suspense>.",
    tags: ["Next.js 16", "App Router", "TypeScript", "Supabase", "PostgreSQL"],
    url: "https://fidelizacion-core.vercel.app/t/12095950-e1c4-4423-8c99-d41e3f9384bb",
    urlLabel: "Ver demo",
    highlight: true,
  },
  {
    id: "nextnursego",
    name: "NextNurseGo",
    desc: "Plataforma en producción de empleo internacional para el sector de salud.",
    tags: ["Producción", "SEO", "WPO"],
    url: "https://nextnursego.com",
    urlLabel: "Visitar sitio",
    highlight: false,
  },
  {
    id: "misubsidioya",
    name: "MiSubsidioYa",
    desc: "Portal de noticias con simulador interactivo de subsidios construido en Next.js.",
    tags: ["Next.js", "Simulador", "Portal"],
    url: "https://misubsidioya.com",
    urlLabel: "Visitar sitio",
    highlight: false,
  },
  {
    id: "sonrisas-cardenas",
    name: "Sonrisas Dr. Cárdenas",
    desc: "Rediseño de UI y optimización estructural para mejorar tiempos de carga y retención.",
    tags: ["UI/UX", "WPO", "Rediseño"],
    url: "https://sonrisasdrcardenas.com",
    urlLabel: "Visitar sitio",
    highlight: false,
  },
  {
    id: "marketplace-vehiculos",
    name: "Marketplace de Vehículos de Lujo",
    desc: "Marketplace escalable con API REST documentada en Postman y despliegue con Docker.",
    tags: ["Next.js", "Node.js", "Express", "PostgreSQL", "Docker"],
    url: "https://github.com/Juandprograma/Marketplace-vehiculos",
    urlLabel: "Ver repositorio",
    highlight: false,
    period: "2024 – Nov 2025",
  },
  {
    id: "optimizador-img",
    name: "Optimizador de Imágenes Web",
    desc: "Conversión automatizada JPG/PNG a WebP para WPO y SEO.",
    tags: ["WPO", "WebP", "SEO"],
    url: "https://github.com/Juandprograma/Optimizador-IMG",
    urlLabel: "Ver repositorio",
    highlight: false,
    period: "Oct – Nov 2025",
  },
];