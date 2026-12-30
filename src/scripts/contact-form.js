import { SERVICES } from "../data/services.js";
import { buildWhatsAppUrl, isSafeWhatsAppUrl } from "./whatsapp.js";

const ALLOWED_SERVICES = new Set([
  ...SERVICES.map((service) => service.title),
  "Solución integral (varios servicios)",
]);

const NAME_PATTERN = /^[A-Za-zÀ-ÿÑñ\s.'-]{2,80}$/;
const MIN_FILL_TIME_MS = 2000;
const COOLDOWN_MS = 15000;
const COOLDOWN_STORAGE_KEY = "soteid_quote_last_submit";

/**
 * Elimina caracteres de control no imprimibles y normaliza espacios.
 * @param {string} value
 * @param {number} maxLength
 * @returns {string}
 */
function sanitizeText(value, maxLength) {
  return String(value || "")
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

/**
 * Lee el último timestamp de envío para limitar ráfagas repetitivas.
 * @returns {number}
 */
function getLastSubmitTimestamp() {
  try {
    const raw = window.sessionStorage.getItem(COOLDOWN_STORAGE_KEY);
    return raw ? Number(raw) : 0;
  } catch {
    return 0;
  }
}

/**
 * Registra el timestamp de envío en sessionStorage.
 * @param {number} timestamp
 */
function setLastSubmitTimestamp(timestamp) {
  try {
    window.sessionStorage.setItem(COOLDOWN_STORAGE_KEY, String(timestamp));
  } catch {
    // Fallback silencioso si sessionStorage está restringido
  }
}

/**
 * Formulario ligero y endurecido de cotización hacia WhatsApp:
 * - Cero uso de innerHTML (render seguro con nodos DOM y textContent).
 * - Validación estricta de formato, longitud y lista blanca de servicio.
 * - Protección anti-spam: campo honeypot, tiempo mínimo de llenado y cooldown.
 * - Punto de extensión listo para Cloudflare Turnstile si en el futuro se agrega /api/contact.
 */
export function initContactForm() {
  const form = document.getElementById("quote-form");
  const feedback = document.getElementById("quote-feedback");

  if (!form || !feedback) return;

  const loadedAt = Date.now();
  const nameInput = document.getElementById("client-name");
  const businessInput = document.getElementById("client-business");
  const serviceSelect = document.getElementById("client-service");
  const detailsInput = document.getElementById("client-details");
  const honeypotInput = document.getElementById("client-website");

  const showFeedback = (type, text, actionLink = null) => {
    feedback.hidden = false;
    feedback.className = `quote-form__feedback quote-form__feedback--${type}`;
    feedback.replaceChildren();

    const messageNode = document.createTextNode(text);
    feedback.appendChild(messageNode);

    if (actionLink && isSafeWhatsAppUrl(actionLink.href)) {
      feedback.appendChild(document.createTextNode(" "));
      const anchor = document.createElement("a");
      anchor.href = actionLink.href;
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
      anchor.textContent = actionLink.label;
      feedback.appendChild(anchor);
    }
  };

  const clearValidationState = () => {
    [nameInput, businessInput, serviceSelect, detailsInput].forEach((field) => {
      field?.removeAttribute("aria-invalid");
    });
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    clearValidationState();

    // 1. Defensa anti-bot: campo honeypot oculto (si se llena, descartar silenciosamente)
    if (honeypotInput && honeypotInput.value.trim() !== "") {
      form.reset();
      showFeedback(
        "success",
        "Gracias por escribirnos. Si deseas atención inmediata, utiliza el botón directo de WhatsApp."
      );
      return;
    }

    // 2. Defensa anti-bot: envío demasiado rápido tras cargar la página
    const now = Date.now();
    if (now - loadedAt < MIN_FILL_TIME_MS) {
      showFeedback(
        "error",
        "Tómate un momento para revisar tus datos antes de enviar la solicitud."
      );
      return;
    }

    // 3. Control básico de abuso (cooldown entre envíos consecutivos)
    const elapsedSinceLast = now - getLastSubmitTimestamp();
    if (elapsedSinceLast < COOLDOWN_MS) {
      const remainingSeconds = Math.ceil((COOLDOWN_MS - elapsedSinceLast) / 1000);
      showFeedback(
        "error",
        `Por seguridad, espera ${remainingSeconds} segundos antes de generar otra solicitud.`
      );
      return;
    }

    // 4. Sanitización y validación estricta de formato y longitud
    const name = sanitizeText(nameInput?.value, 80);
    const business = sanitizeText(businessInput?.value, 100);
    const service = sanitizeText(serviceSelect?.value, 80);
    const details = sanitizeText(detailsInput?.value, 600);

    if (!NAME_PATTERN.test(name)) {
      nameInput?.setAttribute("aria-invalid", "true");
      nameInput?.focus();
      showFeedback(
        "error",
        "Ingresa un nombre válido (solo letras y espacios, entre 2 y 80 caracteres)."
      );
      return;
    }

    if (business && business.length < 2) {
      businessInput?.setAttribute("aria-invalid", "true");
      businessInput?.focus();
      showFeedback(
        "error",
        "Si indicas tu empresa o negocio, escribe al menos 2 caracteres."
      );
      return;
    }

    if (!ALLOWED_SERVICES.has(service)) {
      serviceSelect?.setAttribute("aria-invalid", "true");
      serviceSelect?.focus();
      showFeedback(
        "error",
        "Selecciona un servicio válido de la lista para cotizar."
      );
      return;
    }

    if (details.length < 10 || details.length > 600) {
      detailsInput?.setAttribute("aria-invalid", "true");
      detailsInput?.focus();
      showFeedback(
        "error",
        "Describe tu proyecto usando entre 10 y 600 caracteres para prepararte una mejor propuesta."
      );
      return;
    }

    const lines = [
      "Hola SOTEID, quiero solicitar una cotización desde su sitio web:",
      `• Nombre: ${name}`,
      business ? `• Empresa / Negocio: ${business}` : null,
      `• Servicio de interés: ${service}`,
      `• Detalles del proyecto: ${details}`,
    ].filter(Boolean);

    const whatsappUrl = buildWhatsAppUrl(lines.join("\n"));
    if (!isSafeWhatsAppUrl(whatsappUrl)) {
      showFeedback(
        "error",
        "No fue posible generar el enlace de contacto. Intenta con el botón directo de WhatsApp."
      );
      return;
    }

    setLastSubmitTimestamp(now);
    const popup = window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    showFeedback(
      "success",
      popup
        ? "Tu solicitud quedó lista para enviarse por WhatsApp. Si no se abrió automáticamente,"
        : "Tu mensaje ya está preparado.",
      {
        href: whatsappUrl,
        label: "haz clic aquí para abrir WhatsApp.",
      }
    );
  });
}
