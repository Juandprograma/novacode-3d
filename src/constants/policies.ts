import { CONTACT, PROFILE } from "@/constants/profile";
import type { PolicyContent, PolicyId } from "@/types";

/* ============================================================
 *  TEXTOS LEGALES — centralizados para los PolicyModal.
 *  HTML estático controlado (sin input de usuario).
 * ============================================================ */

export const POLICIES: Record<PolicyId, PolicyContent> = {
  legal: {
    id: "legal",
    title: "Aviso Legal",
    html: `<p>
      <strong>1. Aviso Legal</strong><br/>
      NovaCode, operado por ${PROFILE.name} en Bogotá, Colombia,
      ofrece servicios de desarrollo web, software y diseño interactivo. Al acceder a
      este sitio, el usuario acepta los términos aquí descritos.
      <br/>
      <strong>2. Propiedad Intelectual</strong><br/>
      Todo el contenido, diseño, código fuente, gráficos y elementos interactivos
      presentes en los sitios web desarrollados por NovaCode son propiedad
      exclusiva de sus respectivos dueños o de ${PROFILE.name}, bajo
      las leyes de propiedad intelectual vigentes.
    </p>`,
  },
  privacy: {
    id: "privacy",
    title: "Política de Privacidad",
    html: `<p>
      Su privacidad es importante. NovaCode se compromete a proteger cualquier dato personal
      recopilado a través de formularios de contacto o herramientas interactivas.
      Estos datos se utilizan exclusivamente para:
      gestionar solicitudes de servicios y consultas,
      mejorar la experiencia del usuario en nuestras plataformas y
      enviar información relevante sobre servicios contratados.
      No compartimos, vendemos ni alquilamos su información personal a terceros sin su
      consentimiento explícito, salvo requerimiento legal.
    </p>`,
  },
  cookies: {
    id: "cookies",
    title: "Cookies",
    html: `<p>
      <strong>4. Cookies y Tecnologías de Seguimiento</strong><br/>
      NovaCode puede utilizar tecnologías estándar de análisis web para entender
      cómo se utilizan nuestras plataformas y optimizar el rendimiento técnico.
      <br/>
      <strong>5. Modificaciones</strong><br/>
      NovaCode se reserva el derecho de modificar estos términos en cualquier
      momento. La versión vigente será publicada directamente en este espacio.
      <strong>Contacto:</strong> para cualquier consulta sobre estas políticas,
      escriba a <a href="mailto:${CONTACT.email}" style="color:#d4af37">${CONTACT.email}</a>.
    </p>`,
  },
};