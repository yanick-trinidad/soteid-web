# Arquitectura del Sitio Web — SOTEID

Documento rector de arquitectura de información, sistema de diseño y componentes modulares para el sitio web corporativo y comercial de **SOTEID (Soluciones Tecnológicas Inteligentes y Digitales)**, alineado estrictamente con [AGENTS.md](../AGENTS.md).

---

## 1. Mapa del Sitio y Secciones de la Página Principal

Para maximizar la conversión y reducir la fricción en dispositivos móviles, la arquitectura inicial sigue un modelo **Single-Page comercial modular** con navegación por anclas semánticas y preparada para escalar a páginas dedicadas por servicio en fases futuras sin reescribir componentes.

### Mapa del sitio

```mermaid
flowchart TD
    Root["SOTEID — Página Principal (index.html)"]
    Nav["Navbar Persistente + CTA WhatsApp"]
    Hero["1. Hero (#inicio)"]
    Valor["2. Propuesta de Valor (#propuesta-valor)"]
    Servicios["3. Servicios (#servicios)"]
    Proceso["4. Proceso de Trabajo (#proceso)"]
    Casos["5. Portafolio / Casos de Uso (#casos)"]
    FAQ["6. Preguntas Frecuentes (#faq)"]
    Contacto["7. Contacto / CTA Final (#contacto)"]
    Footer["Footer Corporativo"]
    WA["WhatsApp / Cotización Directa (wa.me)"]

    Root --> Nav
    Nav --> Hero
    Hero --> Valor
    Valor --> Servicios
    Servicios --> Proceso
    Proceso --> Casos
    Casos --> FAQ
    FAQ --> Contacto
    Contacto --> Footer

    Nav -.-> WA
    Hero -.-> WA
    Servicios -.-> WA
    Contacto -.-> WA
```

### Arquitectura de secciones (`<main>`)

| Orden | Sección y Ancla | Rol en el Embudo | Contenido Clave | CTA / Acción Principal |
| :--- | :--- | :--- | :--- | :--- |
| **0** | **Navbar** (`<header><nav>`) | Orientación y acceso constante | Logotipo de SOTEID, enlaces a `#servicios`, `#proceso`, `#casos`, `#faq`, `#contacto` y menú móvil accesible. | Botón directo **Cotizar por WhatsApp**. |
| **1** | **Hero** (`#inicio`) | Captar atención y definir oferta en < 5 s | Único `<h1>` de la página, propuesta de valor orientada a negocio, subtítulo claro y bloque visual corporativo alineado con `assets/logo.jpeg`. | CTA primario: **Solicitar cotización por WhatsApp**.<br>CTA secundario: **Explorar servicios** (`#servicios`). |
| **2** | **Propuesta de Valor** (`#propuesta-valor`) | Construir autoridad y confianza | 3–4 diferenciales concretos (enfoque a resultados, diseño a medida, velocidad/rendimiento y acompañamiento técnico). | Transición natural hacia soluciones. |
| **3** | **Servicios** (`#servicios`) | Clarificar qué vendemos y para qué sirve | Cuatro tarjetas modulares cargadas desde `src/data/`:<br>1. **Desarrollo web**<br>2. **Catálogos digitales**<br>3. **Redes sociales**<br>4. **Automatización inteligente** | Cada tarjeta incluye CTA contextual de WhatsApp con mensaje prellenado del servicio específico. |
| **4** | **Proceso de Trabajo** (`#proceso`) | Reducir incertidumbre del cliente | Flujo transparente en 4 pasos: *1. Diagnóstico*, *2. Propuesta y diseño*, *3. Desarrollo e integración*, *4. Lanzamiento y soporte*. | Micro-CTA: **Agendar diagnóstico inicial**. |
| **5** | **Portafolio / Casos de Uso** (`#casos`) | Prueba tangible de capacidad | Casos representativos por línea de servicio mostrando **Reto → Solución SOTEID → Impacto comercial** (imágenes optimizadas con `alt` y `loading="lazy"`). | CTA contextual: **Quiero una solución similar**. |
| **6** | **Preguntas Frecuentes** (`#faq`) | Eliminar objeciones de compra | Acordeón ligero sobre tiempos de entrega, inversión, mantenimiento, propiedad del sitio y alcance de automatizaciones. | Enlace de cierre a resolver dudas directo por WhatsApp. |
| **7** | **Contacto / CTA Final** (`#contacto`) | Cierre de conversión | Banner de alto contraste con acceso inmediato a WhatsApp + selector/mini-formulario opcional sin backend que construye el mensaje de cotización y abre WhatsApp. | Botón destacado **Iniciar cotización por WhatsApp**. |
| **8** | **Footer** (`<footer>`) | Respaldo institucional | Identidad SOTEID, enlaces rápidos, listado de los 4 servicios, canales de contacto directo y derechos de autor. | Enlaces directos de contacto y navegación. |

