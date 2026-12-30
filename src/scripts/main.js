import { bindSiteContactLinks } from "./whatsapp.js";
import { initNavigation } from "./navigation.js";
import {
  renderServices,
  renderPortfolio,
  renderAboutHighlights,
  renderProcess,
  renderFaq,
} from "./render-sections.js";
import { initContactForm } from "./contact-form.js";
import { initAssistant } from "./assistant.js";

document.addEventListener("DOMContentLoaded", () => {
  renderServices();
  renderPortfolio();
  renderAboutHighlights();
  renderProcess();
  renderFaq();
  bindSiteContactLinks();
  initNavigation();
  initContactForm();
  initAssistant();
});
