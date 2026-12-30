import { SERVICES } from "../data/services.js";
import { PROCESS_STEPS, FAQ_ITEMS } from "../data/content.js";
import { buildWhatsAppUrl } from "./whatsapp.js";

const SVG_NS = "http://www.w3.org/2000/svg";

const ICON_SHAPES = {
  globe: [
    { tag: "circle", attrs: { cx: "12", cy: "12", r: "9" } },
    { tag: "path", attrs: { d: "M3 12h18" } },
    { tag: "path", attrs: { d: "M12 3a14 14 0 0 1 0 18" } },
    { tag: "path", attrs: { d: "M12 3a14 14 0 0 0 0 18" } },
  ],
  catalog: [
    { tag: "rect", attrs: { x: "3", y: "4", width: "7", height: "7", rx: "1.5" } },
    { tag: "rect", attrs: { x: "14", y: "4", width: "7", height: "7", rx: "1.5" } },
    { tag: "rect", attrs: { x: "3", y: "13", width: "7", height: "7", rx: "1.5" } },
    { tag: "rect", attrs: { x: "14", y: "13", width: "7", height: "7", rx: "1.5" } },
  ],
  megaphone: [
    { tag: "path", attrs: { d: "M3 11v2a1 1 0 0 0 1 1h3l5 4V6L7 10H4a1 1 0 0 0-1 1Z" } },
    { tag: "path", attrs: { d: "M16 9a4 4 0 0 1 0 6" } },
    { tag: "path", attrs: { d: "M19 6.5a8 8 0 0 1 0 11" } },
  ],
  spark: [{ tag: "path", attrs: { d: "M13 2 4 14h7l-1 8 9-12h-7l1-8Z" } }],
  arrow: [
    { tag: "path", attrs: { d: "M5 12h14" } },
    { tag: "path", attrs: { d: "m13 6 6 6-6 6" } },
  ],
  plus: [
    { tag: "path", attrs: { d: "M12 5v14" } },
    { tag: "path", attrs: { d: "M5 12h14" } },
  ],
};

/**
 * Construye un ícono SVG usando DOM seguro (sin innerHTML).
 * @param {string} iconName
 * @param {{ strokeWidth?: string, width?: string, height?: string }} [options]
 * @returns {SVGSVGElement}
 */
function createSvgIcon(iconName, options = {}) {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", options.strokeWidth || "1.8");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");

  if (options.width) svg.setAttribute("width", options.width);
  if (options.height) svg.setAttribute("height", options.height);

  const shapes = ICON_SHAPES[iconName] || [];
  shapes.forEach(({ tag, attrs }) => {
    const node = document.createElementNS(SVG_NS, tag);
    Object.entries(attrs).forEach(([key, value]) => {
      node.setAttribute(key, value);
    });
    svg.appendChild(node);
  });

  return svg;
}

/**
 * Renderiza las tarjetas reutilizables de servicios sin usar innerHTML.
 */
export function renderServices() {
  const container = document.getElementById("services-grid");
  if (!container) return;

  const fragment = document.createDocumentFragment();

  SERVICES.forEach((service) => {
    const card = document.createElement("article");
    card.className = "service-card";
    const titleId = `service-title-${service.id}`;
    card.setAttribute("aria-labelledby", titleId);

    const top = document.createElement("div");
    top.className = "service-card__top";

    const iconWrap = document.createElement("div");
    iconWrap.className = "service-card__icon";
    iconWrap.appendChild(createSvgIcon(service.icon));

    const tag = document.createElement("span");
    tag.className = "service-card__tag";
    tag.textContent = service.tag;

    top.append(iconWrap, tag);

    const title = document.createElement("h3");
    title.className = "service-card__title";
    title.id = titleId;
    title.textContent = service.title;

    const description = document.createElement("p");
    description.className = "service-card__description";
    description.textContent = service.description;

    const featuresList = document.createElement("ul");
    featuresList.className = "service-card__features";
    service.features.forEach((featureText) => {
      const li = document.createElement("li");
      li.textContent = featureText;
      featuresList.appendChild(li);
    });

    const footer = document.createElement("div");
    footer.className = "service-card__footer";

    const ctaLink = document.createElement("a");
    ctaLink.className = "btn btn--ghost btn--full";
    ctaLink.href = buildWhatsAppUrl(service.whatsappMessage);
    ctaLink.target = "_blank";
    ctaLink.rel = "noopener noreferrer";
    ctaLink.setAttribute("aria-label", `${service.ctaLabel} por WhatsApp`);

    const ctaText = document.createElement("span");
    ctaText.textContent = service.ctaLabel;
    ctaLink.append(ctaText, createSvgIcon("arrow", { strokeWidth: "2" }));

    footer.appendChild(ctaLink);
    card.append(top, title, description, featuresList, footer);
    fragment.appendChild(card);
  });

  container.replaceChildren(fragment);
}

