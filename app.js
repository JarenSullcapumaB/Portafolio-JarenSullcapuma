const STACK = [
  {
    title: "Backend & Lenguajes",
    titleEn: "Backend & Languages",
    icon: "server",
    color: "accent",
    items: ["Java (Spring Boot)", "POO / MVC", "Python", "PHP", "Node.js"],
  },
  {
    title: "Frontend",
    icon: "layout",
    color: "accent",
    items: [
      "HTML5 / CSS3",
      "JS / TS",
      "React",
      "Next.js",
      "Angular",
      "Tailwind",
    ],
  },
  {
    title: "Bases de datos & Cloud",
    titleEn: "Databases & Cloud",
    icon: "database",
    color: "accent",
    items: ["MySQL", "PostgreSQL", "MongoDB", "Supabase", "Firebase", "Git"],
  },
  {
    title: "Infraestructura & Redes",
    titleEn: "Infrastructure & Networking",
    icon: "network",
    color: "accent",
    items: ["Linux / Windows Server", "VMware", "VirtualBox", "Packet Tracer"],
  },
  {
    title: "IA",
    titleEn: "AI",
    icon: "brain",
    color: "accent",
    items: ["ChatGPT", "Gemini", "Claude"],
  },
];

const TECH_LOGOS = {
  "Java (Spring Boot)": ["devicon-java-plain colored", "devicon-spring-original colored"],
  "POO / MVC": [],
  Python: ["devicon-python-plain colored"],
  PHP: ["devicon-php-plain colored"],
  "Node.js": ["devicon-nodejs-plain colored"],
  "HTML5 / CSS3": ["devicon-html5-plain colored", "devicon-css3-plain colored"],
  "JS / TS": ["devicon-javascript-plain colored", "devicon-typescript-plain colored"],
  React: ["devicon-react-original colored"],
  "Next.js": ["devicon-nextjs-plain colored"],
  Angular: ["devicon-angularjs-plain colored"],
  Tailwind: ["devicon-tailwindcss-plain colored"],
  MySQL: ["devicon-mysql-plain colored"],
  PostgreSQL: ["devicon-postgresql-plain colored"],
  MongoDB: ["devicon-mongodb-plain colored"],
  Supabase: ["devicon-supabase-plain colored"],
  Firebase: ["devicon-firebase-plain colored"],
  Git: ["devicon-git-plain colored"],
  "Linux / Windows Server": ["devicon-linux-plain colored", "devicon-windows8-original colored"],
  VMware: [],
  VirtualBox: [],
  "Packet Tracer": [],
};

const TECH_LOGO_IMAGES = {
  VMware: [{ src: "https://cdn.simpleicons.org/vmware" }],
  VirtualBox: [{ src: "https://cdn.simpleicons.org/virtualbox" }],
  "Packet Tracer": [{ src: "https://cdn.simpleicons.org/cisco" }],
  ChatGPT: [
    {
      src: "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@latest/icons/openai.svg",
      className: "tech-logo-monochrome",
    },
  ],
  Gemini: [{ src: "https://cdn.simpleicons.org/googlegemini" }],
  Claude: [{ src: "https://cdn.simpleicons.org/claude" }],
};

