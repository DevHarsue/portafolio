// Todo el contenido del portafolio vive aquí, en español y en inglés.
// Para cambiar un texto, edita este archivo: las páginas y el CV se generan desde él.

export type Idioma = 'es' | 'en';

/** Datos que no dependen del idioma. Deja un campo vacío ('') para ocultarlo. */
export const contacto = {
  nombre: 'Harwing Martínez',
  email: 'harwingmr@gmail.com',
  linkedin: 'https://www.linkedin.com/in/harwing-martinez-6b92a42b7',
  github: 'https://github.com/DevHarsue',
  itchio: 'https://devharsue.itch.io',
  web: '', // TODO: dominio del portafolio cuando exista (p. ej. https://harwing.dev)
  ubicacion: { es: 'Táchira, Venezuela · UTC−4 · remoto', en: 'Táchira, Venezuela · UTC−4 · remote' },
};

interface Experiencia {
  periodo: string;
  rol: string;
  empresa: string;
  url?: string;
  resumen: string;
  logros: string[];
  resultado?: string;
  stack: string[];
}

interface Proyecto {
  nombre: string;
  anio: string;
  /** Contexto corto, p. ej. «Proyecto universitario». */
  etiqueta?: string;
  descripcion: string;
  stack: string[];
  enlaces?: { texto: string; url: string }[];
}

interface Contenido {
  titulo: string;
  lema: string;
  disponible: string;
  nav: { id: string; texto: string }[];
  sobreMi: string[];
  experiencia: Experiencia[];
  capturas: { src: string; alt: string }[];
  appsEnTiendas: string;
  proyectos: Proyecto[];
  juegos: { intro: string; lista: Proyecto[] };
  educacion: { titulo: string; lugar: string; periodo: string }[];
  habilidades: { grupo: string; items: string[] }[];
  idiomas: string[];
  textos: {
    descargarCV: string;
    copiarEmail: string;
    copiado: string;
    verCV: string;
    imprimir: string;
    cambiarIdioma: string;
    otroIdioma: Idioma;
    tema: string;
    resultado: string;
    contactoTitulo: string;
    contactoTexto: string;
    hecho: string;
    repetir: string;
    traza: string;
  };
}

const stackHablia = [
  'Python', 'FastAPI', 'LangGraph', 'Node.js', 'Firebase', 'Firestore', 'Cloud Run',
  'Cloud Tasks', 'BigQuery', 'Redis', 'PostgreSQL', 'Pinecone', 'Twilio', 'Gemini Live',
  'WhatsApp Business API', 'Chatwoot', 'Flutter', 'GitHub Actions',
];

const capturasHablia = {
  es: [
    { src: '/img/hablia/care-asistente.webp', alt: 'Hablia Care: el asistente de IA ofrece horarios por WhatsApp' },
    { src: '/img/hablia/care-agenda.webp', alt: 'Hablia Care: agenda del día con las citas por profesional' },
    { src: '/img/hablia/sport-whatsapp.webp', alt: 'Hablia Sport: conexión del WhatsApp del negocio' },
    { src: '/img/hablia/sport-ocupacion.webp', alt: 'Hablia Sport: ocupación e ingresos del día' },
    { src: '/img/hablia/sport-caja.webp', alt: 'Hablia Sport: reservas y caja del día' },
  ],
  en: [
    { src: '/img/hablia/care-asistente.webp', alt: 'Hablia Care: the AI assistant offers time slots over WhatsApp' },
    { src: '/img/hablia/care-agenda.webp', alt: 'Hablia Care: daily schedule by staff member' },
    { src: '/img/hablia/sport-whatsapp.webp', alt: 'Hablia Sport: connecting the business WhatsApp number' },
    { src: '/img/hablia/sport-ocupacion.webp', alt: 'Hablia Sport: daily occupancy and revenue' },
    { src: '/img/hablia/sport-caja.webp', alt: 'Hablia Sport: bookings and daily cash register' },
  ],
};

