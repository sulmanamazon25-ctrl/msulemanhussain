import type { Ecosystem, EcosystemLocale } from "./site";
import type { Locale } from "@/i18n/config";

export const ecosystems: Ecosystem[] = [
  {
    slug: "product-software",
    accent: "#3d8bff",
    en: {
      name: "Product & Software",
      blurb: "Ship durable SaaS, desktop, and web systems with an architecture one founder can run.",
      seoTitle: "Product & Software — SaaS, Desktop Apps, and APIs",
      seoDescription:
        "How Suleman Hussain designs and ships SaaS, desktop apps, and the APIs behind them — DownitX, PinQuill, Wasup, and Bokily.",
      lead: "I build the product itself: the data model, the API, and the screen a person actually uses. The stack stays small enough that I can ship a change without a platform team.",
      points: [
        "Desktop apps that do the heavy work on the user's machine — downloads, pins, WhatsApp drafts — with a web layer only for licensing and marketing.",
        "Web products when the job is shared state: accounts, listings, and the swap flow in Bokily.",
        "APIs and databases sized for the feature, not for a diagram. Postgres when the shop or the product needs a record; local files when the work should stay on device.",
        "One codebase path from problem to release: schema, screen, license or account, then a public page that tells the truth about what is live.",
      ],
      skills: [
        "SaaS development",
        "Full-stack development",
        "Desktop apps",
        "Web applications",
        "Software architecture",
        "APIs",
        "Database systems",
      ],
      shipped: [
        { slug: "downitx", note: "Windows creator app for downloads and long-to-short clips." },
        { slug: "pinquill", note: "Local-first Pinterest studio with your own API keys." },
        { slug: "wasup", note: "Desktop WhatsApp copilot — drafts stay on the PC until you approve." },
        { slug: "bokily", note: "Location-first book exchange for Spain." },
      ],
      related: [{ href: "/products", label: "Product world" }],
    },
    es: {
      name: "Producto y software",
      blurb: "SaaS, apps de escritorio y web con una arquitectura que un founder puede operar.",
      seoTitle: "Producto y software — SaaS, apps de escritorio y APIs",
      seoDescription:
        "Cómo Suleman Hussain diseña y publica SaaS, apps de escritorio y las APIs detrás: DownitX, PinQuill, Wasup y Bokily.",
      lead: "Construyo el producto en sí: el modelo de datos, la API y la pantalla que una persona usa de verdad. El stack se queda pequeño para poder publicar un cambio sin un equipo de plataforma.",
      points: [
        "Apps de escritorio que hacen el trabajo pesado en el ordenador de quien las usa — descargas, pins, borradores de WhatsApp — y una capa web solo para licencias y la web de producto.",
        "Productos web cuando el trabajo es estado compartido: cuentas, anuncios y el intercambio en Bokily.",
        "APIs y bases de datos al tamaño de la función, no de un diagrama. Postgres cuando la tienda o el producto necesita un registro; archivos locales cuando el trabajo debe quedarse en el dispositivo.",
        "Un solo camino del problema a la release: esquema, pantalla, licencia o cuenta, y una página pública que dice qué está realmente en vivo.",
      ],
      skills: [
        "Desarrollo SaaS",
        "Desarrollo full-stack",
        "Apps de escritorio",
        "Aplicaciones web",
        "Arquitectura de software",
        "APIs",
        "Bases de datos",
      ],
      shipped: [
        { slug: "downitx", note: "App de Windows para descargas y clips de largo a corto." },
        { slug: "pinquill", note: "Estudio de Pinterest local, con tus propias claves de API." },
        { slug: "wasup", note: "Copiloto de WhatsApp en el escritorio: el borrador no sale hasta que lo apruebas." },
        { slug: "bokily", note: "Intercambio de libros por cercanía, primero en España." },
      ],
      related: [{ href: "/products", label: "Mundo de productos" }],
    },
  },
  {
    slug: "ai-automation",
    accent: "#e85dff",
    en: {
      name: "AI & Automation",
      blurb: "Put models inside a workflow a person can trust — not a demo that only works on stage.",
      seoTitle: "AI & Automation — Voice, BYOK, and Workflows That Ship",
      seoDescription:
        "AI products with a human in the loop: Wasup drafts, PinQuill and DownitX on your keys, and calling agents I build and run.",
      lead: "The model is the unreliable part. I wrap it in a job, a review step, and a place for the result to land so the product still works when the model is wrong.",
      points: [
        "Bring-your-own-key on purpose. PinQuill and DownitX use the creator's API keys so inference cost and data stay with them.",
        "Human approval where a bad send is expensive. Wasup drafts a WhatsApp reply; the operator sends it.",
        "Voice when the channel is a phone call. Calling agents answer, qualify, and book — in English and Spanish — on a line I maintain.",
        "Automation is a queue with retries, not a prompt pasted into a chatbot. If a step fails, the product says so.",
      ],
      skills: [
        "AI product development",
        "AI integrations",
        "BYOK / BYOA",
        "Voice AI",
        "Workflow systems",
        "Generative AI",
      ],
      shipped: [
        { slug: "wasup", note: "Draft queue for WhatsApp, with OpenRouter on your key." },
        { slug: "pinquill", note: "Pin and SEO copy generation without a cloud lock-in." },
        { slug: "downitx", note: "Optional highlights and caption burn-in on the desktop app." },
      ],
      related: [{ href: "/expertise/ai-calling-agents", label: "AI calling agents" }],
    },
    es: {
      name: "IA y automatización",
      blurb: "Modelos dentro de un flujo que una persona puede confiar — no una demo de escenario.",
      seoTitle: "IA y automatización — voz, BYOK y flujos que se publican",
      seoDescription:
        "Productos de IA con una persona en el medio: borradores de Wasup, PinQuill y DownitX con tus claves, y agentes de llamada que construyo y opero.",
      lead: "El modelo es la parte poco fiable. Lo envuelvo en un trabajo, un paso de revisión y un sitio donde cae el resultado, para que el producto siga en pie cuando el modelo se equivoca.",
      points: [
        "Clave propia a propósito. PinQuill y DownitX usan las claves de API de quien crea, así el coste y los datos se quedan con esa persona.",
        "Aprobación humana cuando un envío malo sale caro. Wasup redacta la respuesta de WhatsApp; quien opera la envía.",
        "Voz cuando el canal es una llamada. Los agentes contestan, filtran y reservan — en inglés y en español — en una línea que mantengo yo.",
        "Automatizar es una cola con reintentos, no un prompt pegado en un chat. Si un paso falla, el producto lo dice.",
      ],
      skills: [
        "Productos de IA",
        "Integraciones de IA",
        "BYOK / BYOA",
        "IA de voz",
        "Sistemas de flujo",
        "IA generativa",
      ],
      shipped: [
        { slug: "wasup", note: "Cola de borradores de WhatsApp, con OpenRouter y tu clave." },
        { slug: "pinquill", note: "Pins y textos SEO sin quedarte encerrado en una nube." },
        { slug: "downitx", note: "Resúmenes y subtítulos opcionales en la app de escritorio." },
      ],
      related: [{ href: "/expertise/ai-calling-agents", label: "Agentes de llamada con IA" }],
    },
  },
  {
    slug: "growth-digital",
    accent: "#5dff9a",
    en: {
      name: "Growth & Digital",
      blurb: "Pages, tools, and comparisons that answer a real query — then send the reader to a product.",
      seoTitle: "Growth & Digital — SEO, Tools, and Multilingual Content",
      seoDescription:
        "Search and content systems behind Pickleball Deutsch, Spain Eats, free tools, and product comparisons on this site.",
      lead: "Growth here is a page that deserves to rank because it is useful, plus an internal link to the product that page is about. I do not buy priority over that.",
      points: [
        "Topical sites with a real archive: Pickleball Deutsch for players in Germany, Spain Eats for English readers of Spanish food.",
        "Free tools that run in the browser — IVA, IRPF, autónomos, Pinterest sizes — so a search can land on something you can use immediately.",
        "Comparisons written from how Wasup and DownitX actually work, not from an affiliate brief.",
        "English and Spanish as two bodies of copy. A Spanish URL does not pretend an English paragraph is a translation.",
      ],
      skills: [
        "SEO",
        "Digital marketing",
        "Content systems",
        "Conversion optimization",
        "Multilingual growth",
      ],
      shipped: [
        { slug: "pickleball-deutsch", note: "Guides, gear, and city pages for pickleball in Germany." },
        { slug: "spain-eats", note: "English guide to Spanish food, regions, and tools." },
        { slug: "pinquill", note: "Pinterest growth from a blog URL, on the creator's machine." },
      ],
      related: [
        { href: "/expertise/spain-money-guides", label: "Spain money guides" },
        { href: "/tools", label: "Free tools" },
        { href: "/vs", label: "Comparisons" },
      ],
    },
    es: {
      name: "Crecimiento digital",
      blurb: "Páginas, herramientas y comparativas que responden una búsqueda real — y llevan al producto.",
      seoTitle: "Crecimiento digital — SEO, herramientas y contenido bilingüe",
      seoDescription:
        "Sistemas de búsqueda y contenido detrás de Pickleball Deutsch, Spain Eats, las herramientas gratis y las comparativas de este sitio.",
      lead: "Crecer aquí es una página que merece posición porque sirve, más un enlace interno al producto del que habla. No compro prioridad por encima de eso.",
      points: [
        "Sitios de tema con archivo de verdad: Pickleball Deutsch para quien juega en Alemania, Spain Eats para quien lee comida española en inglés.",
        "Herramientas gratis en el navegador — IVA, IRPF, autónomos, medidas de Pinterest — para que una búsqueda aterrice en algo que se puede usar ya.",
        "Comparativas escritas desde cómo funcionan Wasup y DownitX, no desde un brief de afiliación.",
        "Inglés y español como dos textos. Una URL en español no finge que un párrafo en inglés sea una traducción.",
      ],
      skills: [
        "SEO",
        "Marketing digital",
        "Sistemas de contenido",
        "Optimización de conversión",
        "Crecimiento multilingüe",
      ],
      shipped: [
        { slug: "pickleball-deutsch", note: "Guías, material y páginas de ciudad para el pickleball en Alemania." },
        { slug: "spain-eats", note: "Guía en inglés de la comida española, regiones y herramientas." },
        { slug: "pinquill", note: "Crecimiento en Pinterest desde la URL de un blog, en el ordenador de quien crea." },
      ],
      related: [
        { href: "/expertise/spain-money-guides", label: "Guías de dinero en España" },
        { href: "/tools", label: "Herramientas gratis" },
        { href: "/vs", label: "Comparativas" },
      ],
    },
  },
  {
    slug: "product-business",
    accent: "#ffb020",
    en: {
      name: "Product & Business",
      blurb: "What to build, what to charge, and what to leave out — decided before the backlog gets long.",
      seoTitle: "Product & Business — MVP, Licensing, and What to Ship",
      seoDescription:
        "Founder judgment on MVP scope, desktop licensing, and local exchanges — the decisions behind DownitX, Wasup, and Bokily.",
      lead: "The business decision is part of the build. I choose a narrow job, a price that matches that job, and a path that does not need a sales team to explain it.",
      points: [
        "MVP means one loop that finishes: download and clip, draft and approve, list a book and meet.",
        "Desktop licensing for tools people run locally. The web site sells and explains; the app does the work.",
        "No payment between readers on Bokily. The product is a successful exchange, not a listing fee.",
        "Session packages on this site — Quick Assist, Working Session, Deep Dive — are the same idea: a fixed scope and a fixed price.",
      ],
      skills: [
        "Product strategy",
        "Startup building",
        "MVP development",
        "Digital products",
        "SaaS operations",
        "Desktop licensing",
      ],
      shipped: [
        { slug: "downitx", note: "Free single downloads, Pro for bulk and the clip studio." },
        { slug: "wasup", note: "Free installer, Pro license for the copilot." },
        { slug: "bokily", note: "Free Android beta. Success is a swap, not a checkout." },
      ],
      related: [{ href: "/book", label: "Book a working session" }],
    },
    es: {
      name: "Producto y negocio",
      blurb: "Qué construir, qué cobrar y qué dejar fuera — antes de que el backlog se alargue.",
      seoTitle: "Producto y negocio — MVP, licencias y qué publicar",
      seoDescription:
        "Criterio de founder sobre el alcance del MVP, licencias de escritorio e intercambios locales: las decisiones detrás de DownitX, Wasup y Bokily.",
      lead: "La decisión de negocio forma parte del build. Elijo un trabajo estrecho, un precio que encaja con ese trabajo y un camino que no necesita un equipo comercial para explicarlo.",
      points: [
        "MVP es un ciclo que termina: descargar y cortar, redactar y aprobar, publicar un libro y quedar.",
        "Licencia de escritorio para herramientas que la gente ejecuta en local. La web vende y explica; la app hace el trabajo.",
        "En Bokily no hay pago entre lectores. El producto es un intercambio que sale, no una tarifa por anuncio.",
        "Los paquetes de esta web — Quick Assist, Working Session, Deep Dive — son la misma idea: un alcance fijo y un precio fijo.",
      ],
      skills: [
        "Estrategia de producto",
        "Construcción de startups",
        "Desarrollo de MVP",
        "Productos digitales",
        "Operación de SaaS",
        "Licencias de escritorio",
      ],
      shipped: [
        { slug: "downitx", note: "Descarga suelta gratis; Pro para volumen y el estudio de clips." },
        { slug: "wasup", note: "Instalador gratis y licencia Pro del copiloto." },
        { slug: "bokily", note: "Beta de Android gratis. El éxito es un intercambio, no un checkout." },
      ],
      related: [{ href: "/book", label: "Reservar una sesión" }],
    },
  },
  {
    slug: "design-experience",
    accent: "#ff3d1f",
    en: {
      name: "Design & Experience",
      blurb: "Interfaces with a job: a queue, a pin, a meetup — not a template with the logo swapped.",
      seoTitle: "Design & Experience — Product UI for Tools People Repeat",
      seoDescription:
        "Product design for repeat use: Wasup's draft queue, PinQuill's studio, and the public pages on this site.",
      lead: "I design the path through the product, then the marketing page that matches it. If the screen and the promise disagree, the screen wins and the copy changes.",
      points: [
        "A queue you can scan. Wasup shows drafts waiting for approval instead of a chat that already sent the message.",
        "A studio with a tray. PinQuill keeps pins local so the next step is staging, not exporting from three other tools.",
        "Public pages on this domain use the same accents as the products they describe, in English and Spanish.",
        "Landing pages are the front door. The product UI is the room. I build both so the door does not oversell the room.",
      ],
      skills: [
        "UI/UX",
        "Product design",
        "Interactive experiences",
        "Landing pages",
        "Conversion design",
      ],
      shipped: [
        { slug: "wasup", note: "Approve-before-send is the whole layout, not a setting buried in a menu." },
        { slug: "pinquill", note: "Create, stage, and track decay in one desktop studio." },
        { slug: "bokily", note: "Nearby browse, chat, and a QR meetup a guest can understand." },
      ],
      related: [{ href: "/products", label: "See the product pages" }],
    },
    es: {
      name: "Diseño y experiencia",
      blurb: "Interfaces con un trabajo: una cola, un pin, una quedada — no una plantilla con el logo cambiado.",
      seoTitle: "Diseño y experiencia — UI de producto para herramientas que se repiten",
      seoDescription:
        "Diseño de producto para el uso repetido: la cola de borradores de Wasup, el estudio de PinQuill y las páginas públicas de este sitio.",
      lead: "Diseño el recorrido dentro del producto y después la página que lo cuenta. Si la pantalla y la promesa no coinciden, gana la pantalla y cambia el texto.",
      points: [
        "Una cola que se puede leer de un vistazo. Wasup muestra borradores esperando aprobación, no un chat que ya envió el mensaje.",
        "Un estudio con bandeja. PinQuill deja los pins en local para que el siguiente paso sea prepararlos, no exportar desde otras tres herramientas.",
        "Las páginas públicas de este dominio usan los mismos acentos que los productos que describen, en inglés y en español.",
        "La landing es la puerta. La UI del producto es la habitación. Construyo las dos para que la puerta no venda de más.",
      ],
      skills: [
        "UI/UX",
        "Diseño de producto",
        "Experiencias interactivas",
        "Landings",
        "Diseño de conversión",
      ],
      shipped: [
        { slug: "wasup", note: "Aprobar antes de enviar es el diseño entero, no un ajuste escondido en un menú." },
        { slug: "pinquill", note: "Crear, preparar y seguir el desgaste en un solo estudio de escritorio." },
        { slug: "bokily", note: "Ver cerca, chatear y un QR de quedada que un invitado entiende." },
      ],
      related: [{ href: "/products", label: "Ver las páginas de producto" }],
    },
  },
];

export function getEcosystem(slug: string) {
  return ecosystems.find((e) => e.slug === slug);
}

export function ecosystemCopy(item: Ecosystem, locale: Locale): EcosystemLocale {
  return locale === "es" ? item.es : item.en;
}