const PROJECTS = [
  {
    title: "Bambino Chicken",
    titleEn: "Bambino Chicken",
    category: "fullstack",
    preview: "delivery",
    previewBadge: "COBERTURA",
    previewBadgeEn: "DELIVERY COVERAGE",
    summary:
      "E-commerce para restaurante con consulta de cobertura de delivery mediante zonas georreferenciadas.",
    summaryEn:
      "Restaurant e-commerce with delivery coverage checks using georeferenced zones.",
    stack: ["Angular", "TypeScript", "Leaflet", "Spring Boot", "MySQL"],
    details: {
      es: {
        what: [
          "E-commerce para explorar el menú y realizar pedidos de delivery.",
          "El cliente puede consultar si su ubicación está dentro del área de reparto.",
        ],
        notObvious: [
          "Leaflet representa las zonas de cobertura como polígonos y permite validar ubicaciones frente a esos límites.",
          "La comprobación geográfica debe mantenerse coherente entre la interfaz Angular y los servicios del backend.",
        ],
        process: [
          "Plataforma full-stack para Bambino Chicken.",
          "Frontend con Angular, TypeScript y Leaflet; backend con Spring Boot y persistencia en MySQL.",
          "La vista del portafolio es ilustrativa; no está conectada a un demo público ni a datos reales.",
        ],
      },
      en: {
        what: [
          "Restaurant e-commerce for browsing the menu and placing delivery orders.",
          "Customers can check whether their location falls within the delivery area.",
        ],
        notObvious: [
          "Leaflet displays coverage zones as polygons and validates locations against their boundaries.",
          "Geographic validation must remain consistent between the Angular interface and backend services.",
        ],
        process: [
          "Full-stack platform for Bambino Chicken.",
          "Angular, TypeScript, and Leaflet frontend; Spring Boot backend with MySQL persistence.",
          "The portfolio view is illustrative and is not connected to a public demo or live data.",
        ],
      },
    },
  },
  {
    title: "ABC Electrical Contracting Corp",
    titleEn: "ABC Electrical Contracting Corp",
    category: "frontend",
    preview: "electrical",
    previewBadge: "FREELANCE",
    previewBadgeEn: "FREELANCE",
    summary:
      "Sitio bilingüe para una empresa eléctrica, con solicitudes de cotización integradas a Google Sheets y Google Calendar.",
    summaryEn:
      "Bilingual website for an electrical contractor, with quote requests integrated with Google Sheets and Google Calendar.",
    stack: ["React", "Tailwind CSS", "Google Apps Script", "REST API"],
    details: {
      es: {
        what: [
          "Sitio bilingüe para presentar los servicios de ABC Electrical Contracting Corp y recibir solicitudes de cotización.",
          "La integración registra solicitudes en Google Sheets y coordina información con Google Calendar.",
        ],
        notObvious: [
          "Google Apps Script expone los puntos de integración REST entre el formulario y los servicios de Google.",
          "El flujo debe comunicar el resultado de la solicitud con claridad en ambos idiomas.",
        ],
        process: [
          "Proyecto freelance para una empresa cliente.",
          "Interfaz con React y Tailwind CSS; integración mediante Google Apps Script y REST API.",
          "La vista del portafolio es ilustrativa; no envía formularios ni modifica datos reales.",
        ],
      },
      en: {
        what: [
          "Bilingual website presenting ABC Electrical Contracting Corp services and collecting quote requests.",
          "The integration records requests in Google Sheets and coordinates information with Google Calendar.",
        ],
        notObvious: [
          "Google Apps Script exposes the REST integration between the form and Google services.",
          "The request flow must clearly communicate its result in both languages.",
        ],
        process: [
          "Freelance project for a client company.",
          "React and Tailwind CSS interface; integrations through Google Apps Script and a REST API.",
          "The portfolio view is illustrative; it does not submit forms or modify live data.",
        ],
      },
    },
  },
  {
    title: "Base de Datos Distribuida UTP",
    titleEn: "Distributed Database System · UTP",
    category: "databases",
    previewBadge: "ARQUITECTURA",
    previewBadgeEn: "ARCHITECTURE",
    preview: "database",
    summary:
      "Proyecto académico UTP que explora datos distribuidos, fragmentación horizontal y transacciones concurrentes.",
    summaryEn:
      "UTP academic project exploring distributed data, horizontal sharding, and concurrent transactions.",
    stack: ["PostgreSQL", "MongoDB", "Python", "Docker"],
    details: {
      es: {
        what: [
          "Sistema académico para explorar almacenamiento distribuido con PostgreSQL y MongoDB.",
          "Incluye fragmentación horizontal y operaciones concurrentes sobre los datos.",
        ],
        notObvious: [
          "La fragmentación exige decidir cómo distribuir registros y dirigir las consultas al nodo adecuado.",
          "Las operaciones concurrentes requieren controlar consistencia y conflictos entre escrituras.",
        ],
        process: [
          "Proyecto académico desarrollado en la UTP.",
          "PostgreSQL y MongoDB para persistencia, Python para lógica y scripts, y Docker para el entorno.",
          "El diagrama del portafolio es ilustrativo; no expone datos ni una instancia activa.",
        ],
      },
      en: {
        what: [
          "Academic system exploring distributed storage with PostgreSQL and MongoDB.",
          "It includes horizontal sharding and concurrent operations on data.",
        ],
        notObvious: [
          "Sharding requires deciding how records are distributed and queries routed to the right node.",
          "Concurrent operations need consistency and write-conflict handling.",
        ],
        process: [
          "Academic project developed at UTP.",
          "PostgreSQL and MongoDB for persistence, Python for logic and scripts, and Docker for the environment.",
          "The portfolio diagram is illustrative; it does not expose data or a live instance.",
        ],
      },
    },
  },
  {
    title: "Sistema de Inventario y Ventas",
    titleEn: "Inventory and Sales System",
    category: "fullstack",
    preview: "inventory",
    previewBadge: "SISTEMA WEB",
    previewBadgeEn: "WEB SYSTEM",
    summary:
      "Migración completa de una aplicación de escritorio a Java/Spring MVC y Python, manteniendo la lógica de negocio.",
    summaryEn:
      "Full migration of a desktop application to Java/Spring MVC and Python while preserving its business logic.",
    stack: ["Python", "Java Spring", "MVC", "MySQL"],
    details: {
      es: {
        what: [
          "Aplicación de inventario y ventas migrada de escritorio a una solución web.",
          "Conserva las reglas de negocio mientras moderniza la interfaz.",
        ],
        notObvious: [
          "La migración debe preservar el comportamiento y las reglas de negocio de la aplicación original.",
          "El sistema combina componentes Java/Spring MVC y Python con persistencia MySQL.",
        ],
        process: [
          "Proyecto full-stack de modernización de software.",
          "Java/Spring MVC y Python en la aplicación, con MySQL como base de datos.",
          "La vista del portafolio es ilustrativa y no está conectada a una instancia activa.",
        ],
      },
      en: {
        what: [
          "Inventory and sales application migrated from desktop to a web solution.",
          "It preserves business rules while modernizing the interface.",
        ],
        notObvious: [
          "The migration must preserve the behavior and business rules of the original application.",
          "The system combines Java/Spring MVC and Python components with MySQL persistence.",
        ],
        process: [
          "Full-stack software modernization project.",
          "Java/Spring MVC and Python application with MySQL as the database.",
          "The portfolio view is illustrative and is not connected to a live instance.",
        ],
      },
    },
  },
  {
    title: "Web de Eventos con Libro de Visitas",
    titleEn: "Event Website with Guestbook",
    category: "frontend",
    preview: "events",
    previewBadge: "LIBRO DE VISITAS",
    previewBadgeEn: "GUESTBOOK",
    summary:
      "Sitio web responsivo con video principal, galería fotográfica y libro de visitas en tiempo real conectado a Supabase.",
    summaryEn:
      "Responsive event website with a hero video, photo gallery, and a real-time guestbook powered by Supabase.",
    stack: ["HTML5", "Tailwind CSS", "JavaScript", "Supabase"],
    details: {
      es: {
        what: [
          "Sitio responsivo para eventos con video principal, galería y libro de visitas.",
          "Los mensajes se conectan a Supabase para mostrarse en tiempo real.",
        ],
        notObvious: [
          "El libro de visitas requiere coordinar el envío, persistencia y actualización de mensajes sin recargar la página.",
          "El contenido visual debe seguir funcionando en distintos tamaños de pantalla.",
        ],
        process: [
          "Proyecto web full-stack con HTML5, Tailwind CSS y JavaScript.",
          "Supabase proporciona la persistencia y actualización en tiempo real.",
          "La vista del portafolio es ilustrativa; no carga mensajes ni datos del servicio.",
        ],
      },
      en: {
        what: [
          "Responsive event website with a hero video, photo gallery, and guestbook.",
          "Messages connect to Supabase and update in real time.",
        ],
        notObvious: [
          "The guestbook coordinates message submission, persistence, and updates without a page reload.",
          "The visual content must remain usable across screen sizes.",
        ],
        process: [
          "Full-stack web project using HTML5, Tailwind CSS, and JavaScript.",
          "Supabase provides persistence and real-time updates.",
          "The portfolio view is illustrative; it does not load messages or service data.",
        ],
      },
    },
  },
];

