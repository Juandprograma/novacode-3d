import type {
  ContactInfo,
  EducationItem,
  ExperienceItem,
  ProfileInfo,
  SocialLink,
  StackCategory,
} from "@/types";

/* ============================================================
 *  IDENTIDAD — Juan Diego Mahecha Camargo | NOVACODE
 *  Fuente única de verdad para toda la experiencia 3D.
 * ============================================================ */

export const BRAND = {
  name: "NOVACODE",
  tagline: "Desarrollo Web & Software Full Stack — Bogotá",
  version: "v3.0.2027",
} as const;

const WHATSAPP_MESSAGE =
  "Hola Juan Diego, vengo de tu web Novacode y quiero una consultoría";

const WHATSAPP_URL = `https://wa.me/573123745133?text=${encodeURIComponent(
  WHATSAPP_MESSAGE
)}`;

export const CONTACT: ContactInfo = {
  phoneDisplay: "312 374 5133",
  phoneIntl: "573123745133",
  email: "mahechajuan1008@gmail.com",
  whatsappMessage: WHATSAPP_MESSAGE,
  whatsappUrl: WHATSAPP_URL,
};

export const PROFILE: ProfileInfo = {
  name: "Juan Diego Mahecha Camargo",
  initials: "JM",
  role: "Desarrollador Web Full Stack | Next.js, React, TypeScript, Node.js & WordPress",
  headline:
    "Desarrollador Web Full Stack e Ingeniero de Sistemas (plan de estudios culminado en TEINCO, pendiente de grado) con experiencia construyendo, optimizando y desplegando aplicaciones web y plataformas SaaS en producción. Especializado en Next.js, React, TypeScript, Node.js y WordPress a medida, con enfoque en WPO, PostgreSQL / Supabase, integraciones transaccionales y resolución de incidencias de compilación y despliegue.",
  location: "Bogotá, Colombia (Remoto / Híbrido)",
  educationStatus: "Ing. de Sistemas — TEINCO (plan culminado, pendiente de grado)",
  portfolioUrl: "https://novacode.jdmcx.com",
  demoSaaSUrl: "https://fidelizacion-core.vercel.app",
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: "github",
    label: "GitHub",
    url: "https://github.com/Juandprograma",
    icon: "github",
    hideLabelOnMobile: true,
  },
  {
    id: "instagram",
    label: "Instagram",
    url: "https://www.instagram.com/el_juaandii/",
    icon: "instagram",
    hideLabelOnMobile: true,
  },
  {
    id: "email",
    label: CONTACT.email,
    url: `mailto:${CONTACT.email}`,
    icon: "mail",
    hideLabelOnMobile: true,
  },
];

/* ============================================================
 *  STACK TÉCNICO
 * ============================================================ */

export const STACK: StackCategory[] = [
  {
    id: "frontend",
    title: "Frontend",
    icon: "code",
    items: [
      "TypeScript",
      "JavaScript (ES6+)",
      "React",
      "Next.js (App Router, Cache Components)",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
    ],
  },
  {
    id: "backend",
    title: "Backend & Datos",
    icon: "server",
    items: [
      "Node.js",
      "Express",
      "Python",
      "Java",
      "PostgreSQL",
      "Supabase",
      "MySQL",
      "APIs REST",
      "Resend API",
    ],
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    icon: "cloud",
    items: [
      "Vercel",
      "Docker",
      "Hostinger (Node.js / DNS / SSL / soporte WASM)",
      "Cloudinary",
      "Git",
      "GitHub",
      "CI/CD",
    ],
  },
  {
    id: "cms",
    title: "CMS & WPO",
    icon: "gauge",
    items: [
      "WordPress (Custom Post Types, JetEngine, WooCommerce, Multisite)",
      "SEO técnico",
      "WPO",
    ],
  },
];

/* ============================================================
 *  EXPERIENCIA PROFESIONAL
 * ============================================================ */

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "freelance-fundacion",
    role: "Desarrollador Web Freelance",
    company: "Fundación Libertad y Justicia",
    period: "Nov – Dic 2026",
    mode: "Remoto",
    summary:
      "Plataforma institucional desplegada en producción el 1 de diciembre de 2026.",
    highlights: [
      "Next.js 14 LTS, React 18 y Tailwind CSS con formulario conectado a Resend API (sin Prisma/SQLite local)",
      "Resolución de incompatibilidades Linux en Hostinger (glibc/workers con soporte WASM)",
      "Configuración de DNS, DKIM, CNAME y SSL",
    ],
  },
  {
    id: "digitalya",
    role: "Desarrollador Web Full Stack",
    company: "DigitalYa — España",
    period: "Dic 2025 – Abr 2026",
    mode: "Remoto",
    summary:
      "Soluciones a medida y WordPress Multisite para clientes comerciales en agencia internacional.",
    highlights: [
      "Jornada completa (8 h/día) en entorno de agencia",
      "Custom Post Types y JetEngine para arquitecturas de contenido flexibles",
      "Integraciones en JavaScript nativo orientadas a WPO y SEO",
    ],
  },
  {
    id: "novacode",
    role: "Desarrollador Web Full Stack Independiente",
    company: "Novacode",
    period: "Nov 2024 – Actualidad",
    mode: "Bogotá / Remoto",
    summary:
      "Aplicaciones escalables, portales y e-commerce enfocados en conversión y WPO.",
    highlights: [
      "Aplicaciones web y plataformas SaaS en producción con Next.js y PostgreSQL / Supabase",
      "Portales de noticias y e-commerce orientados a conversión",
      "Optimización de rendimiento (WPO) y SEO técnico",
    ],
  },
];

/* ============================================================
 *  FORMACIÓN ACADÉMICA Y CERTIFICACIONES
 * ============================================================ */

export const EDUCATION: EducationItem[] = [
  {
    id: "ingenieria-sistemas",
    title: "Ingeniería de Sistemas",
    institution: "TEINCO",
    status: "Plan de estudios culminado, pendiente de grado",
  },
  {
    id: "tecnologo-software",
    title: "Tecnólogo en Desarrollo de Software",
    institution: "TEINCO",
    status: "Titulado",
  },
  {
    id: "tecnico-programacion",
    title: "Técnico Profesional en Programación de Sistemas de la Información",
    institution: "TEINCO",
    status: "Titulado",
  },
  {
    id: "tecnologo-gestion",
    title: "Tecnólogo en Gestión Administrativa",
    institution: "SENA",
    status: "Titulado",
    period: "2019 – 2021",
  },
  {
    id: "curso-moviles",
    title: "Desarrollo de Aplicaciones Móviles",
    institution: "Compensar",
    status: "Certificado",
    period: "Julio 2025",
  },
  {
    id: "curso-ecommerce",
    title: "E-commerce y Negocios Digitales",
    institution: "Compensar",
    status: "Certificado",
    period: "Junio 2025",
  },
];