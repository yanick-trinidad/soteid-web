import {
  ASSISTANT_QUICK_PROMPTS,
  ASSISTANT_WELCOME,
  ASSISTANT_INTENTS,
  ASSISTANT_FALLBACK,
} from "../data/assistant-kb.js";
import { SITE_CONFIG } from "../data/site-config.js";
import { buildWhatsAppUrl, isSafeWhatsAppUrl } from "./whatsapp.js";

const MAX_QUERY_LENGTH = 240;
const MIN_QUERY_INTERVAL_MS = 600;

/**
 * Normaliza texto para coincidencias seguras (sin tildes, minúsculas, sin caracteres de control).
 * @param {string} raw
 * @returns {string}
 */
function normalizeInput(raw) {
  return String(raw || "")
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, MAX_QUERY_LENGTH);
}

function toSearchKey(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

/**
 * Resuelve la respuesta sobre la base de conocimiento verificada (inmune a prompt injection).
 * @param {string} cleanQuery
 * @returns {{ reply: string, whatsappMessage: string }}
 */
function resolveAssistantReply(cleanQuery) {
  const normalized = toSearchKey(cleanQuery);

  let bestIntent = null;
  let bestScore = 0;

  ASSISTANT_INTENTS.forEach((intent) => {
    let score = 0;
    intent.keywords.forEach((keyword) => {
      if (normalized.includes(keyword)) {
        score += keyword.includes(" ") ? 3 : 1;
      }
    });
    if (score > bestScore) {
      bestScore = score;
      bestIntent = intent;
    }
  });

  if (bestIntent && bestScore > 0) {
    return {
      reply: bestIntent.reply,
      whatsappMessage: bestIntent.whatsappSuggestion,
    };
  }

  return {
    reply: ASSISTANT_FALLBACK,
    whatsappMessage: `${SITE_CONFIG.defaultMessages.assistantFallback}\nConsulta: ${cleanQuery}`,
  };
}

/**
 * Inicializa el widget Asistente SOTEID:
 * - 100 % local en el navegador (cero API keys, cero envío a terceros, CSP estricta intacta).
 * - Renderizado seguro mediante createElement + textContent (cero innerHTML).
 * - Totalmente operable con teclado y Escape.
 */
export function initAssistant() {
  const launcher = document.getElementById("assistant-launcher");
  const panel = document.getElementById("assistant-panel");
  const closeBtn = document.getElementById("assistant-close");
  const messagesBox = document.getElementById("assistant-messages");
  const chipsBox = document.getElementById("assistant-chips");
  const form = document.getElementById("assistant-form");
  const input = document.getElementById("assistant-input");

  if (!launcher || !panel || !messagesBox || !chipsBox || !form || !input) {
    return;
  }

  let initialized = false;
  let lastQueryAt = 0;

  const appendMessage = (sender, text, whatsappMessage = null) => {
    const bubble = document.createElement("div");
    bubble.className = `assistant-msg assistant-msg--${sender}`;

    const textEl = document.createElement("p");
    textEl.textContent = text;
    bubble.appendChild(textEl);

    if (sender === "bot" && whatsappMessage) {
      const waUrl = buildWhatsAppUrl(whatsappMessage);
      if (isSafeWhatsAppUrl(waUrl)) {
        const waLink = document.createElement("a");
        waLink.className = "assistant-msg__wa-link";
        waLink.href = waUrl;
        waLink.target = "_blank";
        waLink.rel = "noopener noreferrer";
        waLink.textContent = "Cotizar esto por WhatsApp";
        bubble.appendChild(waLink);
      }
    }

    messagesBox.appendChild(bubble);
    messagesBox.scrollTop = messagesBox.scrollHeight;
  };

  const handleQuery = (rawText) => {
    const now = Date.now();
    if (now - lastQueryAt < MIN_QUERY_INTERVAL_MS) return;

    const cleanQuery = normalizeInput(rawText);
    if (!cleanQuery) return;

    lastQueryAt = now;
    appendMessage("user", cleanQuery);

    const { reply, whatsappMessage } = resolveAssistantReply(cleanQuery);
    appendMessage("bot", reply, whatsappMessage);
  };

  const renderQuickPrompts = () => {
    const fragment = document.createDocumentFragment();
    ASSISTANT_QUICK_PROMPTS.forEach((promptText) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "assistant-chip";
      chip.textContent = promptText;
      chip.addEventListener("click", () => {
        handleQuery(promptText);
      });
      fragment.appendChild(chip);
    });
    chipsBox.replaceChildren(fragment);
  };

  const setOpen = (isOpen) => {
    panel.hidden = !isOpen;
    launcher.setAttribute("aria-expanded", String(isOpen));

    if (isOpen) {
      if (!initialized) {
        appendMessage("bot", ASSISTANT_WELCOME);
        renderQuickPrompts();
        initialized = true;
      }
      input.focus();
    }
  };

  launcher.addEventListener("click", () => {
    const isCurrentlyOpen = !panel.hidden;
    setOpen(!isCurrentlyOpen);
  });

  closeBtn?.addEventListener("click", () => {
    setOpen(false);
    launcher.focus();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !panel.hidden) {
      setOpen(false);
      launcher.focus();
    }
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = input.value;
    input.value = "";
    handleQuery(value);
  });
}