const UI_TEXT = {
  es: {
    brand_role: "ING. DE SISTEMAS",
    nav_home: "Inicio",
    nav_about: "Sobre mí",
    nav_projects: "Proyectos",
    nav_stack: "Tecnologías",
    nav_architecture: "Arquitectura",
    nav_skills: "Habilidades",
    nav_experience: "Experiencia",
    nav_certifications: "Certificaciones",
    nav_events: "Eventos",
    nav_contact: "Contacto",
    menu_label: "Menú",
    header_status: "Disponible para proyectos e innovación",
    header_location: "Lima, Perú",
    cv_download: "Descargar CV (PDF)",
    cv_title: "El PDF estará disponible próximamente",
    hero_badge: "Sistemas & Desarrollo Full-Stack · UTP",
    hero_subtitle: "Estudiante de Ingeniería de Sistemas | Full-Stack Developer & Automatización",
    hero_desc:
      "Diseño y construyo sistemas escalables, arquitecturas de datos distribuidas y automatizaciones para resolver problemas del mundo real. Delegado de carrera en la UTP con experiencia en liderazgo y desarrollo freelance.",
    hero_chip_cycle: "VIII Ciclo · UTP",
    hero_chip_delegate: "Delegado de Clase",
    hero_chip_data: "Base de Datos Distribuida",
    hero_btn_projects: "Ver Proyectos",
    hero_btn_contact: "Contacto",
    metric_projects: "Proyectos",
    metric_bilingual: "Bilingüe",
    architecture_tag: "01 / Arquitectura",
    architecture_title: "Arquitectura de Sistemas",
    architecture_paragraph_one:
      "Diseño y construyo soluciones de software de extremo a extremo, desde APIs y lógica de negocio hasta interfaces web responsivas.",
    architecture_paragraph_two:
      "Experiencia académica con bases de datos distribuidas, fragmentación horizontal y control de transacciones concurrentes.",
    stack_tag: "02 / Habilidades",
    stack_title: "Stack Técnico",
    certifications_tag: "03 / Certificaciones",
    certifications_title: "Certificaciones",
    credly_link_text: "Credenciales verificables en Credly",
    credly_profile_title: "Abrir el perfil público de Jaren en Credly",
    certification_issuer: "Cisco Networking Academy",
    events_tag: "04 / Participación",
    events_title: "Conferencias y eventos",
    event_certificate: "Certificado de asistencia",
    event_context: "Jornadas sobre Hacking Ético",
    event_title: "Curso de Hacking Ético: De 0 a Hacker Aplicaciones",
    event_date: "10 de noviembre de 2026",
    event_duration: "6 horas",
    event_open_certificate: "Ver certificado",
    event_certificate_title: "Abrir certificado de asistencia al curso de Hacking Ético",
    projects_tag: "05 / Proyectos",
    projects_title: "Proyectos Destacados",
    filter_all: "Todos",
    filter_fullstack: "Full-Stack",
    filter_databases: "Bases de Datos",
    filter_frontend: "Frontend",
    experience_tag: "06 / Trayectoria",
    experience_title: "Experiencia & Liderazgo",
    experience_one_title: "Delegado de Clase",
    experience_one_label: "UTP · Académico",
    experience_one_description:
      "Coordinación entre docentes y estudiantes, gestión de incidencias y liderazgo de equipos.",
    experience_two_title: "Asesor de Ventas & Capacitador",
    experience_two_label: "Coolbox",
    experience_two_description:
      "Asesoría tecnológica, trabajo bajo metas comerciales y capacitación a nuevo personal.",
    contact_tag: "CONTACTO",
    contact_title: "Contacto",
    contact_description:
      "Disponible para nuevas oportunidades, colaboraciones y proyectos de desarrollo.",
    email_label: "Correo electrónico",
    whatsapp_contact_label: "Escríbeme por WhatsApp",
    whatsapp_title: "Abrir chat de WhatsApp",
    github_label: "Ver repositorios",
    linkedin_label: "Perfil profesional",
    footer_copyright: "© 2026 Jaren Sullcapuma. Todos los derechos reservados.",
    footer_signature: "Diseñado y desarrollado por Jaren Sullcapuma",
    more_projects_title: "Proyectos / Ver todos",
    show_all_projects: "Ver todos los proyectos",
    show_featured_projects: "Mostrar destacados",
    project_details: "Explorar proyecto",
    project_modal_tag: "PROYECTOS",
    project_preview_badge: "Vista ilustrativa",
    project_what: "Qué es",
    project_challenge: "La parte que no es obvia",
    project_process: "Cómo se trabajó",
    project_architecture: "Arquitectura",
    project_site: "Ver el sitio",
    project_code: "Ver el código",
    project_open_label: "Abrir detalles del proyecto",
    modal_close: "Cerrar detalles",
    language_button: "Cambiar idioma a inglés",
    page_title: "Jaren Sullcapuma | Ingeniería de Sistemas & Full-Stack",
  },
  en: {
    brand_role: "SYSTEMS ENGINEERING",
    nav_home: "Home",
    nav_about: "About",
    nav_projects: "Projects",
    nav_stack: "Technologies",
    nav_architecture: "Architecture",
    nav_skills: "Skills",
    nav_experience: "Experience",
    nav_certifications: "Certifications",
    nav_events: "Events",
    nav_contact: "Contact",
    menu_label: "Menu",
    header_status: "Available for projects and innovation",
    header_location: "Lima, Peru",
    cv_download: "Download CV (PDF)",
    cv_title: "PDF coming soon",
    hero_badge: "Systems & Full-Stack Development · UTP",
    hero_subtitle: "Systems Engineering Student | Full-Stack Developer & Automation",
    hero_desc:
      "I design and build scalable systems, distributed data architectures, and automations to solve real-world problems. UTP career representative with leadership and freelance development experience.",
    hero_chip_cycle: "Eighth Semester · UTP",
    hero_chip_delegate: "Class Representative",
    hero_chip_data: "Distributed Database",
    hero_btn_projects: "View Projects",
    hero_btn_contact: "Contact",
    metric_projects: "Projects",
    metric_bilingual: "Bilingual",
    architecture_tag: "01 / Architecture",
    architecture_title: "Systems Architecture",
    architecture_paragraph_one:
      "I design and build end-to-end software solutions, from APIs and business logic to responsive web interfaces.",
    architecture_paragraph_two:
      "Academic experience with distributed databases, horizontal sharding, and concurrent transaction control.",
    stack_tag: "02 / Skills",
    stack_title: "Technical Stack",
    certifications_tag: "03 / Certifications",
    certifications_title: "Certifications",
    credly_link_text: "Verifiable credentials on Credly",
    credly_profile_title: "Open Jaren's public Credly profile",
    certification_issuer: "Cisco Networking Academy",
    events_tag: "04 / Participation",
    events_title: "Conferences & events",
    event_certificate: "Attendance certificate",
    event_context: "Ethical Hacking sessions",
    event_title: "Ethical Hacking Course: From 0 to Hacker Aplicaciones",
    event_date: "November 10, 2026",
    event_duration: "6 hours",
    event_open_certificate: "View certificate",
    event_certificate_title: "Open the Ethical Hacking course attendance certificate",
    projects_tag: "05 / Projects",
    projects_title: "Featured Projects",
    filter_all: "All",
    filter_fullstack: "Full-Stack",
    filter_databases: "Databases",
    filter_frontend: "Frontend",
    experience_tag: "06 / Career",
    experience_title: "Experience & Leadership",
    experience_one_title: "Class Representative",
    experience_one_label: "UTP · Academic",
    experience_one_description:
      "Coordinated communication between faculty and students, managed issues, and led teams.",
    experience_two_title: "Sales Advisor & Trainer",
    experience_two_label: "Coolbox",
    experience_two_description:
      "Provided technology advice, worked toward sales targets, and trained new staff.",
    contact_tag: "CONTACT",
    contact_title: "Contact",
    contact_description:
      "Available for new opportunities, collaborations, and development projects.",
    email_label: "Email address",
    whatsapp_contact_label: "Message me on WhatsApp",
    whatsapp_title: "Open WhatsApp chat",
    github_label: "View repositories",
    linkedin_label: "Professional profile",
    footer_copyright: "© 2026 Jaren Sullcapuma. All rights reserved.",
    footer_signature: "Designed and developed by Jaren Sullcapuma",
    more_projects_title: "Projects / View all",
    show_all_projects: "View all projects",
    show_featured_projects: "Show featured",
    project_details: "Explore project",
    project_modal_tag: "PROJECTS",
    project_preview_badge: "Illustrative preview",
    project_what: "What it is",
    project_challenge: "The non-obvious part",
    project_process: "How it was built",
    project_architecture: "Architecture",
    project_site: "View site",
    project_code: "View code",
    project_open_label: "Open project details",
    modal_close: "Close details",
    language_button: "Switch language to Spanish",
    page_title: "Jaren Sullcapuma | Systems Engineering & Full-Stack",
  },
};

