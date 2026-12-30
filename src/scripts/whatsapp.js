import { SITE_CONFIG } from "../data/site-config.js";

const WHATSAPP_ORIGIN = "https://wa.me/";

/**
 * Genera una URL limpia y validada de WhatsApp con mensaje prellenado.
 * @param {string} message
 * @returns {string}
 */
export function buildWhatsAppUrl(message) {
  const cleanPhone = String(SITE_CONFIG.whatsappNumber || "").replace(/\D/g, "");
  const safeMessage = String(message || SITE_CONFIG.defaultMessages.hero).slice(
    0,
    1000
  );
  const url = `${WHATSAPP_ORIGIN}${cleanPhone}?text=${encodeURIComponent(
    safeMessage
  )}`;

  return isSafeWhatsAppUrl(url) ? url : `${WHATSAPP_ORIGIN}${cleanPhone}`;
}

/**
 * Valida estrictamente que una URL apunte únicamente al protocolo y host oficial de WhatsApp.
 * @param {string} url
 * @returns {boolean}
 */
export function isSafeWhatsAppUrl(url) {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" && parsed.hostname === "wa.me";
  } catch {
    return false;
  }
}

/**
 * Valida que una URL externa use estrictamente HTTPS.
 * @param {string} url
 * @returns {boolean}
 */
export function isSafeHttpsUrl(url) {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

/**
 * Sincroniza enlaces de WhatsApp, Instagram y datos de contacto desde SITE_CONFIG.
 */
export function bindSiteContactLinks() {
  document.querySelectorAll("[data-whatsapp-key]").forEach((el) => {
    const key = el.getAttribute("data-whatsapp-key");
    const message =
      SITE_CONFIG.defaultMessages[key] || SITE_CONFIG.defaultMessages.hero;
    const url = buildWhatsAppUrl(message);

    if (isSafeWhatsAppUrl(url)) {
      el.setAttribute("href", url);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    }
  });

  document.querySelectorAll("[data-instagram-link]").forEach((el) => {
    if (isSafeHttpsUrl(SITE_CONFIG.instagramUrl)) {
      el.setAttribute("href", SITE_CONFIG.instagramUrl);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    }
  });

  document.querySelectorAll("[data-contact-phone]").forEach((el) => {
    el.textContent = SITE_CONFIG.whatsappDisplay;
  });

  document.querySelectorAll("[data-contact-email]").forEach((el) => {
    el.textContent = SITE_CONFIG.email;
    if (el.tagName === "A") {
      el.setAttribute("href", `mailto:${SITE_CONFIG.email}`);
    }
  });

  document.querySelectorAll("[data-contact-schedule]").forEach((el) => {
    el.textContent = SITE_CONFIG.schedule;
  });

  document.querySelectorAll("[data-contact-location]").forEach((el) => {
    el.textContent = SITE_CONFIG.location;
  });

  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}