### Reglas semánticas y de accesibilidad estructural
- **Un único `<h1>`** reservado exclusivamente para el titular principal del Hero.
- **Jerarquía estricta**: `h1` (Hero) → `h2` (títulos de sección) → `h3` (tarjetas, pasos, preguntas y subtítulos de footer).
- **Enlace de salto (`Skip to content`)**: primer elemento enfocable con teclado para ir directo a `<main id="contenido-principal">`.
- **Datos centralizados (`src/data/`)**: teléfono de WhatsApp, mensajes prellenados por servicio, catálogo de servicios, pasos del proceso, casos y FAQ viven en módulos de datos, evitando duplicación en el HTML.

---

## 2. Sistema de Diseño (Tokens Base)

Todo el sistema se implementará mediante **CSS Custom Properties** en `src/styles/tokens.css`, siguiendo un enfoque **mobile-first** y garantizando contrastes compatibles con **WCAG 2.1 AA** (≥ 4.5:1 en texto normal y ≥ 3:1 en texto grande y controles).

### 2.1 Variables de Color

Armonizadas con la identidad visual obligatoria (azul marino profundo, negro/grafito, plata metálica, dorado sutil y blanco) y el logotipo oficial `assets/logo.jpeg`:

```css
:root {
  /* === Fondos y Superficies === */
  --color-bg-deep: #050911;          /* Negro azulado / base estructural */
  --color-bg-navy: #081529;          /* Azul marino profundo (identidad principal) */
  --color-surface-1: #0D1E36;        /* Tarjetas y contenedores elevados */
  --color-surface-2: #132847;        /* Superficie en hover o destaque sutil */
  --color-surface-light: #F5F7FA;    /* Bloques claros opcionales de alto contraste */

  /* === Tipografía === */
  --color-text-primary: #FFFFFF;     /* Contraste > 17:1 sobre --color-bg-navy */
  --color-text-secondary: #C8D2E0;   /* Plata clara legible (> 11:1 sobre navy) */
  --color-text-muted: #93A3B8;       /* Plata técnica para metadatos (> 6.5:1 sobre navy) */
  --color-text-on-light: #081529;    /* Azul marino oscuro sobre superficies claras */
  --color-text-on-accent: #050911;   /* Texto oscuro de alto contraste sobre dorado */

  /* === Plata Metálica y Bordes === */
  --color-silver-metallic: #B8C4D4;  /* Detalles metálicos e íconos */
  --color-border-subtle: rgba(184, 196, 212, 0.16);
  --color-border-strong: rgba(184, 196, 212, 0.32);

  /* === Dorado Sutil (uso moderado: acentos y conversión) === */
  --color-gold-accent: #D4AF5A;      /* Acento principal dorado (> 8.5:1 sobre navy) */
  --color-gold-hover: #E3C275;       /* Estado hover/activo de acento dorado */
  --color-gold-soft: rgba(212, 175, 90, 0.14); /* Fondo sutil para badges/eyebrows */
  --color-gold-border: rgba(212, 175, 90, 0.40);

  /* === Estados e Interacción === */
  --color-focus-ring: #E3C275;       /* Anillo :focus-visible de alto contraste */
  --color-whatsapp-accent: #25D366;  /* Uso puntual solo en indicador/ícono si aplica */
}
```

**Reglas de uso cromático:**
- El **azul marino profundo** y el **negro grafito** dominan el 80 % de las superficies para transmitir solidez corporativa.
- La **plata metálica** estructura separadores, bordes finos (`1px`) y texto secundario.
- El **dorado sutil** se reserva como máximo para ~5–10 % de la pantalla: etiquetas *eyebrow*, indicadores de paso, microbordes destacados y el CTA principal o estados de foco.
- El **blanco puro** asegura lectura sin fatiga en encabezados y textos clave.

### 2.2 Jerarquía Tipográfica

Prioridad a rendimiento y legibilidad corporativa usando una familia geométrica/neo-grotesca moderna con fallback nativo de sistema (sin dependencias pesadas):

