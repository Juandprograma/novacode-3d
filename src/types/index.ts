import { Vector3 } from "three";

/* ============================================================
 *  NÚCLEO 3D (existentes — no modificar comportamiento)
 * ============================================================ */

export interface VehicleState {
  position: Vector3;
  rotation: number;
  velocity: Vector3;
}

export interface ControlState {
  forward: boolean;
  backward: boolean;
  left: boolean;
  right: boolean;
  brake: boolean;
}

export interface Station {
  id: string;
  position: [number, number, number];
  title: string;
  description: string;
  type: "start" | "services" | "contact";
}

export interface ServiceInfo {
  title: string;
  items: string[];
}

/* ============================================================
 *  IDENTIDAD Y CONTACTO — Juan Diego Mahecha Camargo | NOVACODE
 * ============================================================ */

export interface ContactInfo {
  /** Teléfono en formato legible: "312 374 5133" */
  phoneDisplay: string;
  /** Teléfono en formato internacional para wa.me: "573123745133" */
  phoneIntl: string;
  email: string;
  /** Mensaje preconfigurado de WhatsApp (sin codificar) */
  whatsappMessage: string;
  /** URL completa de WhatsApp con mensaje preconfigurado */
  whatsappUrl: string;
}

export type SocialIcon = "github" | "instagram" | "mail" | "globe" | "linkedin" | "external";

export interface SocialLink {
  id: string;
  label: string;
  url: string;
  icon: SocialIcon;
  /** Ocultar el texto en pantallas pequeñas (como el footer actual) */
  hideLabelOnMobile?: boolean;
}

export interface ProfileInfo {
  name: string;
  initials: string;
  /** Titular corto: "Desarrollador Web Full Stack | Next.js, React, TypeScript, Node.js & WordPress" */
  role: string;
  /** Perfil profesional extendido (párrafo) */
  headline: string;
  location: string;
  /** Estado formativo: "Ing. de Sistemas — plan culminado, pendiente de grado" */
  educationStatus: string;
  portfolioUrl: string;
  demoSaaSUrl: string;
}

/* ============================================================
 *  STACK TÉCNICO
 * ============================================================ */

export type StackIcon = "code" | "server" | "cloud" | "gauge";

export interface StackCategory {
  id: string;
  title: string;
  icon: StackIcon;
  items: string[];
}

/* ============================================================
 *  EXPERIENCIA PROFESIONAL
 * ============================================================ */

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  /** Modalidad: "Remoto", "Bogotá / Remoto", etc. */
  mode: string;
  summary: string;
  highlights: string[];
}

/* ============================================================
 *  FORMACIÓN ACADÉMICA Y CERTIFICACIONES
 * ============================================================ */

export interface EducationItem {
  id: string;
  title: string;
  institution: string;
  /** "Titulado" | "Plan de estudios culminado, pendiente de grado" | "Certificado" */
  status: string;
  period?: string;
}

/* ============================================================
 *  PROYECTOS
 * ============================================================ */

export interface ProjectItem {
  id: string;
  name: string;
  desc: string;
  tags: string[];
  url: string;
  /** Texto del enlace: "Visitar sitio" | "Ver repositorio" */
  urlLabel: string;
  highlight: boolean;
  period?: string;
}

/* ============================================================
 *  ESTACIONES 3D (meta de escena)
 * ============================================================ */

/** Identificadores de las estaciones de la ruta 3D */
export type StationId =
  | "inicio"
  | "hero"
  | "diferencial"
  | "proyectos"
  | "perfil"
  | "cierre";

export interface StationMeta {
  id: string;
  position: [number, number, number];
  color: string;
  radius: number;
  /** Etiqueta corta para el minimapa del HUD */
  mapLabel: string;
  title?: string;
  subtitle?: string;
  /** Teléfono internacional para la estación de contacto */
  phone?: string;
}

/* ============================================================
 *  CONTENIDO DE PANELES (StationPanels)
 * ============================================================ */

export type PanelStyle = "gold" | "purple" | "blue" | "orange" | "green";

export type PanelButtonIcon = "whatsapp" | "rocket" | "external" | "mail";

export interface PanelButton {
  label: string;
  icon: PanelButtonIcon;
  primary: boolean;
  /** URL externa (abre en _blank). Exclusivo con navigateTo. */
  url?: string;
  /** Navegación interna por teletransporte a una estación. Exclusivo con url. */
  navigateTo?: StationId;
}

export interface PanelCta {
  label: string;
  url: string;
}

export interface StationPanelContent {
  id: string;
  title: string;
  subtitle: string;
  style: PanelStyle;
  description?: string;
  buttons?: PanelButton[];
  stack?: StackCategory[];
  projects?: ProjectItem[];
  profile?: ProfileInfo;
  experience?: ExperienceItem[];
  education?: EducationItem[];
  /** Enlaces directos: email, portafolio, demo, GitHub... */
  links?: SocialLink[];
  cta?: PanelCta;
  benefits?: string[];
}

/* ============================================================
 *  POLÍTICAS / TEXTOS LEGALES
 * ============================================================ */

export type PolicyId = "legal" | "privacy" | "cookies";

export interface PolicyContent {
  id: PolicyId;
  title: string;
  /** HTML seguro (estático, sin input de usuario) */
  html: string;
}

/* ============================================================
 *  LOGOS TECNOLÓGICOS FLOTANTES EN LA ESCENA 3D
 * ============================================================ */

export interface FloatingTech {
  id: "nextjs" | "typescript" | "nodejs";
  label: string;
  position: [number, number, number];
  /** Retardo de la animación de flotación (segundos) */
  delay: number;
}