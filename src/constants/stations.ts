import { CONTACT, EDUCATION, EXPERIENCE, PROFILE, SOCIAL_LINKS, STACK } from "@/constants/profile";
import { PROJECTS } from "@/constants/projects";
import type { FloatingTech, StationId, StationMeta, StationPanelContent } from "@/types";

export type { StationId };

/* ============================================================
 *  META DE ESTACIONES 3D — geometría y textos de la escena.
 *  Single source of truth para Stations.tsx, HUD.tsx y navTargets.ts
 * ============================================================ */

export const STATION_META = {
  inicio: {
    id: "inicio",
    position: [0, 0, 0] as [number, number, number],
    color: "#D4AF37",
    radius: 10,
    mapLabel: "START",
  },
  hero: {
    id: "hero",
    position: [0, 0, -30] as [number, number, number],
    color: "#D4AF37",
    radius: 10,
    mapLabel: "HERO",
    title: "DESARROLLO DE ACTIVOS DIGITALES",
    subtitle: "Que escalan tu negocio",
  },
  diferencial: {
    id: "diferencial",
    position: [0, 0, -60] as [number, number, number],
    color: "#9B59B6",
    radius: 10,
    mapLabel: "TECH",
    title: "TECNOLOGÍA AVANZADA",
    subtitle: "Para problemas reales",
  },
  proyectos: {
    id: "proyectos",
    position: [0, 0, -90] as [number, number, number],
    color: "#3498DB",
    radius: 10,
    mapLabel: "WORK",
    title: "PROYECTOS DESTACADOS",
    subtitle: "Soluciones que generan impacto",
  },
  perfil: {
    id: "perfil",
    position: [0, 0, -120] as [number, number, number],
    color: "#E67E22",
    radius: 10,
    mapLabel: "PERFIL",
    title: "INGENIERÍA CON MENTALIDAD DE NEGOCIO",
    subtitle: "Más que código, estrategia digital",
  },
  cierre: {
    id: "cierre",
    position: [0, 0, -150] as [number, number, number],
    color: "#25D366",
    radius: 12,
    mapLabel: "CTA",
    title: "¿EMPEZAMOS A CONSTRUIR?",
    subtitle: "Tu proyecto merece tecnología de clase mundial",
    phone: CONTACT.phoneIntl,
  },
} satisfies Record<StationId, StationMeta>;

/* ============================================================
 *  LOGOS TECNOLÓGICOS FLOTANTES (zona entre HERO y DIFERENCIAL)
 * ============================================================ */

export const FLOATING_TECH_LOGOS: FloatingTech[] = [
  { id: "nextjs", label: "Next.js", position: [-15, 2, -45], delay: 0 },
  { id: "typescript", label: "TypeScript", position: [15, 2, -45], delay: 1 },
  { id: "nodejs", label: "Node.js", position: [0, 3, -55], delay: 2 },
];

/* ============================================================
 *  CONTENIDO DE PANELES — StationPanels.tsx
 * ============================================================ */

export const STATION_CONTENT: Partial<Record<StationId, StationPanelContent>> = {
  hero: {
    id: "hero",
    title: "DESARROLLO DE ACTIVOS DIGITALES",
    subtitle: "Que escalan tu negocio",
    description: PROFILE.headline,
    buttons: [
      {
        label: "CONSULTORÍA GRATIS",
        icon: "whatsapp",
        url: CONTACT.whatsappUrl,
        primary: true,
      },
      {
        label: "VER PROYECTOS",
        icon: "rocket",
        navigateTo: "proyectos",
        primary: false,
      },
    ],
    style: "gold",
  },
  diferencial: {
    id: "diferencial",
    title: "TECNOLOGÍA AVANZADA",
    subtitle: "Para problemas reales",
    description:
      "Stack moderno orientado a rendimiento (WPO), escalabilidad y experiencias excepcionales.",
    stack: STACK,
    style: "purple",
  },
  proyectos: {
    id: "proyectos",
    title: "PROYECTOS DESTACADOS",
    subtitle: "Soluciones que generan impacto",
    projects: PROJECTS,
    style: "blue",
  },
  perfil: {
    id: "perfil",
    title: "INGENIERÍA CON MENTALIDAD DE NEGOCIO",
    subtitle: "Más que código, estrategia digital",
    description: PROFILE.headline,
    profile: PROFILE,
    experience: EXPERIENCE,
    education: EDUCATION,
    links: [
      {
        id: "portfolio",
        label: "novacode.jdmcx.com",
        url: PROFILE.portfolioUrl,
        icon: "globe",
      },
      {
        id: "demo-saas",
        label: "Demo SaaS (Fideliza)",
        url: PROFILE.demoSaaSUrl,
        icon: "external",
      },
      {
        id: "github",
        label: "GitHub",
        url: "https://github.com/Juandprograma",
        icon: "github",
      },
    ],
    style: "orange",
  },
  cierre: {
    id: "cierre",
    title: "¿EMPEZAMOS A CONSTRUIR?",
    subtitle: "Tu proyecto merece tecnología de clase mundial",
    cta: {
      label: "INICIAR MI PROYECTO AHORA",
      url: CONTACT.whatsappUrl,
    },
    benefits: [
      "Primera consultoría gratuita",
      "Presupuesto en 24 horas",
      "Garantía de satisfacción",
    ],
    links: SOCIAL_LINKS,
    style: "green",
  },
};