```css
:root {
  /* === Familias Tipográficas === */
  --font-display: "Plus Jakarta Sans", "Segoe UI", system-ui, -apple-system, sans-serif;
  --font-body: "Inter", "Segoe UI", system-ui, -apple-system, sans-serif;

  /* === Escala Tipográfica Fluida (Mobile-First) === */
  --text-h1: clamp(2rem, 1.5rem + 2.4vw, 3.375rem);      /* 32px -> 54px */
  --text-h2: clamp(1.5rem, 1.2rem + 1.4vw, 2.375rem);    /* 24px -> 38px */
  --text-h3: clamp(1.125rem, 1rem + 0.5vw, 1.375rem);    /* 18px -> 22px */
  --text-body-lg: clamp(1.0625rem, 1rem + 0.25vw, 1.2rem); /* 17px -> 19px */
  --text-body: 1rem;                                     /* 16px base legible */
  --text-sm: 0.875rem;                                   /* 14px metadatos/links */
  --text-eyebrow: 0.75rem;                               /* 12px etiquetas uppercase */

  /* === Pesos y Ritmo === */
  --weight-regular: 400;
  --weight-medium: 500;
  --weight-semibold: 600;
  --weight-bold: 700;

  --leading-tight: 1.15;   /* Títulos h1/h2 */
  --leading-snug: 1.3;     /* Subtítulos h3 */
  --leading-normal: 1.6;   /* Cuerpo de lectura */

  --tracking-tight: -0.02em;
  --tracking-eyebrow: 0.12em;
}
```

### 2.3 Espaciados Base, Layout y Breakpoints (Mobile-First)

Escala modular basada en múltiplos de `4px` / `8px` para mantener consistencia rítmica en todos los componentes:

```css
:root {
  /* === Espaciados Base === */
  --space-1: 0.25rem;   /* 4px */
  --space-2: 0.5rem;    /* 8px */
  --space-3: 0.75rem;   /* 12px */
  --space-4: 1rem;      /* 16px */
  --space-5: 1.5rem;    /* 24px */
  --space-6: 2rem;      /* 32px */
  --space-8: 3rem;      /* 48px */
  --space-10: 4rem;     /* 64px */
  --space-12: 5.5rem;   /* 88px */
  --space-16: 7rem;     /* 112px */

  /* === Contenedor y Secciones === */
  --container-max: 75rem;       /* 1200px */
  --container-gutter: var(--space-4); /* 16px móvil -> 24px/32px en pantallas mayores */
  --section-py: var(--space-10);      /* 64px móvil -> 88px/112px escritorio */

  /* === Radios, Sombras y Transiciones === */
  --radius-sm: 0.375rem;   /* 6px: badges e inputs */
  --radius-md: 0.75rem;    /* 12px: botones y tarjetas */
  --radius-lg: 1.125rem;   /* 18px: banners CTA y paneles destacados */
  --radius-pill: 9999px;

  --shadow-card: 0 12px 32px rgba(0, 0, 0, 0.32);
  --shadow-elevated: 0 20px 48px rgba(0, 0, 0, 0.45);
  --transition-base: 200ms ease;

  /* === Accesibilidad Táctil === */
  --touch-target-min: 2.75rem; /* 44px mínimo en botones y enlaces */
}
```

**Breakpoints Mobile-First:**
- **Base (`≥ 360px`)**: columna única, navegación colapsable, tarjetas apiladas, botones de ancho completo o de fácil alcance táctil.
- **Small (`@media (min-width: 640px)`)**: grids de 2 columnas en propuestas de valor y acciones en fila.
- **Medium / Tablet (`@media (min-width: 768px)`)**: grid de 2 columnas para servicios y casos de uso; aumento de `--container-gutter` a `1.5rem`.
- **Large / Desktop (`@media (min-width: 1024px)`)**: navegación horizontal completa, Hero a 2 columnas, proceso en 4 columnas, `--section-py` amplio (`5.5rem`–`7rem`).
- **XL (`@media (min-width: 1280px)`)**: ancho máximo estabilizado en `1200px` para preservar la longitud óptima de lectura (60–75 caracteres por línea).

---

## 3. Lista de Componentes Reutilizables

Todos los componentes se diseñarán de forma desacoplada en `src/components/` y ensamblados por sección en `src/sections/`, alimentándose desde `src/data/` y sin frameworks externos.

