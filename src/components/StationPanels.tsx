"use client";

import { useState, useEffect } from "react";
import {
  X,
  Rocket,
  ExternalLink,
  MessageCircle,
  Code2,
  Server,
  Cloud,
  Gauge,
  Github,
  Instagram,
  Mail,
  Globe,
  Sparkles,
  LucideIcon,
} from "lucide-react";
import * as THREE from "three";
import { STATION_CONTENT } from "@/constants/stations";
import type {
  EducationItem,
  ExperienceItem,
  PanelButton,
  PanelButtonIcon,
  PanelStyle,
  ProjectItem,
  SocialIcon,
  SocialLink,
  StackCategory,
  StackIcon,
  StationId,
  StationPanelContent,
} from "@/types";

interface StationPanelsProps {
  vehiclePosition: THREE.Vector3;
  activeStation: string | null;
  onClose: () => void;
  /** Teletransporta el vehículo a una estación (usado por botones internos de navegación) */
  onNavigate?: (target: StationId) => void;
}

// Mapas de iconos — los datos viven en constantes, aquí solo render
const BUTTON_ICONS: Record<PanelButtonIcon, LucideIcon> = {
  whatsapp: MessageCircle,
  rocket: Rocket,
  external: ExternalLink,
  mail: Mail,
};

const STACK_ICONS: Record<StackIcon, LucideIcon> = {
  code: Code2,
  server: Server,
  cloud: Cloud,
  gauge: Gauge,
};

const SOCIAL_ICONS: Record<SocialIcon, LucideIcon> = {
  github: Github,
  instagram: Instagram,
  mail: Mail,
  globe: Globe,
  linkedin: Github,
  external: ExternalLink,
};

const STYLE_COLORS: Record<PanelStyle, { primary: string; bg: string; border: string }> = {
  gold: { primary: "#D4AF37", bg: "rgba(212, 175, 55, 0.1)", border: "#D4AF37" },
  purple: { primary: "#9B59B6", bg: "rgba(155, 89, 182, 0.1)", border: "#9B59B6" },
  blue: { primary: "#3498DB", bg: "rgba(52, 152, 219, 0.1)", border: "#3498DB" },
  orange: { primary: "#E67E22", bg: "rgba(230, 126, 34, 0.1)", border: "#E67E22" },
  green: { primary: "#25D366", bg: "rgba(37, 211, 102, 0.1)", border: "#25D366" },
};

