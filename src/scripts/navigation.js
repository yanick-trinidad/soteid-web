/**
 * Control accesible de la Navbar fija y el menú móvil desplegable.
 */
export function initNavigation() {
  const header = document.getElementById("site-header");
  const toggleBtn = document.getElementById("navbar-toggle");
  const menu = document.getElementById("navbar-menu");

  if (!toggleBtn || !menu) return;

  const setMenuOpen = (isOpen) => {
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
    toggleBtn.setAttribute(
      "aria-label",
      isOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"
    );
    menu.classList.toggle("is-open", isOpen);
  };

  toggleBtn.addEventListener("click", () => {
    const isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isExpanded);
  });

  // Cerrar el menú móvil al seleccionar un enlace interno o CTA
  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth < 1024) {
        setMenuOpen(false);
      }
    });
  });

  // Cerrar con tecla Escape y devolver el foco al botón
  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      toggleBtn.getAttribute("aria-expanded") === "true"
    ) {
      setMenuOpen(false);
      toggleBtn.focus();
    }
  });

  // Cerrar al hacer clic fuera del encabezado en móvil
  document.addEventListener("click", (event) => {
    if (
      header &&
      toggleBtn.getAttribute("aria-expanded") === "true" &&
      !header.contains(event.target)
    ) {
      setMenuOpen(false);
    }
  });

  // Restablecer estado si se amplía a escritorio
  window.addEventListener("resize", () => {
    if (window.innerWidth >= 1024) {
      setMenuOpen(false);
    }
  });

  // Sombra sutil al hacer scroll
  const updateHeaderOnScroll = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 16);
  };

  updateHeaderOnScroll();
  window.addEventListener("scroll", updateHeaderOnScroll, { passive: true });
}
