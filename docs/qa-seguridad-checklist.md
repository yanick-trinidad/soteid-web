# Checklist de QA y Ciberseguridad (AppSec) — SOTEID

**Estado general:** Listo para despliegue en producción (Vercel — sitio estático sin dependencias externas).  
**Alcance auditado:** `index.html`, `src/styles/`, `src/components/`, `src/sections/`, `src/data/`, `src/scripts/`, `assets/`, `vercel.json`, `.vercelignore`, `.gitignore` y `.env.example`.

---

## 1. QA Funcional, Visual y Accesibilidad (WCAG 2.1 AA)

| Área revisada | Resultado | Detalle / Corrección aplicada |
| :--- | :--- | :--- |
| **Enlaces y anclas internas** | Aprobado | `0` anclas rotas (`#contenido-principal`, `#inicio`, `#servicios`, `#proceso`, `#faq`, `#contacto`). |
| **Enlaces externos (`wa.me`)** | Corregido | Se movió la asignación de `target="_blank"` y `rel="noopener noreferrer"` a `src/scripts/whatsapp.js` únicamente cuando el enlace apunta a `https://wa.me/...`, evitando pestañas duplicadas si falla JS. |
| **Orden semántico de encabezados** | Aprobado | `1` único `<h1>` (`#hero-title`), `<h2>` secuencial por sección (`#servicios`, `#proceso`, `#faq`, `#contacto` y `.sr-only` en `<footer>`), y `<h3>` en tarjetas, pasos, preguntas y columnas del footer. |
| **Imágenes y etiquetas `alt`** | Aprobado | `0` imágenes sin `alt`. `assets/logo.jpeg` cuenta con `alt` descriptivo y dimensiones explícitas (`560x560`); íconos decorativos usan `alt=""` y `aria-hidden="true"`. |
| **Controles accesibles por teclado** | Aprobado | `:focus-visible` visible en dorado (`#E3C275`), `skip-link`, botón de menú con `aria-expanded`/`aria-controls`/`Escape`, acordeón FAQ operable con `Tab`/`Enter`/`Space`, botón flotante con `aria-label`. |
| **Contraste WCAG 2.1 AA** | Corregido | Todos los pares superan `4.5:1`: `#FFFFFF`/`#081529` (**18.27:1**), `#C8D2E0`/`#0D1E36` (**10.95:1**), `#050911`/`#D4AF5A` (**9.57:1**), `#93A3B8`/`#0D1E36` (**6.51:1**). Se oscureció `--color-whatsapp-bg` de `#128C45` (`4.32:1`) a `#0F7A3C` (**5.43:1**). |
| **Responsividad (`375px`, tablet, escritorio)** | Corregido | Se cambió `overflow-x: hidden` a `overflow-x: clip` en `body` y se añadió ajuste de línea/envoltorio seguro (`white-space: normal`, `flex-wrap: wrap`, `overflow-wrap: anywhere`) en `.eyebrow`, `.hero__showcase-meta` y `.footer-list a` para evitar desbordamiento horizontal en `360px–375px`. |

---

## 2. Ciberseguridad y Endurecimiento (Hardening)

| Control AppSec | Estado | Detalle / Corrección aplicada |
| :--- | :--- | :--- |
| **Secretos y variables de entorno** | Aprobado | `0` llaves API, tokens o credenciales hardcodeadas en `src/`. Se crearon `.gitignore` (excluye `.env`, `.env.*`, `.env.local`, `.vercel/`, respaldos y logs) y `.env.example` sin valores reales para futuras integraciones. |
| **Prevención de XSS e inyección DOM** | Corregido | Se eliminaron los **4 usos ejecutables de `innerHTML`** en `src/scripts/render-sections.js` y `src/scripts/contact-form.js`, sustituyéndolos por construcción segura de nodos (`document.createElement`, `textContent`, `document.createElementNS` y `replaceChildren`). Se validó además estrictamente el protocolo y host `https://wa.me` mediante `isSafeWhatsAppUrl()`. `0` usos de `eval`, `new Function` o `document.write`. |
| **Cabeceras HTTP defensivas (`vercel.json`)** | Implementado | Configuradas en `vercel.json`: `Content-Security-Policy` estricta (sin `unsafe-inline` ni `unsafe-eval`), `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin` y `Permissions-Policy`. |
| **Exposición de archivos internos** | Corregido | Se creó `.vercelignore` para impedir que `AGENTS.md`, `docs/`, `tests/`, `.git/` y `.env*` sean publicados y accesibles en producción en Vercel. |
| **Dependencias de terceros** | Aprobado | **0 dependencias externas** (sin `package.json` ni `node_modules`). Superficie de vulnerabilidades de cadena de suministro = `0`. |
| **Logs y mensajes de error** | Aprobado | `0` llamadas a `console.log`/`warn`/`error`. Mensajes de formulario amigables sin rutas internas ni trazas técnicas. |