export function StationPanels({ activeStation, onClose, onNavigate }: StationPanelsProps) {
  const [visible, setVisible] = useState(false);
  const [content, setContent] = useState<StationPanelContent | null>(null);

  useEffect(() => {
    const panel = activeStation ? STATION_CONTENT[activeStation as keyof typeof STATION_CONTENT] : undefined;
    if (activeStation && panel) {
      setContent(panel);
      setVisible(true);
    } else {
      setVisible(false);
    }
  }, [activeStation]);

  const handleClose = (e?: React.MouseEvent) => {
    e?.preventDefault();
    e?.stopPropagation();
    setVisible(false);
    setTimeout(onClose, 300);
  };

  const handleButtonClick = (e: React.MouseEvent, button: PanelButton) => {
    if (button.navigateTo) {
      e.preventDefault();
      e.stopPropagation();
      onNavigate?.(button.navigateTo);
      handleClose();
    }
  };

  if (!visible || !content) return null;

  const colors = STYLE_COLORS[content.style];

  return (
    <div
      className="station-panel"
      style={{
        position: "fixed",
        top: 0,
        right: 0,
        width: "100%",
        maxWidth: "480px",
        height: "100vh",
        background: "rgba(0, 0, 0, 0.95)",
        borderLeft: `2px solid ${colors.border}`,
        backdropFilter: "blur(20px)",
        zIndex: 100,
        pointerEvents: "auto" as const,
        padding: "80px 30px 30px",
        overflowY: "auto",
        WebkitOverflowScrolling: "touch",
        transform: visible ? "translateX(0)" : "translateX(100%)",
        transition: "transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
      }}
    >
      {/* Close button - Posicionado con mayor separación y aislamiento táctil total */}
      <button
        onClick={(e) => handleClose(e)}
        onTouchEnd={(e) => {
          e.preventDefault();
          e.stopPropagation();
          handleClose();
        }}
        className="absolute top-6 right-6 w-12 h-12 flex items-center justify-center rounded-full bg-black/60 border border-white/20 hover:bg-white/20 transition-colors cursor-pointer"
        style={{ zIndex: 9999, pointerEvents: "auto" as const }}
        aria-label="Cerrar panel"
      >
        <X className="w-6 h-6" style={{ color: colors.primary, pointerEvents: "none" }} />
      </button>

      {/* Content */}
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h2
            className="text-2xl font-bold tracking-tight mb-2"
            style={{ color: colors.primary, fontFamily: "'JetBrains Mono', monospace" }}
          >
            {content.title}
          </h2>
          <p
            className="text-sm uppercase tracking-widest"
            style={{ color: "rgba(255, 255, 255, 0.6)", fontFamily: "'JetBrains Mono', monospace" }}
          >
            {content.subtitle}
          </p>
        </div>

        {/* Description */}
        {content.description && (
          <p className="text-sm leading-relaxed" style={{ color: "rgba(255, 255, 255, 0.8)" }}>
            {content.description}
          </p>
        )}

        {/* Buttons (CTA / navegación interna) */}
        {content.buttons && (
          <div className="flex flex-col gap-3">
            {content.buttons.map((button, i) => {
              const Icon = BUTTON_ICONS[button.icon];
              if (button.navigateTo) {
                return (
                  <button
                    key={i}
                    onClick={(e) => handleButtonClick(e, button)}
                    className="flex items-center justify-center gap-2 px-6 py-4 rounded-lg font-medium transition-all cursor-pointer border border-white/30 hover:border-white/60 hover:bg-white/5"
                    style={{
                      background: "transparent",
                      color: "#fff",
                      fontFamily: "'JetBrains Mono', monospace",
                    }}
                  >
                    <Icon className="w-5 h-5" />
                    {button.label}
                  </button>
                );
              }
              return (
                <a
                  key={i}
                  href={button.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center justify-center gap-2 px-6 py-4 rounded-lg font-medium transition-all cursor-pointer ${
                    button.primary
                      ? "hover:scale-105 hover:shadow-lg"
                      : "border border-white/30 hover:border-white/60 hover:bg-white/5"
                  }`}
                  style={{
                    background: button.primary ? colors.primary : "transparent",
                    color: button.primary ? "#000" : "#fff",
                    fontFamily: "'JetBrains Mono', monospace",
                  }}
                >
                  <Icon className="w-5 h-5" />
                  {button.label}
                </a>
              );
            })}
          </div>
        )}

        {/* STACK — categorías con chips tecnológicos */}
        {content.stack && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {content.stack.map((category: StackCategory) => {
              const StackIcon = STACK_ICONS[category.icon];
              return (
                <div
                  key={category.id}
                  className="p-4 rounded-lg border border-white/10 hover:border-white/30 transition-all"
                  style={{ background: "rgba(255, 255, 255, 0.05)" }}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <StackIcon className="w-5 h-5" style={{ color: colors.primary }} />
                    <h4 className="font-bold text-sm" style={{ color: "#fff" }}>
                      {category.title}
                    </h4>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {category.items.map((item) => (
                      <span
                        key={item}
                        className="px-2 py-0.5 text-xs rounded"
                        style={{
                          background: colors.bg,
                          color: colors.primary,
                          fontFamily: "'JetBrains Mono', monospace",
                        }}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* PROYECTOS — tarjetas con enlace externo */}
        {content.projects && (
          <div className="space-y-4">
            {content.projects.map((project: ProjectItem) => (
              <div
                key={project.id}
                className={`p-4 rounded-lg border transition-all project-card ${
                  project.highlight ? "ai-highlight" : ""
                }`}
                style={{
                  background: "rgba(255, 255, 255, 0.05)",
                  borderColor: project.highlight ? colors.primary : "rgba(255, 255, 255, 0.1)",
                }}
              >
                <div className="flex items-start justify-between mb-2 gap-2">
                  <h4 className="font-bold text-sm leading-snug" style={{ color: "#fff" }}>
                    {project.name}
                  </h4>
                  {project.highlight && (
                    <Sparkles className="w-4 h-4 shrink-0" style={{ color: colors.primary }} />
                  )}
                </div>
                <p className="text-sm mb-3" style={{ color: "rgba(255, 255, 255, 0.7)" }}>
                  {project.desc}
                </p>
                {project.period && (
                  <p
                    className="text-xs mb-3"
                    style={{ color: "rgba(255, 255, 255, 0.4)", fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    {project.period}
                  </p>
                )}
                <div className="flex flex-wrap gap-2 mb-3">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs rounded"
                      style={{
                        background: colors.bg,
                        color: colors.primary,
                        fontFamily: "'JetBrains Mono', monospace",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs font-semibold transition-colors hover:underline"
                  style={{ color: colors.primary, fontFamily: "'JetBrains Mono', monospace" }}
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  {project.urlLabel}
                </a>
              </div>
            ))}
          </div>
        )}

        {/* PERFIL — tarjeta, experiencia, formación y enlaces */}
        {content.profile && (
          <div className="space-y-6">
            <div
              className="p-6 rounded-lg text-center"
              style={{ background: colors.bg, border: `1px solid ${colors.border}` }}
            >
              <div
                className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl font-bold"
                style={{ background: colors.primary, color: "#000" }}
              >
                {content.profile.initials}
              </div>
              <h3 className="text-xl font-bold mb-1" style={{ color: "#fff" }}>
                {content.profile.name}
              </h3>
              <p className="text-sm mb-2 leading-snug" style={{ color: colors.primary }}>
                {content.profile.role}
              </p>
              <p className="text-xs" style={{ color: "rgba(255, 255, 255, 0.6)" }}>
                {content.profile.educationStatus} • {content.profile.location}
              </p>
            </div>

            {/* Experiencia profesional */}
            {content.experience && (
              <div>
                <h4
                  className="text-sm font-bold mb-3 uppercase tracking-wider"
                  style={{ color: "rgba(255, 255, 255, 0.6)" }}
                >
                  Experiencia
                </h4>
                <div className="space-y-4">
                  {content.experience.map((job: ExperienceItem) => (
                    <div
                      key={job.id}
                      className="p-4 rounded-lg"
                      style={{ background: "rgba(255, 255, 255, 0.05)" }}
                    >
                      <div className="flex items-baseline justify-between gap-2 mb-1 flex-wrap">
                        <span className="font-medium text-sm" style={{ color: "#fff" }}>
                          {job.role}
                        </span>
                        <span
                          className="text-xs whitespace-nowrap"
                          style={{ color: colors.primary, fontFamily: "'JetBrains Mono', monospace" }}
                        >
                          {job.period}
                        </span>
                      </div>
                      <p className="text-xs mb-2" style={{ color: "rgba(255, 255, 255, 0.6)" }}>
                        {job.company} • {job.mode}
                      </p>
                      <p className="text-xs mb-2 leading-relaxed" style={{ color: "rgba(255, 255, 255, 0.7)" }}>
                        {job.summary}
                      </p>
                      <ul className="space-y-1">
                        {job.highlights.map((highlight, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-xs"
                            style={{ color: "rgba(255, 255, 255, 0.6)" }}
                          >
                            <span style={{ color: colors.primary }}>▸</span>
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Formación académica y certificaciones */}
            {content.education && (
              <div>
                <h4
                  className="text-sm font-bold mb-3 uppercase tracking-wider"
                  style={{ color: "rgba(255, 255, 255, 0.6)" }}
                >
                  Formación & Certificaciones
                </h4>
                <div className="space-y-2">
                  {content.education.map((item: EducationItem) => (
                    <div
                      key={item.id}
                      className="p-3 rounded-lg"
                      style={{ background: "rgba(255, 255, 255, 0.05)" }}
                    >
                      <div className="flex items-baseline justify-between gap-2 flex-wrap">
                        <span className="font-medium text-xs" style={{ color: "#fff" }}>
                          {item.title}
                        </span>
                        <span
                          className="text-xs px-2 py-0.5 rounded whitespace-nowrap"
                          style={{ background: colors.bg, color: colors.primary }}
                        >
                          {item.status}
                        </span>
                      </div>
                      <p className="text-xs mt-1" style={{ color: "rgba(255, 255, 255, 0.5)" }}>
                        {item.institution}
                        {item.period ? ` • ${item.period}` : ""}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Enlaces directos */}
            {content.links && (
              <div className="space-y-2">
                {content.links.map((link: SocialLink) => {
                  const LinkIcon = SOCIAL_ICONS[link.icon];
                  return (
                    <a
                      key={link.id}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 rounded-lg transition-all hover:bg-white/10"
                      style={{ background: "rgba(255, 255, 255, 0.05)" }}
                    >
                      <LinkIcon className="w-4 h-4 shrink-0" style={{ color: colors.primary }} />
                      <span className="text-sm" style={{ color: "rgba(255, 255, 255, 0.8)" }}>
                        {link.label}
                      </span>
                      <ExternalLink
                        className="w-3.5 h-3.5 ml-auto shrink-0"
                        style={{ color: "rgba(255, 255, 255, 0.4)" }}
                      />
                    </a>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* CIERRE — CTA + beneficios + contacto directo */}
        {content.cta && (
          <div className="space-y-6">
            <div
              className="p-6 rounded-lg text-center"
              style={{ background: colors.bg, border: `2px solid ${colors.border}` }}
            >
              <p className="text-sm mb-4" style={{ color: "rgba(255, 255, 255, 0.8)" }}>
                Agenda una llamada gratuita y hablemos sobre tu proyecto. Sin compromisos, solo soluciones.
              </p>
              <a
                href={content.cta.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full px-6 py-4 rounded-lg font-bold text-lg transition-all hover:scale-105"
                style={{
                  background: colors.primary,
                  color: "#000",
                  fontFamily: "'JetBrains Mono', monospace",
                }}
              >
                <MessageCircle className="w-6 h-6" />
                {content.cta.label}
              </a>
            </div>

            <div className="space-y-2">
              {content.benefits?.map((benefit: string, i: number) => (
                <div key={i} className="flex items-center gap-3">
                  <span style={{ color: colors.primary }}>✓</span>
                  <span className="text-sm" style={{ color: "rgba(255, 255, 255, 0.7)" }}>
                    {benefit}
                  </span>
                </div>
              ))}
            </div>

            {content.links && (
              <div className="space-y-2">
                <h4
                  className="text-sm font-bold uppercase tracking-wider"
                  style={{ color: "rgba(255, 255, 255, 0.6)" }}
                >
                  Contacto directo
                </h4>
                {content.links.map((link: SocialLink) => {
                  const LinkIcon = SOCIAL_ICONS[link.icon];
                  return (
                    <a
                      key={link.id}
                      href={link.url}
                      target={link.url.startsWith("mailto:") ? undefined : "_blank"}
                      rel={link.url.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                      className="flex items-center gap-3 p-3 rounded-lg transition-all hover:bg-white/10"
                      style={{ background: "rgba(255, 255, 255, 0.05)" }}
                    >
                      <LinkIcon className="w-4 h-4 shrink-0" style={{ color: colors.primary }} />
                      <span className="text-sm truncate" style={{ color: "rgba(255, 255, 255, 0.8)" }}>
                        {link.label}
                      </span>
                    </a>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default StationPanels;