let currentLanguage = "es";
let currentProjectFilter = "all";
let projectShowAll = false;

const prefersReducedMotion =
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!prefersReducedMotion) {
  document.body.classList.add("motion-ready");
}

const revealObserver =
  !prefersReducedMotion && "IntersectionObserver" in window
    ? new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -32px 0px" },
      )
    : null;

function revealOnScroll(elements) {
  elements.forEach((element) => {
    const siblings = element.parentElement.children;
    const position = Array.prototype.indexOf.call(siblings, element);
    element.style.setProperty(
      "--reveal-delay",
      `${Math.min(position, 4) * 80}ms`,
    );

    if (revealObserver) {
      revealObserver.observe(element);
    } else {
      element.classList.add("is-visible");
    }
  });
}

// 1. Renderizar Stack Técnico
const stackGrid = document.getElementById("stack-grid");
function renderStack() {
  if (!stackGrid) return;

  if (revealObserver) {
    stackGrid
      .querySelectorAll(".stack-card")
      .forEach((card) => revealObserver.unobserve(card));
  }

  stackGrid.innerHTML = STACK.map(
    (cat) => `
    <article class="terminal-card stack-card">
      <div class="stack-card-head">
        <i data-lucide="${cat.icon}" class="icon-md ${cat.color}"></i>
        <h3>${currentLanguage === "en" ? cat.titleEn || cat.title : cat.title}</h3>
      </div>
      <div class="stack-items">
        ${cat.items
          .map(
            (item, index) => {
              const mark = item.replace(/[^A-Za-z0-9+]/g, "").slice(0, 2);
              const logos = TECH_LOGOS[item] || [];
              const logoImages = TECH_LOGO_IMAGES[item] || [];
              return `
          <span class="tech-item">
            <span class="tech-logos" aria-hidden="true">
              ${logos.length || logoImages.length
                ? `${logos.map((logo) => `<i class="${logo}"></i>`).join("")}${logoImages.map(({ src, className = "" }) => `<img class="${className}" src="${src}" alt="">`).join("")}`
                : `<span class="tech-mark mark-${index % 6}">${mark}</span>`}
            </span>
            <small>${item}</small>
          </span>
        `;
            },
          )
          .join("")}
      </div>
    </article>
  `,
  ).join("");

  revealOnScroll(stackGrid.querySelectorAll(".stack-card"));

  if (window.lucide) {
    window.lucide.createIcons();
  }
}
renderStack();