| Componente | Ubicación Sugerida | Propósito y Anatomía | Accesibilidad y Estados Clave |
| :--- | :--- | :--- | :--- |
| **`Navbar`** | `src/components/navbar/` | Cabecera fija sutil con logotipo SOTEID, menú de anclas, botón hamburguesa móvil y CTA directo a WhatsApp. | `<header>` + `<nav aria-label="Principal">`, control de menú con `aria-expanded`, `aria-controls` y cierre con `Escape`. |
| **`Button / WhatsAppCTA`** | `src/components/button/` | Botón/enlace reutilizable en variantes `primary` (dorado sutil de alto contraste), `secondary` (borde plata metálica) y `ghost`. Genera URLs limpias `https://wa.me/...` con mensaje codificado desde `src/data/`. | Altura mínima `44px`, `:focus-visible` nítido, `rel="noopener noreferrer"` cuando abre en pestaña nueva y `aria-label` contextual. |
| **`SectionHeader`** | `src/components/section-header/` | Encabezado estandarizado para cada bloque: etiqueta *eyebrow* en dorado sutil, título `<h2>` y bajada comercial breve. | Garantiza consistencia visual y jerarquía secuencial de encabezados en todo el sitio. |
| **`Hero`** | `src/sections/hero/` | Primer pliegue comercial: `<h1>`, propuesta de valor clara, par de CTAs (WhatsApp + Explorar servicios) y contenedor de marca/visual tecnológico. | Imagen/marca optimizada con dimensiones explícitas (sin *layout shift*) y contraste verificado sobre fondo azul marino. |
| **`ValueCard`** | `src/components/value-card/` | Tarjeta sobria de propuesta de valor con ícono SVG lineal, título `<h3>` y descripción breve orientada a beneficio. | Íconos decorativos con `aria-hidden="true"`, borde fino plata metálica. |
| **`ServiceCard`** | `src/components/service-card/` | Pieza central comercial para cada uno de los 4 servicios (*Desarrollo web*, *Catálogos digitales*, *Redes sociales*, *Automatización inteligente*): ícono, título `<h3>`, resumen, lista corta de entregables y botón CTA de WhatsApp contextual. | Enlace/botón con etiqueta específica (ej. `"Cotizar Desarrollo web por WhatsApp"`) para lectores de pantalla. |
| **`ProcessStep`** | `src/components/process-step/` | Tarjeta/ítem numerado (`01` a `04`) con detalle dorado sutil que explica cómo trabaja SOTEID desde el diagnóstico hasta el lanzamiento. | Lista ordenada semántica (`<ol>` / `<li>`) para reflejar secuencia real. |
| **`CaseStudyCard`** | `src/components/case-card/` | Tarjeta de portafolio o caso de uso con vista previa visual, categoría del servicio, reto del cliente, solución aplicada y resultado clave. | Imágenes con `alt` descriptivo, `width`/`height` explícitos y `loading="lazy"`. |
| **`FaqAccordion`** | `src/components/faq-accordion/` | Lista desplegable de preguntas frecuentes construida con `<details>`/`<summary>` nativos (o botones accesibles con `aria-expanded`) y animación suave opcional respetando `prefers-reduced-motion`. | 100 % operable con `Tab`, `Enter` y `Space` sin depender de librerías externas. |
| **`CTABanner`** | `src/components/cta-banner/` | Bloque de cierre de alto contraste (azul marino profundo + borde dorado sutil) con mensaje persuasivo y acceso directo a cotización. | Contraste ≥ 4.5:1 en todo texto y botón principal prominente. |
| **`QuoteAssistant`** | `src/components/quote-assistant/` | Formulario ligero opcional en `#contacto` (nombre, tipo de servicio, breve necesidad) que **no requiere backend**: valida en cliente y construye el enlace directo a WhatsApp con la solicitud estructurada. | `<label>` asociados a cada campo, mensajes de validación accesibles (`aria-live="polite"`) y operación completa por teclado. |
| **`Footer`** | `src/components/footer/` | Pie institucional modular con identidad SOTEID, enlaces de navegación, acceso a servicios y canal directo de WhatsApp/correo. | `<footer>` semántico, contraste legible en enlaces secundarios y objetivos táctiles cómodos en móvil. |

---

## 4. Integración con `src/data/` y `src/scripts/`

Para mantener cero duplicación y código limpio (sin dependencias innecesarias):

- **`src/data/site-config.js`**: nombre de marca, número oficial de WhatsApp, mensaje base, horario de atención y metadatos SEO.
- **`src/data/services.js`**: definición estructurada de los 4 servicios principales con título, beneficio, entregables y texto prellenado de WhatsApp.
- **`src/data/content.js`**: propuestas de valor, pasos del proceso, casos de uso y preguntas frecuentes.
- **`src/scripts/whatsapp.js`**: utilidad pura que construye enlaces `https://wa.me/<numero>?text=<mensaje>` de forma consistente.
- **`src/scripts/navigation.js`**: control accesible del menú móvil (estado `aria-expanded`, cierre con `Escape` y al seleccionar un enlace).
- **`src/scripts/quote-form.js`**: validación ligera del asistente de cotización y redirección controlada a WhatsApp.