/**
 * Renderiza los pasos ordenados del Proceso de Trabajo sin usar innerHTML.
 */
export function renderProcess() {
  const container = document.getElementById("process-list");
  if (!container) return;

  const fragment = document.createDocumentFragment();

  PROCESS_STEPS.forEach((step) => {
    const li = document.createElement("li");
    li.className = "process-step";

    const num = document.createElement("span");
    num.className = "process-step__number";
    num.setAttribute("aria-hidden", "true");
    num.textContent = step.number;

    const title = document.createElement("h3");
    title.className = "process-step__title";
    title.textContent = step.title;

    const desc = document.createElement("p");
    desc.className = "process-step__description";
    desc.textContent = step.description;

    li.append(num, title, desc);
    fragment.appendChild(li);
  });

  container.replaceChildren(fragment);
}

/**
 * Renderiza el acordeón interactivo y accesible de Preguntas Frecuentes sin innerHTML.
 */
export function renderFaq() {
  const container = document.getElementById("faq-list");
  if (!container) return;

  const fragment = document.createDocumentFragment();
  const triggers = [];

  FAQ_ITEMS.forEach((item, index) => {
    const isFirst = index === 0;
    const panelId = `panel-${item.id}`;
    const triggerId = `trigger-${item.id}`;

    const article = document.createElement("article");
    article.className = isFirst ? "faq-item is-open" : "faq-item";

    const heading = document.createElement("h3");
    heading.className = "faq-item__heading";

    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "faq-item__trigger";
    trigger.id = triggerId;
    trigger.setAttribute("aria-expanded", String(isFirst));
    trigger.setAttribute("aria-controls", panelId);

    const questionSpan = document.createElement("span");
    questionSpan.textContent = item.question;

    const iconSpan = document.createElement("span");
    iconSpan.className = "faq-item__icon";
    iconSpan.setAttribute("aria-hidden", "true");
    iconSpan.appendChild(
      createSvgIcon("plus", { strokeWidth: "2", width: "16", height: "16" })
    );

    trigger.append(questionSpan, iconSpan);
    heading.appendChild(trigger);

    const panel = document.createElement("div");
    panel.id = panelId;
    panel.className = "faq-item__panel";
    panel.setAttribute("role", "region");
    panel.setAttribute("aria-labelledby", triggerId);
    panel.hidden = !isFirst;

    const answerP = document.createElement("p");
    answerP.textContent = item.answer;
    panel.appendChild(answerP);

    article.append(heading, panel);
    fragment.appendChild(article);
    triggers.push(trigger);
  });

  container.replaceChildren(fragment);

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const currentItem = trigger.closest(".faq-item");
      const currentPanel = document.getElementById(
        trigger.getAttribute("aria-controls")
      );
      const isExpanded = trigger.getAttribute("aria-expanded") === "true";

      triggers.forEach((otherTrigger) => {
        if (otherTrigger === trigger) return;
        const otherItem = otherTrigger.closest(".faq-item");
        const otherPanel = document.getElementById(
          otherTrigger.getAttribute("aria-controls")
        );
        otherTrigger.setAttribute("aria-expanded", "false");
        otherItem?.classList.remove("is-open");
        if (otherPanel) otherPanel.hidden = true;
      });

      trigger.setAttribute("aria-expanded", String(!isExpanded));
      currentItem?.classList.toggle("is-open", !isExpanded);
      if (currentPanel) {
        currentPanel.hidden = isExpanded;
      }
    });
  });
}