// 2. Renderizar y filtrar Proyectos
const projectsGrid = document.getElementById("projects-grid");
const projectsLayout = document.getElementById("projects-layout");
const showAllProjectsButton = document.getElementById("show-all-projects");
const showFeaturedProjectsButton = document.getElementById("show-featured-projects");
const filterBtns = document.querySelectorAll(".filter-btn");

function renderProjectPreview(project, isDetail = false) {
  const projectTitle =
    currentLanguage === "en" ? project.titleEn : project.title;
  const previewBadge = isDetail
    ? UI_TEXT[currentLanguage].project_preview_badge
    : currentLanguage === "en"
      ? project.previewBadgeEn
      : project.previewBadge;
  const previewContent = {
    delivery: `
      <div class="preview-body project-preview-delivery">
        <div class="delivery-panel">
          <div class="delivery-nav"><strong>Bambino</strong><span>${currentLanguage === "en" ? "Menu" : "Menú"}</span><span>Delivery</span></div>
          <div class="delivery-map">
            <span class="delivery-zone"></span>
            <span class="delivery-road delivery-road-one"></span>
            <span class="delivery-road delivery-road-two"></span>
            <span class="delivery-pin"></span>
            <span class="delivery-location"></span>
            <span class="delivery-map-label">${currentLanguage === "en" ? "DELIVERY ZONE" : "ZONA DE REPARTO"}</span>
          </div>
          <div class="delivery-result"><i></i><span>${currentLanguage === "en" ? "Coverage available" : "Cobertura disponible"}</span></div>
        </div>
      </div>
    `,
    electrical: `
      <div class="preview-body project-preview-electrical">
        <div class="electrical-nav"><strong>ABC ELECTRICAL</strong><span>${currentLanguage === "en" ? "Services" : "Servicios"}</span><span>${currentLanguage === "en" ? "Contact" : "Contacto"}</span></div>
        <div class="electrical-hero">
          <small>${currentLanguage === "en" ? "RESIDENTIAL · COMMERCIAL" : "RESIDENCIAL · COMERCIAL"}</small>
          <strong>${currentLanguage === "en" ? "Powering your next project" : "Energía para tu próximo proyecto"}</strong>
          <span>${currentLanguage === "en" ? "Request a quote" : "Solicitar cotización"} <b>→</b></span>
        </div>
      </div>
    `,
    database: `
      <div class="preview-body project-preview-database">
        <div class="database-network-label">${currentLanguage === "en" ? "DOCKER NETWORK · PYTHON SERVICES" : "RED DOCKER · SERVICIOS PYTHON"}</div>
        <div class="database-nodes">
          <div class="database-node database-node-postgres"><strong>PostgreSQL</strong><small>${currentLanguage === "en" ? "SQL shard" : "Fragmento SQL"}</small></div>
          <span class="database-connector"></span>
          <div class="database-node database-node-mongo"><strong>MongoDB</strong><small>${currentLanguage === "en" ? "Document store" : "Almacén documental"}</small></div>
        </div>
        <div class="database-worker"><i></i> ${currentLanguage === "en" ? "Python worker" : "Proceso Python"} <span>${currentLanguage === "en" ? "transactions" : "transacciones"}</span></div>
      </div>
    `,
  }[project.preview];

  const fallbackPreview = `
    <div class="preview-body">
      <div class="preview-sidebar"><i></i><i></i><i></i><i></i></div>
      <div class="preview-content">
        <div class="preview-stats"><i></i><i></i><i></i></div>
        <div class="preview-data"><i></i><i></i><i></i><i></i><i></i></div>
        <div class="preview-chart"><i></i><i></i><i></i><i></i><i></i><i></i></div>
      </div>
    </div>
  `;

  return `
    <div class="project-thumbnail preview-${project.preview}${isDetail ? " project-thumbnail-detail" : ""}" aria-hidden="true">
      <span class="preview-badge">${previewBadge}</span>
      <div class="preview-frame">
        <div class="preview-toolbar"><i></i><i></i><i></i><span>${projectTitle}</span></div>
        ${previewContent || fallbackPreview}
      </div>
    </div>
  `;
}