---

## 3. Protección contra Abuso en Formularios

Implementado en `index.html`, `src/sections/contact.css` y `src/scripts/contact-form.js`:

- **Validación estricta de formato y longitud:**
  - Nombre: `2–80` caracteres (`NAME_PATTERN`), obligatorio.
  - Empresa/negocio: opcional, máximo `100` caracteres (`>= 2` si se completa).
  - Servicio: validado contra **lista blanca** exacta derivada de `src/data/services.js`.
  - Detalles del proyecto: `10–600` caracteres, sanitizando caracteres de control no imprimibles y normalizando espacios.
- **Defensas anti-spam / anti-bot:**
  - **Campo honeypot oculto** (`#client-website`, clase `.hp-field`, `tabindex="-1"`, `autocomplete="off"`, `aria-hidden="true"`): si un bot lo rellena, el envío se descarta silenciosamente.
  - **Tiempo mínimo de llenado** (`2 s` tras la carga de la página) para frenar envíos automatizados instantáneos.
  - **Cooldown en cliente (`15 s`)** mediante `sessionStorage` para evitar ráfagas repetitivas.
  - **Preparación futura para backend:** si más adelante se agrega una Serverless Function (`/api/contact`) en Vercel, conectar Cloudflare Turnstile (`PUBLIC_TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY` ya documentadas en `.env.example`) y rate limiting en servidor (ej. Vercel KV / Upstash).

---

## 4. Verificación de Build y Pasos Manuales en Producción

### Resultado de verificación estática / build
Al tratarse de un sitio estático nativo (HTML5 + CSS3 + ES Modules sin bundler ni `package.json`), Vercel despliega los archivos directamente sin paso de compilación (`Build Command`: vacío, `Output Directory`: `.`). En la verificación automatizada posterior al endurecimiento se confirmó:
- `vercel.json` válido (JSON sintácticamente correcto con 2 bloques de cabeceras).
- `0` usos ejecutables de `innerHTML`, `eval`, `document.write` o `console.log`.
- `0` anclas rotas, `1` único `<h1>`, `0` imágenes sin `alt`, honeypot presente y contraste verificado (`>= 5.43:1`).

### Checklist manual obligatorio en GitHub y Vercel

1. **Seguridad de cuentas (obligatorio):**
   - [ ] Activar **Autenticación en Dos Pasos (2FA)** en tu cuenta de **GitHub** (Settings → Password and authentication).
   - [ ] Activar **2FA** o inicio de sesión protegido mediante GitHub en **Vercel**.
2. **Repositorio en GitHub:**
   - [ ] Verificar que el repositorio no contenga archivos `.env.local` ni credenciales antes del primer `push`.
   - [ ] Proteger la rama `main` (Settings → Branches) para evitar sobrescrituras accidentales (`force push`).
3. **Despliegue gratuito en Vercel (sin pagar dominio):**
   - [ ] Importar el repositorio de GitHub en Vercel como proyecto **Other / Static** (sin Build Command y Output Directory en la raíz).
   - [ ] Vercel asignará automáticamente un subdominio gratuito con **HTTPS/TLS gestionado** (por ejemplo, `https://soteid-web.vercel.app`).
   - [ ] Si en el futuro agregas backend o llaves privadas, configurarlas en **Vercel → Project Settings → Environment Variables** (nunca en el código cliente).
4. **Verificación post-despliegue:**
   - [ ] Una vez que tengas tu URL final `https://<tu-proyecto>.vercel.app`, actualizar `og:image` y `twitter:image` en `index.html` a la URL absoluta HTTPS para vista previa perfecta al compartir en WhatsApp, Facebook y LinkedIn.
   - [ ] Probar las cabeceras HTTP de tu URL en `https://securityheaders.com` y confirmar calificación **A / A+**.
   - [ ] Verificar que `https://<tu-proyecto>.vercel.app/AGENTS.md` y `/docs/arquitectura.md` devuelvan `404` (protegidos por `.vercelignore`).
