# AGENTS.md — Reglas del Proyecto Web SOTEID

Este archivo define las reglas obligatorias de arquitectura, diseño UI, enfoque comercial, calidad técnica y flujo de trabajo para el desarrollo del sitio web de **SOTEID (Soluciones Tecnológicas Inteligentes y Digitales)**. Todo agente o desarrollador que trabaje en este repositorio debe cumplir estas directrices sin excepción.

---

## 1. Arquitectura y Estructura del Proyecto

La base del proyecto se mantiene limpia, modular y organizada en cuatro directorios raíz:

```text
soteid-web/
├── AGENTS.md                 # Reglas obligatorias del proyecto
├── src/
│   ├── styles/               # Tokens de diseño (CSS custom properties), base/reset y utilidades
│   ├── components/           # Componentes UI reutilizables (header, botones CTA, tarjetas, footer)
│   ├── sections/             # Secciones comerciales (hero, servicios, propuesta de valor, contacto)
│   ├── scripts/              # Módulos JavaScript ligeros y sin dependencias externas
│   └── data/                 # Datos centralizados (servicios, textos, enlaces y configuración de WhatsApp)
├── assets/
│   ├── logo.jpeg             # Logotipo base actual de SOTEID (conservar como referencia hasta optimizar)
│   ├── brand/                # Versiones optimizadas del logotipo (WebP/SVG), isotipos y favicons
│   ├── images/               # Imágenes optimizadas para secciones y portafolio
│   └── icons/                # Iconografía SVG limpia y accesible
├── docs/
│   ├── architecture/         # Decisiones de arquitectura, mapa del sitio y guía técnica
│   └── design/               # Sistema de diseño, paleta, tipografía y lineamientos de copy
└── tests/
    ├── accessibility/        # Validaciones de contraste, navegación por teclado y etiquetas alt
    └── responsive/           # Validaciones mobile-first y verificación de breakpoints
```

### Reglas de organización
- Mantener separación clara entre estructura, estilos, lógica y datos.
- Centralizar información repetible (como catálogo de servicios, número de WhatsApp y mensajes de cotización) en `src/data/` para evitar valores duplicados.
- No mezclar archivos fuente con documentación, recursos gráficos ni pruebas.

---

## 2. Identidad Visual (UI Corporativa)

La interfaz debe proyectar una **estética corporativa moderna, tecnológica y de alto contraste**, alineada con el logotipo oficial (`assets/logo.jpeg`).

### Paleta obligatoria
- **Azul marino profundo**: color estructural principal de marca y fondos corporativos.
- **Negro / Grafito oscuro**: profundidad visual, superficies de contraste y soporte editorial.
- **Plata metálica**: bordes finos, separadores, textos secundarios y detalles técnicos.
- **Dorado sutil**: acentos de precisión, etiquetas destacadas y microdetalles de valor (usar con moderación; nunca saturar la pantalla).
- **Blanco puro / Blanco suave**: tipografía principal sobre fondos oscuros y bloques claros de lectura de alto contraste.

### Principios de diseño UI
- Definir todos los colores, tipografías, radios, sombras y espaciados mediante **tokens CSS** en `src/styles/`.
- Priorizar claridad visual, jerarquía tipográfica marcada y amplios espacios de respiración.
- Evitar adornos innecesarios, animaciones invasivas o gradientes que reduzcan la legibilidad del texto.
- Respetar la identidad del logotipo de SOTEID sin deformarlo ni colocarlo sobre fondos de bajo contraste.

---

## 3. Enfoque Comercial y Conversión

El sitio web es una herramienta comercial diseñada para comunicar autoridad tecnológica y convertir visitas en conversaciones de venta.

### Servicios principales (claridad obligatoria)
La oferta debe presentarse de forma directa, comprensible para clientes no técnicos y orientada a resultados en cuatro líneas clave:
1. **Desarrollo web**: sitios corporativos, landing pages y soluciones web rápidas, seguras y orientadas a conversión.
2. **Catálogos digitales**: catálogos interactivos, fáciles de compartir y pensados para acelerar pedidos y consultas.
3. **Redes sociales**: gestión visual, estrategia de contenido y coherencia de marca en canales digitales.
4. **Automatización inteligente**: optimización de flujos, atención automatizada y procesos digitales que ahorran tiempo operativo.

### Llamados a la acción (CTAs)
- Toda sección estratégica debe guiar hacia una acción clara y sin fricción: **contacto directo por WhatsApp** o **solicitud de cotización**.
- Los botones de WhatsApp deben utilizar enlaces limpios con mensajes prellenados y contextuales (ej. indicando el servicio de interés) configurados desde `src/data/`.
- Redactar textos comerciales concisos, enfocados en beneficios concretos para el negocio del cliente.

---

## 4. Calidad Técnica y Accesibilidad

### Principios de ingeniería
- **Diseño Mobile-First obligatorio**: construir primero la experiencia móvil (desde `360px`) y escalar progresivamente hacia tablet y escritorio usando media queries limpias.
- **Código modular y reutilizable**: crear componentes desacoplados con nombres claros y estilos encapsulados/predecibles; evitar código duplicado o estilos en línea innecesarios.
- **Cero dependencias innecesarias**: priorizar HTML5 semántico, CSS3 moderno y JavaScript nativo (ES Modules). No agregar frameworks, librerías de UI ni paquetes externos salvo aprobación explícita y justificación técnica real.
- **Rendimiento**: optimizar recursos gráficos (formatos modernos como WebP/SVG), declarar dimensiones explícitas en imágenes y aplicar carga diferida (`loading="lazy"`) fuera del primer pliegue.

### Estándares obligatorios de accesibilidad (base WCAG 2.1 AA)
- **Contraste**: garantizar contraste suficiente entre texto y fondo (mínimo `4.5:1` en texto normal y `3:1` en texto grande o controles interactivos).
- **Imágenes y medios**: toda imagen informativa debe tener un atributo `alt` descriptivo; las imágenes puramente decorativas deben usar `alt=""` y `aria-hidden="true"` cuando aplique.
- **Navegación con teclado**: todo enlace, botón, menú, modal o formulario debe ser 100 % operable mediante teclado (`Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape`), conservando siempre un indicador de foco visible (`:focus-visible`).
- **Semántica HTML**: respetar un único `<h1>` por página, jerarquía secuencial de encabezados (`h1` → `h2` → `h3`), regiones semánticas (`header`, `nav`, `main`, `section`, `footer`) y etiquetas accesibles (`aria-label`) en controles basados en íconos.

---

## 5. Flujo de Trabajo Obligatorio

1. **Plan previo y confirmación**: antes de crear o modificar múltiples archivos, presentar siempre un **plan breve y claro** indicando:
   - Objetivo del cambio.
   - Archivos que se crearán o modificarán.
   - Impacto visual o técnico esperado.
   Esperar la **confirmación explícita del usuario** antes de ejecutar los cambios.
2. **Alcance controlado**: no construir páginas, funcionalidades ni refactorizaciones fuera de lo solicitado en la fase actual.
3. **Verificación continua**: comprobar diseño responsivo, contraste, etiquetas `alt` y navegación por teclado en cada entrega antes de dar una tarea por terminada.
4. **Documentación viva**: registrar decisiones relevantes de arquitectura o diseño en `docs/` cuando el proyecto evolucione.