function renderProjects(filter = currentProjectFilter) {
  if (!projectsGrid) return;
  const list =
    filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
  const isFeaturedView = filter === "all" && !projectShowAll;
  const visibleProjects = isFeaturedView ? list.slice(0, 4) : list;

  if (revealObserver) {
    projectsGrid
      .querySelectorAll(".project-card")
      .forEach((card) => revealObserver.unobserve(card));
  }

  projectsGrid.innerHTML = visibleProjects
    .map((project) => {
      const projectIndex = PROJECTS.indexOf(project);
      const projectTitle =
        currentLanguage === "en" ? project.titleEn : project.title;

      return `
    <a class="terminal-card project-card" href="#project-modal" data-project="${projectIndex}"
      aria-haspopup="dialog" aria-label="${UI_TEXT[currentLanguage].project_open_label}: ${projectTitle}">
      ${renderProjectPreview(project)}
      <div class="project-card-content">
        <h3>${currentLanguage === "en" ? project.titleEn : project.title}</h3>
        <p class="muted">${currentLanguage === "en" ? project.summaryEn : project.summary}</p>
        <div class="project-stack">
          ${project.stack.map((tech) => `<span class="project-tag">${tech}</span>`).join("")}
        </div>
      </div>
      <span class="project-link">
        ${UI_TEXT[currentLanguage].project_details} <span aria-hidden="true">→</span>
      </span>
    </a>
  `;
    })
    .join("");

  if (showAllProjectsButton) {
    showAllProjectsButton.setAttribute(
      "aria-expanded",
      String(projectShowAll),
    );
    showAllProjectsButton.classList.toggle("hidden", !isFeaturedView);
  }
  if (showFeaturedProjectsButton) {
    showFeaturedProjectsButton.classList.toggle(
      "hidden",
      filter === "all" && !projectShowAll,
    );
  }
  if (window.lucide) {
    window.lucide.createIcons();
  }
  revealOnScroll(projectsGrid.querySelectorAll(".project-card"));
}

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentProjectFilter = btn.dataset.filter;
    projectShowAll = currentProjectFilter !== "all";
    renderProjects();
  });
});