const tiendas = [
  { texto: 'hablia.ai', url: 'https://hablia.ai' },
  { texto: 'App Store', url: 'https://apps.apple.com/app/hablia-care/id6755962623' },
  { texto: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.digideapps.habliaCare' },
];

export const contenido: Record<Idioma, Contenido> = {
  es: {
    titulo: 'Backend & AI Engineer',
    lema: 'Construyo agentes de IA que atienden negocios reales por WhatsApp e Instagram, y el backend que los sostiene en producción.',
    disponible: 'Abierto a ofertas de empleo',
    nav: [
      { id: 'sobre-mi', texto: 'Sobre mí' },
      { id: 'experiencia', texto: 'Experiencia' },
      { id: 'proyectos', texto: 'Proyectos' },
      { id: 'juegos', texto: 'Game jams' },
      { id: 'formacion', texto: 'Formación' },
    ],
    sobreMi: [
      'Soy desarrollador de software en Táchira, Venezuela. Desde octubre de 2025 llevo el core técnico de Hablia AI: tomé un prototipo hecho en n8n y lo convertí en una plataforma en producción con app web, iOS y Android, donde agentes de IA atienden clientes, agendan citas y reportan las cuentas del día.',
      'Me muevo cómodo de punta a punta: orquestación de agentes con LangGraph, backends serverless en Google Cloud, apps en Flutter y React Native, y hasta firmware para ESP32. Trabajo a diario con agentes de programación como Claude Code, y construyo herramientas para que el equipo también los aproveche.',
      'Busco un equipo donde pueda seguir construyendo productos con IA que la gente use de verdad.',
    ],
    experiencia: [
      {
        periodo: 'oct. 2025 — hoy',
        rol: 'Backend & AI Engineer · desarrollador principal',
        empresa: 'Digideapps · Hablia AI',
        url: 'https://hablia.ai',
        resumen:
          'Hablia es un SaaS de “empleados de IA” para pymes de servicios en Latinoamérica: barberías, salones y centros deportivos. Lideré el paso de prototipos en n8n a una plataforma en producción.',
        logros: [
          'Diseñé el orquestador multiagente en Python con FastAPI y LangGraph: agentes de ventas, atención y gerencia operativa y financiera que trabajan en WhatsApp, Instagram y el chat de la app. Usa Redis, PostgreSQL y RAG con Pinecone, desplegado en Cloud Run.',
          'Construí el backend serverless en Node.js con Firebase Functions, Firestore, Cloud Tasks y BigQuery, con una arquitectura en capas y extensiones por vertical. Gracias a eso lanzamos Hablia Sport reutilizando el mismo core.',
          'Hice que los empleados de IA trabajen solos: estadísticas diarias calculadas de forma determinística (la IA interpreta, no calcula), reportes en texto y audio, y llamadas de voz automáticas con Twilio y Gemini Live.',
          'Integré a Hablia como Tech Provider de Meta con Embedded Signup, para que cada negocio conecte su WhatsApp sin ayuda. El middleware de webhooks valida HMAC, aplica rate limiting y cifra con AES-256-GCM.',
          'Unifiqué la mensajería: rebranding de Chatwoot integrado con el sistema de citas e Instagram nativo.',
          'Monté el flujo de calidad: Git Flow con un tren de releases semanal, GitHub Actions, Remote Config, circuit breakers, colas de mensajes fallidos (DLQ) y un sandbox para evaluar prompts.',
        ],
        stack: stackHablia,
      },
    ],
    capturas: capturasHablia.es,
    appsEnTiendas: 'Hablia Care y Hablia Sport están publicadas en App Store y Google Play.',
    proyectos: [
      {
        nombre: 'Taurus: control de acceso para gimnasio',
        anio: '2026',
        etiqueta: 'Proyecto universitario · prototipo',
        descripcion:
          'Prototipo de acceso con huella para un gimnasio. Un ESP32 con sensor AS608 valida al socio por MQTT y guarda los intentos en una cola offline cuando se cae el internet. Detrás hay tres microservicios NestJS con arquitectura hexagonal y una app móvil para el personal.',
        stack: ['NestJS', 'PostgreSQL', 'Docker', 'React Native', 'ESP32', 'C++', 'MQTT'],
        enlaces: [
          { texto: 'Backend', url: 'https://github.com/DevHarsue/GymTaurus' },
          { texto: 'App', url: 'https://github.com/DevHarsue/taurus-mobile' },
          { texto: 'Firmware', url: 'https://github.com/DevHarsue/Taurus-ESP32-Firmware' },
        ],
      },
      {
        nombre: 'Nanis: coordinación de niñeras',
        anio: '2026',
        descripcion:
          'App para iOS y Android donde representantes y niñeras se coordinan, más un back office web para el equipo. Un solo monorepo Flutter con paquetes compartidos de dominio, datos y sistema de diseño, sobre Supabase con políticas RLS y Edge Functions.',
        stack: ['Flutter', 'Dart', 'Supabase', 'PostgreSQL'],
      },
      {
        nombre: 'Inmobot: asistente inmobiliario por WhatsApp',
        anio: '2026',
        descripcion:
          'Un bot que responde consultas sobre inmuebles. Un flujo de n8n conversa con el cliente y consulta un backend NestJS privado, que guarda propiedades y fotos y se integra con Chatwoot para que un agente humano pueda tomar la conversación.',
        stack: ['NestJS', 'Prisma', 'PostgreSQL', 'MinIO', 'n8n', 'Chatwoot', 'Docker'],
      },
      {
        nombre: 'Sitio y panel para una inmobiliaria',
        anio: '2026',
        descripcion:
          'Catálogo de propiedades con panel de administración, mapa con pin arrastrable y fotos optimizadas. Corre completo en Cloudflare (Workers, D1 y R2), así que el cliente no paga hosting.',
        stack: ['Astro', 'TypeScript', 'Cloudflare Workers', 'D1', 'R2', 'Drizzle'],
      },
      {
        nombre: 'Frikizone: sistema de ventas e inventario',
        anio: '2024',
        etiqueta: 'Proyecto universitario',
        descripcion:
          'Aplicación de escritorio para una tienda: productos, clientes, facturación en PDF y cierres diarios y mensuales. Maneja precios en varias divisas con la tasa del dólar en Venezuela actualizada automáticamente.',
        stack: ['Python', 'PySide6', 'MariaDB', 'SQL'],
        enlaces: [{ texto: 'Código', url: 'https://github.com/DevHarsue/FRIKIZONE' }],
      },
    ],
    juegos: {
      intro: 'Participo en game jams para practicar entregar bajo presión: hay que terminar algo jugable en pocos días.',
      lista: [
        {
          nombre: 'Sour Loop',
          anio: '2026',
          descripcion: 'Plataformas de puzles en ciclos de 5 segundos: cada ciclo graba tus movimientos y un fantasma los repite para pisar placas y abrir puertas contigo.',
          stack: ['Godot', 'GDScript'],
          enlaces: [{ texto: 'Código', url: 'https://github.com/DevHarsue/sour-loop' }],
        },
      ],
    },
    educacion: [
      { titulo: 'Ingeniería en Informática', lugar: 'Universidad Politécnica Territorial Agroindustrial del Estado Táchira (UPTAIET)', periodo: 'Carrera de 4 años. Empecé a trabajar en Hablia al final del tercer año.' },
    ],
    habilidades: [
      { grupo: 'IA y agentes', items: ['LangGraph', 'RAG', 'Pinecone', 'Gemini', 'Evaluación de prompts', 'n8n', 'Claude Code'] },
      { grupo: 'Backend', items: ['Python', 'FastAPI', 'Node.js', 'NestJS', 'PostgreSQL', 'Redis', 'Prisma'] },
      { grupo: 'Nube y DevOps', items: ['Google Cloud Run', 'Firebase', 'BigQuery', 'Cloudflare', 'Docker', 'GitHub Actions'] },
      { grupo: 'Mensajería', items: ['WhatsApp Business API', 'Meta Embedded Signup', 'Instagram', 'Twilio', 'Chatwoot'] },
      { grupo: 'Frontend y móvil', items: ['Flutter', 'React Native', 'TypeScript', 'Astro', 'Next.js'] },
      { grupo: 'Hardware', items: ['ESP32', 'C++', 'MQTT', 'PlatformIO'] },
    ],
    idiomas: ['Español nativo', 'Inglés B1–B2 (lectura técnica fluida)'],
    textos: {
      descargarCV: 'Descargar CV',
      copiarEmail: 'Copiar email',
      copiado: 'Email copiado',
      verCV: 'Ver CV',
      imprimir: 'Imprimir o guardar en PDF',
      cambiarIdioma: 'English',
      otroIdioma: 'en',
      tema: 'Cambiar tema claro u oscuro',
      resultado: 'Resultado',
      contactoTitulo: 'Hablemos',
      contactoTexto: 'Si tu equipo busca a alguien para backend, IA o automatización, escríbeme por LinkedIn.',
      hecho: 'Hecho con Astro y desplegado en Cloudflare.',
      repetir: 'Repetir',
      traza: 'Así trabaja un agente de Hablia',
    },
  },

  en: {
    titulo: 'Backend & AI Engineer',
    lema: 'I build AI agents that serve real businesses on WhatsApp and Instagram, and the backend that keeps them running in production.',
    disponible: 'Open to job offers',
    nav: [
      { id: 'sobre-mi', texto: 'About' },
      { id: 'experiencia', texto: 'Experience' },
      { id: 'proyectos', texto: 'Projects' },
      { id: 'juegos', texto: 'Game jams' },
      { id: 'formacion', texto: 'Education' },
    ],
    sobreMi: [
      'I’m a software developer based in Táchira, Venezuela. Since October 2025 I’ve owned the technical core of Hablia AI: I took an n8n prototype and turned it into a production platform with web, iOS and Android apps, where AI agents talk to customers, book appointments and report the day’s numbers.',
      'I work comfortably across the stack: agent orchestration with LangGraph, serverless backends on Google Cloud, Flutter and React Native apps, even ESP32 firmware. I use coding agents like Claude Code every day, and I build tools so my team can use them too.',
      'I’m looking for a team where I can keep building AI products that people actually use.',
    ],
    experiencia: [
      {
        periodo: 'Oct 2025 — now',
        rol: 'Backend & AI Engineer · lead developer',
        empresa: 'Digideapps · Hablia AI',
        url: 'https://hablia.ai',
        resumen:
          'Hablia is an “AI employees” SaaS for service businesses in Latin America, such as barbershops, salons and sports centers. I led the move from n8n prototypes to a production platform.',
        logros: [
          'Designed the multi-agent orchestrator in Python with FastAPI and LangGraph. Sales, support, operations and finance agents work across WhatsApp, Instagram and in-app chat, backed by Redis, PostgreSQL and RAG on Pinecone, deployed on Cloud Run.',
          'Built the serverless backend in Node.js with Firebase Functions, Firestore, Cloud Tasks and BigQuery, using a layered architecture with per-vertical extensions. This let us launch Hablia Sport on the same core.',
          'Made the AI employees proactive: daily stats computed deterministically (the AI interprets, it doesn’t calculate), text and audio reports, and automated voice calls with Twilio and Gemini Live.',
          'Made Hablia a Meta Tech Provider with Embedded Signup, so each business connects its own WhatsApp number. The webhook middleware checks HMAC signatures, applies rate limiting and encrypts with AES-256-GCM.',
          'Unified messaging: a rebranded Chatwoot connected to the booking system, plus native Instagram.',
          'Set up the quality workflow: Git Flow with a weekly release train, GitHub Actions, Remote Config, circuit breakers, dead-letter queues and a prompt evaluation sandbox.',
        ],
        stack: stackHablia,
      },
    ],
    capturas: capturasHablia.en,
    appsEnTiendas: 'Hablia Care and Hablia Sport are live on the App Store and Google Play.',
    proyectos: [
      {
        nombre: 'Taurus: gym access control',
        anio: '2026',
        etiqueta: 'University project · prototype',
        descripcion:
          'A fingerprint access prototype for a gym. An ESP32 with an AS608 sensor checks members over MQTT and queues attempts offline when the internet drops. Behind it: three NestJS microservices with hexagonal architecture and a mobile app for staff.',
        stack: ['NestJS', 'PostgreSQL', 'Docker', 'React Native', 'ESP32', 'C++', 'MQTT'],
        enlaces: [
          { texto: 'Backend', url: 'https://github.com/DevHarsue/GymTaurus' },
          { texto: 'App', url: 'https://github.com/DevHarsue/taurus-mobile' },
          { texto: 'Firmware', url: 'https://github.com/DevHarsue/Taurus-ESP32-Firmware' },
        ],
      },
      {
        nombre: 'Nanis: babysitter coordination',
        anio: '2026',
        descripcion:
          'An iOS and Android app where parents and babysitters coordinate, plus a web back office for the team. One Flutter monorepo with shared domain, data and design-system packages, on Supabase with RLS policies and Edge Functions.',
        stack: ['Flutter', 'Dart', 'Supabase', 'PostgreSQL'],
      },
      {
        nombre: 'Inmobot: real estate assistant on WhatsApp',
        anio: '2026',
        descripcion:
          'A bot that answers property questions. An n8n flow talks to the customer and queries a private NestJS backend that stores listings and photos, integrated with Chatwoot so a human agent can take over.',
        stack: ['NestJS', 'Prisma', 'PostgreSQL', 'MinIO', 'n8n', 'Chatwoot', 'Docker'],
      },
      {
        nombre: 'Website and admin panel for a real estate agent',
        anio: '2026',
        descripcion:
          'A property catalog with an admin panel, a draggable map pin and optimized photos. It runs entirely on Cloudflare (Workers, D1 and R2), so the client pays nothing for hosting.',
        stack: ['Astro', 'TypeScript', 'Cloudflare Workers', 'D1', 'R2', 'Drizzle'],
      },
      {
        nombre: 'Frikizone: sales and inventory system',
        anio: '2024',
        etiqueta: 'University project',
        descripcion:
          'A desktop app for a store: products, customers, PDF invoices and daily and monthly closing reports. It handles prices in several currencies, with the Venezuelan dollar rate updated automatically.',
        stack: ['Python', 'PySide6', 'MariaDB', 'SQL'],
        enlaces: [{ texto: 'Code', url: 'https://github.com/DevHarsue/FRIKIZONE' }],
      },
    ],
    juegos: {
      intro: 'I join game jams to practice shipping under pressure: you have a few days to finish something playable.',
      lista: [
        {
          nombre: 'Sour Loop',
          anio: '2026',
          descripcion: 'A puzzle platformer built on 5-second loops: each loop records your moves, and a ghost replays them to hold down plates and open doors with you.',
          stack: ['Godot', 'GDScript'],
          enlaces: [{ texto: 'Code', url: 'https://github.com/DevHarsue/sour-loop' }],
        },
      ],
    },
    educacion: [
      { titulo: 'Computer Engineering', lugar: 'Universidad Politécnica Territorial Agroindustrial del Estado Táchira (UPTAIET)', periodo: '4-year degree. I joined Hablia at the end of my third year.' },
    ],
    habilidades: [
      { grupo: 'AI & agents', items: ['LangGraph', 'RAG', 'Pinecone', 'Gemini', 'Prompt evaluation', 'n8n', 'Claude Code'] },
      { grupo: 'Backend', items: ['Python', 'FastAPI', 'Node.js', 'NestJS', 'PostgreSQL', 'Redis', 'Prisma'] },
      { grupo: 'Cloud & DevOps', items: ['Google Cloud Run', 'Firebase', 'BigQuery', 'Cloudflare', 'Docker', 'GitHub Actions'] },
      { grupo: 'Messaging', items: ['WhatsApp Business API', 'Meta Embedded Signup', 'Instagram', 'Twilio', 'Chatwoot'] },
      { grupo: 'Frontend & mobile', items: ['Flutter', 'React Native', 'TypeScript', 'Astro', 'Next.js'] },
      { grupo: 'Hardware', items: ['ESP32', 'C++', 'MQTT', 'PlatformIO'] },
    ],
    idiomas: ['Spanish (native)', 'English B1–B2 (fluent technical reading)'],
    textos: {
      descargarCV: 'Download CV',
      copiarEmail: 'Copy email',
      copiado: 'Email copied',
      verCV: 'View CV',
      imprimir: 'Print or save as PDF',
      cambiarIdioma: 'Español',
      otroIdioma: 'es',
      tema: 'Toggle light or dark theme',
      resultado: 'Result',
      contactoTitulo: 'Let’s talk',
      contactoTexto: 'If your team needs someone for backend, AI or automation work, message me on LinkedIn.',
      hecho: 'Built with Astro, deployed on Cloudflare.',
      repetir: 'Replay',
      traza: 'How a Hablia agent works',
    },
  },
};

export const tiendasHablia = tiendas;

/** Ruta de una página en el idioma indicado. */
export const ruta = (idioma: Idioma, camino = '/') => (idioma === 'es' ? camino : `/en${camino === '/' ? '/' : camino}`);
