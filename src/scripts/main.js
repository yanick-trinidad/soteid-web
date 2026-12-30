import { bindSiteContactLinks } from "./whatsapp.js";
import { initNavigation } from "./navigation.js";
import { renderServices, renderProcess, renderFaq } from "./render-sections.js";
import { initContactForm } from "./contact-form.js";

document.addEventListener("DOMContentLoaded", () => {
  renderServices();
  renderProcess();
  renderFaq();
  bindSiteContactLinks();
  initNavigation();
  initContactForm();
});