if (showAllProjectsButton) {
  showAllProjectsButton.addEventListener("click", () => {
    currentProjectFilter = "all";
    projectShowAll = true;
    filterBtns.forEach((btn) =>
      btn.classList.toggle("active", btn.dataset.filter === "all"),
    );
    renderProjects();
  });
}

if (showFeaturedProjectsButton) {
  showFeaturedProjectsButton.addEventListener("click", () => {
    currentProjectFilter = "all";
    projectShowAll = false;
    filterBtns.forEach((btn) =>
      btn.classList.toggle("active", btn.dataset.filter === "all"),
    );
    renderProjects();
  });
}

renderProjects();
revealOnScroll(document.querySelectorAll(".fade-in-up, .timeline-card"));

const projectModal = document.getElementById("project-modal");
const modalCard = projectModal && projectModal.querySelector(".modal-card");
let lastProjectTrigger = null;

function renderProjectDetailSection(key, index, items, sectionClass = "") {
  return `
    <section class="project-detail-section ${sectionClass}">
      <h3><span>${index}</span>${UI_TEXT[currentLanguage][key]}</h3>
      <ul>${items.map((item) => `<li>${item}</li>`).join("")}</ul>
    </section>
  `;
}

function closeProjectModal() {
  if (!projectModal || projectModal.classList.contains("hidden")) return;

  projectModal.classList.add("hidden");
  document.body.classList.remove("modal-open");
  if (lastProjectTrigger && lastProjectTrigger.isConnected) {
    lastProjectTrigger.focus();
  }
  lastProjectTrigger = null;
}

