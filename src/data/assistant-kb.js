/**
 * Base de conocimiento verificada del Asistente SOTEID (100 % local, sin API keys ni riesgo de prompt injection).
 */
export const ASSISTANT_QUICK_PROMPTS = [
  "¿Cuáles son los precios desde?",
  "¿Cómo funciona el pago y anticipo?",
  "¿Qué proyectos reales han hecho?",
  "¿Qué servicio me conviene?",
  "¿Cuánto tardan y qué garantía dan?",
];

export const ASSISTANT_WELCOME =
  "Hola, soy el Asistente de SOTEID. Respondo de forma segura y al instante sobre precios de referencia, servicios, tiempos, formas de pago y portafolio. ¿En qué te ayudo hoy?";

export const ASSISTANT_INTENTS = [
  {
    id: "precios",
    keywords: [
      "precio",
      "precios",
      "costo",
      "costos",
      "cuanto cuesta",
      "cuanto sale",
      "inversion",
      "presupuesto",
      "tarifa",
      "desde",
      "cotizacion",
      "cotizar",
      "paquete",
    ],
    reply:
      "Nuestros precios de referencia en MXN son:\n• Desarrollo web: desde $4,500 MXN (pago único).\n• Catálogos digitales: desde $3,200 MXN (pago único).\n• Redes sociales: desde $2,800 MXN / mes.\n• Automatización inteligente (web / IoT): desde $3,500 MXN.\n\nLa inversión final se define sin compromiso tras un diagnóstico gratuito según tu alcance.",
    whatsappSuggestion:
      "Hola SOTEID, consulté los precios de referencia con el asistente y quiero cotizar mi proyecto.",
  },
  {
    id: "pagos",
    keywords: [
      "pago",
      "pagos",
      "anticipo",
      "transferencia",
      "spei",
      "meses",
      "deposito",
      "factura",
      "abono",
      "forma de pago",
    ],
    reply:
      "Manejamos 50 % de anticipo al aprobar la propuesta para iniciar el proyecto y 50 % contra entrega aprobada antes de publicar. Aceptamos transferencia SPEI y depósito; en proyectos amplios podemos dividirlo por hitos.",
    whatsappSuggestion:
      "Hola SOTEID, quiero confirmar alcance y esquema de pagos (50% / 50%) para iniciar un proyecto.",
  },
  {
    id: "portafolio",
    keywords: [
      "portafolio",
      "proyecto",
      "proyectos",
      "ejemplos",
      "clientes",
      "trabajos",
      "wlc",
      "episo",
      "nasa",
      "memories",
      "experiencia",
    ],
    reply:
      "Puedes revisar 3 proyectos reales en producción aquí mismo en la sección Portafolio:\n• WLC Estudio (app de reservaciones y panel admin).\n• Episo-Dios en el tiempo (web teatral con elenco interactivo y mapa de sedes).\n• Memories in Space (proyecto bilingüe para NASA Space Apps Challenge 2026).\n\nAdemás hemos acompañado negocios reales en Tuxpan, Veracruz como Nevería Los Reyes, Campo Amor, Rosa Pastel y Grupo Mac Automotriz.",
    whatsappSuggestion:
      "Hola SOTEID, vi sus proyectos reales en el portafolio y me gustaría cotizar una solución similar.",
  },
  {
    id: "recomendacion",
    keywords: [
      "conviene",
      "recomiendas",
      "recomienda",
      "necesito",
      "negocio",
      "vender",
      "catalogo",
      "tienda",
      "redes",
      "automatizacion",
      "iot",
      "domotica",
      "web",
      "pagina",
      "servicio",
      "servicios",
    ],
    reply:
      "Te ayudo a ubicar el servicio ideal:\n• Si necesitas presencia profesional y captar clientes → Desarrollo web (desde $4,500 MXN).\n• Si vendes productos y quieres pedidos rápidos por WhatsApp → Catálogo digital (desde $3,200 MXN).\n• Si buscas constancia visual y atracción en Instagram/Facebook → Redes sociales (desde $2,800 MXN/mes).\n• Si quieres ahorrar tiempo con flujos automáticos o IoT/domótica → Automatización inteligente (desde $3,500 MXN).",
    whatsappSuggestion:
      "Hola SOTEID, quiero una recomendación rápida en un diagnóstico gratuito para elegir el mejor servicio para mi negocio.",
  },
  {
    id: "tiempos_garantia",
    keywords: [
      "tiempo",
      "tiempos",
      "tarda",
      "tardan",
      "entrega",
      "semanas",
      "dias",
      "garantia",
      "revision",
      "revisiones",
      "mantenimiento",
      "soporte",
      "cambios",
    ],
    reply:
      "• Tiempos: landing page o catálogo digital en 1 a 2 semanas; sitios corporativos, apps o automatizaciones en 2 a 4 semanas.\n• Revisiones: 2 rondas completas incluidas antes de publicar.\n• Garantía: 30 días naturales de garantía técnica post-lanzamiento.\n• Mantenimiento: opcional, sin contratos forzosos.",
    whatsappSuggestion:
      "Hola SOTEID, quiero consultar disponibilidad de fechas y tiempos de entrega para mi proyecto.",
  },
  {
    id: "sitio_existente",
    keywords: [
      "ya tengo",
      "rediseno",
      "redisenar",
      "migrar",
      "dominio",
      "hosting",
      "actual",
      "mejorar",
    ],
    reply:
      "Si ya cuentas con sitio web o dominio, hacemos una auditoría inicial para mejorar velocidad, diseño y conversión o migrarlo sin perder tu dominio ni tus correos corporativos. Siempre conservas el 100 % de la propiedad de tus activos.",
    whatsappSuggestion:
      "Hola SOTEID, ya tengo un sitio web / dominio y me gustaría evaluarlo para mejorarlo o rediseñarlo.",
  },
  {
    id: "contacto_privacidad",
    keywords: [
      "contacto",
      "whatsapp",
      "telefono",
      "numero",
      "correo",
      "email",
      "instagram",
      "privacidad",
      "seguridad",
      "datos",
      "yanick",
      "quien",
    ],
    reply:
      "Te atiende directamente Yanick Trinidad (Fundador de SOTEID):\n• WhatsApp: +52 220 140 1315\n• Correo: soteid.oficial@gmail.com\n• Instagram: @soteid_oficial\n• Horario: lunes a viernes de 9:00 a 19:00 h.\n\nPor seguridad, este asistente y el formulario funcionan localmente sin guardar tus datos en servidores externos.",
    whatsappSuggestion:
      "Hola Yanick, vengo desde el asistente del sitio web de SOTEID y me gustaría platicar sobre mi proyecto.",
  },
];

export const ASSISTANT_FALLBACK =
  "Puedo orientarte sobre precios de referencia, servicios (web, catálogos, redes y automatización), tiempos, pagos (50%/50%), garantías y portafolio real. Si tienes una necesidad muy específica, da clic abajo para enviar tu consulta directo por WhatsApp a Yanick.";
