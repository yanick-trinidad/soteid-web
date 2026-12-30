import { SERVICES } from "../data/services.js";
import { PORTFOLIO_PROJECTS, REGIONAL_BRANDS } from "../data/portfolio.js";
import { ABOUT_HIGHLIGHTS, PROCESS_STEPS, FAQ_ITEMS } from "../data/content.js";
import { buildWhatsAppUrl, isSafeHttpsUrl } from "./whatsapp.js";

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
  rocket: [
    { tag: "path", attrs: { d: "M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09Z" } },
    { tag: "path", attrs: { d: "m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2Z" } },
    { tag: "path", attrs: { d: "M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" } },
    { tag: "path", attrs: { d: "M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" } },
  ],
  award: [
    { tag: "circle", attrs: { cx: "12", cy: "8", r: "6" } },
    { tag: "path", attrs: { d: "M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" } },
  ],
  briefcase: [
    { tag: "rect", attrs: { x: "2", y: "7", width: "20", height: "14", rx: "2" } },
    { tag: "path", attrs: { d: "M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" } },
    { tag: "path", attrs: { d: "M2 13h20" } },
  ],
  certificate: [
    { tag: "path", attrs: { d: "M22 10v6M2 10l10-5 10 5-10 5z" } },
    { tag: "path", attrs: { d: "M6 12v5c3 3 9 3 12 0v-5" } },
  ],
  community: [
    { tag: "path", attrs: { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" } },
    { tag: "circle", attrs: { cx: "9", cy: "7", r: "4" } },
    { tag: "path", attrs: { d: "M22 21v-2a4 4 0 0 0-3-3.87" } },
    { tag: "path", attrs: { d: "M16 3.13a4 4 0 0 1 0 7.75" } },
  ],
  arrow: [
    { tag: "path", attrs: { d: "M5 12h14" } },
    { tag: "path", attrs: { d: "m13 6 6 6-6 6" } },
  ],
  external: [
    { tag: "path", attrs: { d: "M15 3h6v6" } },
    { tag: "path", attrs: { d: "M10 14 21 3" } },
    { tag: "path", attrs: { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" } },
  ],
  plus: [
    { tag: "path", attrs: { d: "M12 5v14" } },
    { tag: "path", attrs: { d: "M5 12h14" } },
  ],
};

/**
 * Construye un ícono SVG usando APIs seguras del DOM.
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
 * Renderiza las tarjetas reutilizables de servicios con precios «desde».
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

    const priceBox = document.createElement("div");
    priceBox.className = "service-card__price";

    const priceVal = document.createElement("span");
    priceVal.className = "service-card__price-value";
    priceVal.textContent = service.priceFrom;

    const priceNote = document.createElement("span");
    priceNote.className = "service-card__price-note";
    priceNote.textContent = service.priceNote;

    priceBox.append(priceVal, priceNote);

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
    card.append(top, title, priceBox, description, featuresList, footer);
    fragment.appendChild(card);
  });

  container.replaceChildren(fragment);
}

/**
 * Renderiza los 3 proyectos reales del portafolio y la franja de marcas acompañadas.
 */
export function renderPortfolio() {
  const container = document.getElementById("portfolio-grid");
  if (container) {
    const fragment = document.createDocumentFragment();

    PORTFOLIO_PROJECTS.forEach((project) => {
      const card = document.createElement("article");
      card.className = "project-card";
      const titleId = `project-title-${project.id}`;
      card.setAttribute("aria-labelledby", titleId);

      // Cabecera visual de proyecto en producción
      const preview = document.createElement("div");
      preview.className = "project-card__preview";

      const bar = document.createElement("div");
      bar.className = "project-card__browser-bar";

      const dots = document.createElement("span");
      dots.className = "project-card__dots";
      dots.setAttribute("aria-hidden", "true");
      dots.append(
        document.createElement("span"),
        document.createElement("span"),
        document.createElement("span")
      );

      const domain = document.createElement("span");
      domain.className = "project-card__domain";
      domain.textContent = project.domainLabel;

      bar.append(dots, domain);

      const previewMeta = document.createElement("div");
      previewMeta.className = "project-card__preview-meta";

      const badge = document.createElement("span");
      badge.className = "project-card__badge";
      badge.textContent = project.badge;

      const livePill = document.createElement("span");
      livePill.className = "project-card__live-pill";
      livePill.textContent = "En producción";

      previewMeta.append(badge, livePill);
      preview.append(bar, previewMeta);

      // Cuerpo de la tarjeta
      const body = document.createElement("div");
      body.className = "project-card__body";

      const client = document.createElement("p");
      client.className = "project-card__client";
      client.textContent = project.client;

      const title = document.createElement("h3");
      title.className = "project-card__title";
      title.id = titleId;
      title.textContent = project.title;

      const summary = document.createElement("p");
      summary.className = "project-card__summary";
      summary.textContent = project.summary;

      const list = document.createElement("ul");
      list.className = "project-card__highlights";
      project.highlights.forEach((itemText) => {
        const li = document.createElement("li");
        li.textContent = itemText;
        list.appendChild(li);
      });

      const actions = document.createElement("div");
      actions.className = "project-card__actions";

      if (isSafeHttpsUrl(project.liveUrl)) {
        const liveBtn = document.createElement("a");
        liveBtn.className = "btn btn--secondary btn--sm btn--full";
        liveBtn.href = project.liveUrl;
        liveBtn.target = "_blank";
        liveBtn.rel = "noopener noreferrer";
        liveBtn.setAttribute(
          "aria-label",
          `Ver proyecto ${project.title} en vivo (se abre en pestaña nueva)`
        );

        const liveText = document.createElement("span");
        liveText.textContent = "Ver proyecto en vivo";
        liveBtn.append(liveText, createSvgIcon("external", { strokeWidth: "2" }));
        actions.appendChild(liveBtn);
      }

      const quoteBtn = document.createElement("a");
      quoteBtn.className = "btn btn--ghost btn--sm btn--full";
      quoteBtn.href = buildWhatsAppUrl(project.whatsappMessage);
      quoteBtn.target = "_blank";
      quoteBtn.rel = "noopener noreferrer";
      quoteBtn.setAttribute(
        "aria-label",
        `Cotizar un proyecto similar a ${project.title} por WhatsApp`
      );

      const quoteText = document.createElement("span");
      quoteText.textContent = "Cotizar algo similar";
      quoteBtn.append(quoteText, createSvgIcon("arrow", { strokeWidth: "2" }));
      actions.appendChild(quoteBtn);

      body.append(client, title, summary, list, actions);
      card.append(preview, body);
      fragment.appendChild(card);
    });

    container.replaceChildren(fragment);
  }

  const brandsList = document.getElementById("regional-brands-list");
  if (brandsList) {
    const brandsFragment = document.createDocumentFragment();
    REGIONAL_BRANDS.forEach((brand) => {
      const li = document.createElement("li");
      li.className = "brands-strip__item";
      li.textContent = brand;
      brandsFragment.appendChild(li);
    });
    brandsList.replaceChildren(brandsFragment);
  }
}

/**
 * Renderiza el bloque 2 de Nosotros: Trayectoria y logros destacados de Yanick Trinidad.
 */
export function renderAboutHighlights() {
  const container = document.getElementById("about-achievements");
  if (!container) return;

  const fragment = document.createDocumentFragment();

  ABOUT_HIGHLIGHTS.forEach((item) => {
    const card = document.createElement("article");
    card.className = "achievement-card";

    const header = document.createElement("div");
    header.className = "achievement-card__header";

    const iconWrap = document.createElement("div");
    iconWrap.className = "achievement-card__icon";
    iconWrap.appendChild(createSvgIcon(item.icon));

    const title = document.createElement("h3");
    title.className = "achievement-card__title";
    title.textContent = item.title;

    header.append(iconWrap, title);

    const desc = document.createElement("p");
    desc.className = "achievement-card__description";
    desc.textContent = item.description;

    card.append(header, desc);
    fragment.appendChild(card);
  });

  container.replaceChildren(fragment);
}

/**
 * Renderiza los pasos ordenados del Proceso de Trabajo.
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
 * Renderiza el acordeón interactivo y accesible de Preguntas Frecuentes.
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