if (projectModal && modalCard && projectsLayout) {
  projectsLayout.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-project]");
    if (!trigger) return;
    event.preventDefault();

    const project = PROJECTS[Number(trigger.dataset.project)];
    if (!project) return;
    const projectTitle =
      currentLanguage === "en" ? project.titleEn : project.title;
    const projectSummary =
      currentLanguage === "en" ? project.summaryEn : project.summary;
    const details = project.details[currentLanguage];
    const actions = [
      project.siteUrl
        ? `<a class="project-action" href="${project.siteUrl}" target="_blank" rel="noopener noreferrer">${UI_TEXT[currentLanguage].project_site} <span aria-hidden="true">↗</span></a>`
        : "",
      project.repositoryUrl
        ? `<a class="project-action" href="${project.repositoryUrl}" target="_blank" rel="noopener noreferrer">${UI_TEXT[currentLanguage].project_code} <span aria-hidden="true">↗</span></a>`
        : "",
      `<button class="project-action" type="button" data-project-architecture>${UI_TEXT[currentLanguage].project_architecture} <span aria-hidden="true">↓</span></button>`,
    ]
      .filter(Boolean)
      .join("");

    modalCard.innerHTML = `
      <button class="modal-close" type="button" aria-label="${UI_TEXT[currentLanguage].modal_close}">
        <i data-lucide="x" class="icon-sm"></i>
      </button>
      <header class="project-detail-header">
        <p class="section-tag">${UI_TEXT[currentLanguage].project_modal_tag}</p>
        <h2 id="modal-title">${projectTitle}</h2>
        <p class="muted">${projectSummary}</p>
        <div class="project-stack">
          ${project.stack.map((tech) => `<span class="project-tag">${tech}</span>`).join("")}
        </div>
        <div class="project-actions">${actions}</div>
      </header>
      ${renderProjectPreview(project, true)}
      <div class="project-detail-sections">
        ${renderProjectDetailSection("project_what", "01", details.what)}
        ${renderProjectDetailSection("project_challenge", "02", details.notObvious)}
        ${renderProjectDetailSection("project_process", "03", details.process, "project-detail-process")}
      </div>
    `;
    lastProjectTrigger = trigger;
    projectModal.classList.remove("hidden");
    document.body.classList.add("modal-open");
    modalCard.scrollTop = 0;
    if (window.lucide) window.lucide.createIcons();
    modalCard.querySelector(".modal-close").focus();
  });

  projectModal.addEventListener("click", (event) => {
    if (event.target.closest("[data-project-architecture]")) {
      const processSection = modalCard.querySelector(".project-detail-process");
      if (processSection) {
        processSection.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "start",
        });
      }
      return;
    }

    if (event.target === projectModal || event.target.closest(".modal-close")) {
      closeProjectModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeProjectModal();
  });
}

const langToggle = document.getElementById("lang-toggle");
const langLabel = document.getElementById("lang-label");

function updateLanguage(language) {
  closeProjectModal();
  currentLanguage = language;
  const text = UI_TEXT[language];

  document.documentElement.lang = language;
  document.title = text.page_title;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (text[key]) element.textContent = text[key];
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const key = element.dataset.i18nPlaceholder;
    if (text[key]) element.setAttribute("placeholder", text[key]);
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    const key = element.dataset.i18nAriaLabel;
    if (text[key]) element.setAttribute("aria-label", text[key]);
  });

  document.querySelectorAll("[data-i18n-title]").forEach((element) => {
    const key = element.dataset.i18nTitle;
    if (text[key]) element.setAttribute("title", text[key]);
  });

  langLabel.textContent = "[ES/EN]";
  langToggle.setAttribute("aria-label", text.language_button);
  langToggle.setAttribute("aria-pressed", String(language === "en"));

  renderStack();
  renderProjects(currentProjectFilter);

  if (window.lucide) window.lucide.createIcons();
}

if (langToggle) {
  langToggle.addEventListener("click", () => {
    updateLanguage(currentLanguage === "es" ? "en" : "es");
  });
}

// 3. Menú móvil
const menuBtn = document.getElementById("mobile-menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
if (menuBtn && mobileMenu) {
  menuBtn.addEventListener("click", () =>
    mobileMenu.classList.toggle("hidden"),
  );
  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => mobileMenu.classList.add("hidden"));
  });
}

// 4. Inicializar íconos Lucide
if (window.lucide) {
  window.lucide.createIcons();
}

updateLanguage(currentLanguage);
