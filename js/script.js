/* ==========================================================================
   Agustín Martínez — portfolio behaviour
   Vanilla JS, no dependencies. Each concern is initialised on its own so a
   missing element never stops the rest of the page from working.
   ========================================================================== */
(function () {
  "use strict";

  /* ------------------------------------------------------------------
     Translations
     Every user-facing string lives here. Keys map to data-i18n
     attributes in the markup.
     ------------------------------------------------------------------ */
  var I18N = {
    en: {
      "doc.title": "Agustín Martínez | Backend & Full Stack Developer",
      "meta.description": "Backend and Full Stack Developer from Argentina building secure web applications with Java, Spring Boot, Node.js, NestJS, Next.js, TypeScript and PostgreSQL.",

      "a11y.skip": "Skip to main content",
      "a11y.langGroup": "Language",
      "a11y.themeToLight": "Switch to light theme",
      "a11y.themeToDark": "Switch to dark theme",
      "a11y.menuOpen": "Open menu",
      "a11y.menuClose": "Close menu",
      "a11y.profiles": "Professional profiles",
      "a11y.backToTop": "Back to top",

      "nav.home": "Home",
      "nav.about": "About",
      "nav.experience": "Experience",
      "nav.projects": "Projects",
      "nav.skills": "Skills",
      "nav.contact": "Contact",

      "hero.eyebrow": "Open to backend & full stack roles",
      "hero.role": "Backend & Full Stack Developer",
      "hero.lead": "I build and deploy web applications end to end — REST APIs, JWT authentication, role-based permissions, relational databases and automated test suites, running in production.",
      "hero.location": "Mar del Plata, Argentina",
      "hero.ctaProjects": "View projects",
      "hero.ctaResume": "View resume",
      "hero.email": "Email",
      "hero.photoAlt": "Portrait of Agustín Martínez",
      "resume.file": "documents/Agustin-Martinez-CV.pdf",

      "about.kicker": "About",
      "about.title": "Who I am",
      "about.p1": "I'm a backend and full stack developer based in Mar del Plata, Argentina. I build and deploy web applications end to end. I studied Programming at Universidad Tecnológica Nacional (UTN), where I also taught Programming and Operating Systems.",
      "about.p2": "I built LEXEL, a retail management platform used every day by a phone parts business with two stores, with Next.js, TypeScript and PostgreSQL and a built-in AI assistant. I also built DondeEntreno, a platform running in production with Java and Spring Boot and more than 800 automated tests, and I'm currently building HelpDesk AI with Node.js, NestJS and RabbitMQ.",
      "about.p3": "Teaching shaped how I work: I break complex problems into clear steps, document the decisions behind them and explain technical trade-offs so a team can follow the reasoning. I'm looking to join a team where I can keep growing and contribute solid technical judgement.",
      "about.factRole": "Role",
      "about.factRoleValue": "Backend & Full Stack Developer",
      "about.factLocation": "Location",
      "about.factLocationValue": "Mar del Plata, Buenos Aires, Argentina",
      "about.factEducation": "Education",
      "about.factEducationValue": "University Technical Degree in Programming — UTN",
      "about.factTeaching": "Teaching",
      "about.factTeachingValue": "Programming and Operating Systems — UTN, 2025",
      "about.factFocus": "Main focus",
      "about.factLanguages": "Languages",
      "about.factLanguagesValue": "Spanish (native) · English (full professional)",

      "exp.kicker": "Experience",
      "exp.title": "What I've been working on",
      "exp.lexel.role": "Full Stack Developer (Freelance)",
      "exp.lexel.org": "LEXEL — Mar del Plata, Argentina",
      "exp.lexel.period": "July 2026 — Present",
      "exp.lexel.summary": "I designed and built the platform that runs a phone parts and accessories business with two stores. It replaces separate tools with one system, and it is live and in use.",
      "exp.lexel.b1": "Gathered requirements directly with the owner and turned them into features, a data model and delivery stages.",
      "exp.lexel.b2": "Built per-store inventory, the point-of-sale module, and barcode and QR label printing.",
      "exp.lexel.b3": "Built an AI assistant for customers and staff, and automated daily sales summaries and new-order alerts by email.",
      "exp.job1.role": "Independent Software Development",
      "exp.job1.org": "Self-directed products",
      "exp.job1.period": "2026 — Present",
      "exp.job1.summary": "I design, build and deploy my own web products from requirements through to production, handling both sides of the stack.",
      "exp.job1.b1": "Turn product ideas into defined features, data models and delivery stages.",
      "exp.job1.b2": "Build REST APIs with DTOs, input validation and structured error handling.",
      "exp.job1.b3": "Implement authentication and role-based authorization.",
      "exp.job1.b4": "Model relational schemas and work with PostgreSQL.",
      "exp.job1.b5": "Cover critical flows with unit and integration test suites.",
      "exp.job1.b6": "Deploy frontend, backend and database to managed cloud platforms.",
      "exp.job1.b7": "Document APIs and technical decisions, and work day to day with Git and GitHub.",
      "exp.job2.role": "University Lecturer in Programming and Systems",
      "exp.job2.org": "Universidad Tecnológica Nacional — Mar del Plata, Argentina",
      "exp.job2.period": "February 2025 — November 2025",
      "exp.job2.summary": "I taught programming and operating systems, covering both theory and practical classes.",
      "exp.job2.b1": "Taught and supported students in C programming, Computer Architecture and Operating Systems.",
      "exp.job2.b2": "Covered processes, threads, concurrency, semaphores and scheduling.",
      "exp.job2.b3": "Prepared course material, exercises, assessments and tutorials.",
      "exp.job2.b4": "Explained technical concepts and mentored students through academic projects.",
      "exp.job3.role": "Freelance Programming Tutor",
      "exp.job3.org": "Independent instructor",
      "exp.job3.period": "2023 — Present",
      "exp.job3.b1": "One-to-one programming classes and exam preparation.",
      "exp.job3.b2": "Guidance on problem solving and academic projects.",

      "edu.title": "Education & certifications",
      "edu.degree": "University Technical Degree in Programming",
      "edu.course": "Spring Boot course",
      "edu.courseDate": "March 2025",

      "projects.kicker": "Projects",
      "projects.title": "Featured work",
      "projects.lead": "Products I designed and built. Each entry states its actual stage — running in production, or still in development.",
      "projects.status.live": "In production",
      "projects.status.dev": "In development",
      "projects.featuresLabel": "Key features",
      "projects.scopeLabel": "Scope so far",
      "projects.roleLabel": "My role & technical decisions",
      "projects.techLabel": "Technologies used",
      "projects.visitSite": "Visit site",
      "projects.tryDemo": "Try the demo",
      "projects.viewCode": "View code",
      "projects.alsoTitle": "Also worth a look",
      "projects.lx.type": "Retail management platform and online catalog · Client project",
      "projects.lx.period": "July 2026 — Present",
      "projects.lx.problem": "A phone parts business with two stores was working with separate tools for stock, sales and repairs. LEXEL puts everything in one system, and the public catalog reads from the same database the staff uses.",
      "projects.lx.f1": "Inventory per store, with physical, reserved and available stock.",
      "projects.lx.f2": "Point of sale, plus barcode and QR label printing.",
      "projects.lx.f3": "Custom roles and permissions for each employee and store.",
      "projects.lx.f4": "Public catalog with search, cart, wholesale enquiries and online repair tracking.",
      "projects.lx.f5": "Lexi, an AI assistant for customers and staff built on Google Gemini.",
      "projects.lx.role": "I designed and built it on my own, working directly with the owner. Sales and reservations run inside PostgreSQL transactions that lock the stock rows, so two cashiers can't sell the same last unit, and idempotency keys make retries safe. Lexi answers product questions from the database without calling the model, so it can't invent a price.",
      "projects.lx.note": "The code is private because it belongs to a business in operation.",
      "projects.lx.visitAria": "Visit site — LEXEL",

      "projects.de.type": "Full stack web platform · Deployed",
      "projects.de.period": "June 2026 — Present",
      "projects.de.problem": "Finding sports activities in a given city usually means digging through scattered social media pages. DondeEntreno brings discovery, publication and administration of sports activities into one place, organised by city.",
      "projects.de.f1": "An illustrated map of the coast shows which neighbourhoods have classes in the morning, afternoon or evening.",
      "projects.de.f2": "Separate permissions for users, publishers and administrators.",
      "projects.de.f3": "New activities go through a request, review and approval flow before they are published.",
      "projects.de.f4": "Dondi, an assistant that answers with the classes, times and prices in the catalog.",
      "projects.de.f5": "More than 800 automated tests run on every push, including integration tests against a real PostgreSQL database.",
      "projects.de.role": "I built and deployed the whole product: a REST API in Spring Boot over PostgreSQL, with JWT authentication and role-based permissions, and a Next.js frontend in TypeScript. The API sleeps on its free hosting plan, so public pages are served from a cache that refreshes in the background and open without waiting for it. The repository explains each decision and what it costs.",
      "projects.de.note": "The clubs, classes and prices on the site are sample data.",
      "projects.de.shot1": "DondeEntreno home page: the Mar del Plata coast with a pin on each neighbourhood that has classes",
      "projects.de.shot2": "DondeEntreno search page: beach tents above the search box and filters",
      /* Accessible names start with the visible label so voice control still
         matches what the user reads (WCAG 2.5.3). */
      "projects.de.visitAria": "Visit site — DondeEntreno",
      "projects.de.codeAria": "View code — DondeEntreno",
      "projects.hd.demoAria": "Try the demo — HelpDesk AI",
      "projects.hd.codeAria": "View code — HelpDesk AI",
      "projects.oc.demoAria": "Try the demo — OficiosCerca",
      "projects.oc.codeAria": "View code — OficiosCerca",
      "projects.portfolio.codeAria": "View code — this portfolio",

      "projects.hd.shot1": "HelpDesk AI home page: a yellow page with three ways into the demo and paper notes taped below",
      "projects.hd.shot2": "HelpDesk AI daily screen: requests that still need a decision",
      "projects.hd.type": "Help desk for shops with several branches · Independent project",
      "projects.hd.period": "July 2026 — Present",
      "projects.hd.problem": "In a shop with several branches, problems get reported on paper notes, in calls and in lost messages. HelpDesk AI puts each one in one place: where it happens, who has it and how it ends.",
      "projects.hd.f1": "A demo that opens in the browser, with no sign-up: be the owner, support or the till.",
      "projects.hd.f2": "A daily screen with what needs a decision, what has had no news for a day and who has what.",
      "projects.hd.f3": "A notice when a similar request is already open.",
      "projects.hd.f4": "Helpi, an AI helper that sums up a request, suggests its category and priority, and drafts a reply. A person applies each suggestion.",
      "projects.hd.f5": "Ten NestJS applications: commands over HTTP, events through RabbitMQ, and a PostgreSQL database per service.",
      "projects.hd.f6": "More than 1,400 automated tests, plus integration tests against real PostgreSQL and RabbitMQ.",
      "projects.hd.role": "I'm designing and building it on my own. The AI provider sits behind an interface: tests run without a key, Google Gemini gives the real answers, and each answer is checked before it is saved. The full platform needs more memory than free hosting gives, so the demo runs the same interface with sample data in the browser. The repository explains each decision and what it costs.",
      "projects.hd.note": "The demo uses sample data and Helpi's answers there are written in advance. The full platform runs locally.",

      "projects.oc.shot1": "OficiosCerca home page: a search box and a painted electrician sign on a green gate",
      "projects.oc.shot2": "OficiosCerca comparison: a tradesperson's sign with the price, date and what it includes",
      "projects.oc.type": "Marketplace for local trades · Independent project",
      "projects.oc.period": "July 2026 — Present",
      "projects.oc.problem": "When something breaks at home, you ask around for a name, wait for an answer and never know what is a fair price. In OficiosCerca you describe the job once, up to three tradespeople send their price, and you choose by comparing.",
      "projects.oc.f1": "A demo with no sign-up: enter as the customer, the tradesperson or the owner.",
      "projects.oc.f2": "One request to up to three tradespeople, with prices, dates and what each one includes on a single screen.",
      "projects.oc.f3": "Every tradesperson gets their own painted sign, drawn from their name and trade, and can print it with a QR code that opens their profile.",
      "projects.oc.f4": "Messages, job status, and a review when the work is done.",
      "projects.oc.f5": "A daily screen for the owner: who to verify, which reports to settle and which customers are still waiting.",
      "projects.oc.f6": "More than 220 automated tests, many against a real PostgreSQL database, plus eight journeys through the site in a browser.",
      "projects.oc.role": "I'm designing and building it on my own. Permissions live inside each database query, so asking for someone else's request answers \"not found\" instead of confirming it exists. A customer's approximate address is only seen by the tradespeople they asked. Accepting a quote is a single transaction, so a double click can't accept it twice. The repository explains each decision.",
      "projects.oc.note": "The people, prices and reviews in the demo are made up, and the data resets itself.",

      "projects.portfolio.title": "This portfolio",
      "projects.portfolio.desc": "Static site built without a framework or build step: semantic HTML, modern CSS, modular JavaScript, a bilingual interface, light and dark themes and an accessible responsive layout. Published with GitHub Pages.",
      "projects.hotel.title": "Hotel Management Application",
      "projects.hotel.desc": "Academic project from my degree: a system in Java for managing hotel rooms, reservations and guest check-in and check-out, used to practise object-oriented design. Kept here as coursework — there is no public repository or demo for it.",
      "projects.hotel.note": "Academic coursework · No public code or demo",

      "skills.kicker": "Skills",
      "skills.title": "Technologies & practices",
      "skills.backend": "Backend",
      "skills.frontend": "Frontend",
      "skills.data": "Databases & messaging",
      "skills.architecture": "Architecture & security",
      "skills.testing": "Testing & quality",
      "skills.infra": "Infrastructure & tools",
      "skills.responsive": "Responsive design",
      "skills.authn": "Authentication",
      "skills.rbac": "Role-based authorization",
      "skills.async": "Asynchronous communication",
      "skills.unitTesting": "Unit testing",
      "skills.integrationTesting": "Integration testing",
      "skills.ai.title": "AI-assisted development",
      "skills.ai.p1": "Claude Code and OpenAI Codex are part of my daily workflow. I use them to speed up analysis, refactoring and debugging, and to explore alternatives, draft implementations, review code, spot risks, write documentation and propose tests.",
      "skills.ai.p2": "I define the requirements, make the design decisions, review every change, validate the results, run the tests and fix what breaks. The technical responsibility for the solution stays with me.",

      "approach.kicker": "Approach",
      "approach.title": "How I work",
      "approach.a1.t": "Understand the problem",
      "approach.a1.d": "Before writing code I get clear on what the product needs to do and for whom.",
      "approach.a2.t": "Split the work into stages",
      "approach.a2.d": "Large features get broken into steps that can be finished, tested and reviewed on their own.",
      "approach.a3.t": "Design before implementing",
      "approach.a3.d": "Data model and API contracts come first, so the implementation has something to follow.",
      "approach.a4.t": "Security and data privacy",
      "approach.a4.d": "Access rules and protection of personal data are part of the design, not bolted on later.",
      "approach.a5.t": "Test and review",
      "approach.a5.d": "Automated tests cover the critical flows, and I read back every change before it ships.",
      "approach.a6.t": "Document and iterate",
      "approach.a6.d": "Decisions and APIs get written down, then improved as the product grows.",

      "resume.title": "Resume",
      "resume.lead": "A two-page summary of my experience, projects, education and technical skills.",
      "resume.view": "View resume",
      "resume.download": "Download PDF",

      "contact.kicker": "Contact",
      "contact.title": "Get in touch",
      "contact.lead": "Open to backend and full stack roles. The quickest way to reach me is email or LinkedIn.",
      "contact.email": "Email",
      "contact.sendEmail": "Send email",
      "contact.copy": "Copy",
      "contact.copied": "Email copied to clipboard.",
      "contact.copyFailed": "Couldn't copy automatically — please select the address manually.",
      "contact.connect": "Connect",
      "contact.seeRepos": "See repositories",

      "footer.rights": "All rights reserved.",
      "footer.built": "Built with HTML, CSS and JavaScript. Published on GitHub Pages."
    },

    es: {
      "doc.title": "Agustín Martínez | Desarrollador Backend y Full Stack",
      "meta.description": "Desarrollador Backend y Full Stack de Argentina. Construyo aplicaciones web seguras con Java, Spring Boot, Node.js, NestJS, Next.js, TypeScript y PostgreSQL.",

      "a11y.skip": "Ir al contenido principal",
      "a11y.langGroup": "Idioma",
      "a11y.themeToLight": "Cambiar a tema claro",
      "a11y.themeToDark": "Cambiar a tema oscuro",
      "a11y.menuOpen": "Abrir menú",
      "a11y.menuClose": "Cerrar menú",
      "a11y.profiles": "Perfiles profesionales",
      "a11y.backToTop": "Volver arriba",

      "nav.home": "Inicio",
      "nav.about": "Sobre mí",
      "nav.experience": "Experiencia",
      "nav.projects": "Proyectos",
      "nav.skills": "Tecnologías",
      "nav.contact": "Contacto",

      "hero.eyebrow": "Disponible para roles backend y full stack",
      "hero.role": "Desarrollador Backend y Full Stack",
      "hero.lead": "Construyo y despliego aplicaciones web de punta a punta: APIs REST, autenticación JWT, permisos por roles, bases de datos relacionales y suites de pruebas automatizadas, funcionando en producción.",
      "hero.location": "Mar del Plata, Argentina",
      "hero.ctaProjects": "Ver proyectos",
      "hero.ctaResume": "Ver CV",
      "hero.email": "Correo",
      "hero.photoAlt": "Retrato de Agustín Martínez",
      "resume.file": "documents/Agustin-Martinez-CV-ES.pdf",

      "about.kicker": "Sobre mí",
      "about.title": "Quién soy",
      "about.p1": "Soy desarrollador backend y full stack, radicado en Mar del Plata, Argentina. Construyo y despliego aplicaciones web de punta a punta. Estudié Programación en la Universidad Tecnológica Nacional (UTN), donde también fui docente de Programación y Sistemas Operativos.",
      "about.p2": "Desarrollé LEXEL, una plataforma de gestión comercial que usa todos los días un negocio de repuestos de celulares con dos sucursales, con Next.js, TypeScript y PostgreSQL y un asistente de IA integrado. También desarrollé DondeEntreno, una plataforma en producción con Java y Spring Boot y más de 800 pruebas automatizadas, y actualmente desarrollo HelpDesk AI con Node.js, NestJS y RabbitMQ.",
      "about.p3": "La docencia definió mi forma de trabajar: divido los problemas complejos en pasos claros, documento las decisiones que hay detrás y explico las alternativas técnicas para que un equipo pueda seguir el razonamiento. Busco sumarme a un equipo donde pueda seguir creciendo y aportar criterio técnico.",
      "about.factRole": "Rol",
      "about.factRoleValue": "Desarrollador Backend y Full Stack",
      "about.factLocation": "Ubicación",
      "about.factLocationValue": "Mar del Plata, Buenos Aires, Argentina",
      "about.factEducation": "Formación",
      "about.factEducationValue": "Tecnicatura Universitaria en Programación — UTN",
      "about.factTeaching": "Docencia",
      "about.factTeachingValue": "Programación y Sistemas Operativos — UTN, 2025",
      "about.factFocus": "Foco principal",
      "about.factLanguages": "Idiomas",
      "about.factLanguagesValue": "Español (nativo) · Inglés (profesional completo)",

      "exp.kicker": "Experiencia",
      "exp.title": "En qué vengo trabajando",
      "exp.lexel.role": "Desarrollador Full Stack (Freelance)",
      "exp.lexel.org": "LEXEL — Mar del Plata, Argentina",
      "exp.lexel.period": "Julio 2026 — Actualidad",
      "exp.lexel.summary": "Diseñé y desarrollé la plataforma con la que trabaja un negocio de repuestos y accesorios de celulares con dos sucursales. Reemplaza herramientas separadas por un único sistema, y está publicada y en uso.",
      "exp.lexel.b1": "Relevé los requerimientos con el dueño y los convertí en funcionalidades, modelo de datos y etapas de entrega.",
      "exp.lexel.b2": "Desarrollé el inventario por sucursal, el módulo de caja y la impresión de etiquetas con código de barras y QR.",
      "exp.lexel.b3": "Desarrollé un asistente de IA para clientes y empleados, y automaticé el resumen diario de ventas y los avisos de pedidos nuevos por email.",
      "exp.job1.role": "Desarrollo de software independiente",
      "exp.job1.org": "Productos propios",
      "exp.job1.period": "2026 — Actualidad",
      "exp.job1.summary": "Diseño, construyo y despliego mis propios productos web, desde los requisitos hasta producción, cubriendo ambos lados del stack.",
      "exp.job1.b1": "Convierto ideas de producto en funcionalidades definidas, modelos de datos y etapas de entrega.",
      "exp.job1.b2": "Desarrollo APIs REST con DTOs, validación de entrada y manejo estructurado de errores.",
      "exp.job1.b3": "Implemento autenticación y autorización basada en roles.",
      "exp.job1.b4": "Modelo esquemas relacionales y trabajo con PostgreSQL.",
      "exp.job1.b5": "Cubro los flujos críticos con suites de pruebas unitarias y de integración.",
      "exp.job1.b6": "Despliego frontend, backend y base de datos en plataformas cloud administradas.",
      "exp.job1.b7": "Documento APIs y decisiones técnicas, y trabajo a diario con Git y GitHub.",
      "exp.job2.role": "Docente universitario de Programación y Sistemas",
      "exp.job2.org": "Universidad Tecnológica Nacional — Mar del Plata, Argentina",
      "exp.job2.period": "Febrero 2025 — Noviembre 2025",
      "exp.job2.summary": "Di clases de programación y sistemas operativos, cubriendo tanto la teoría como la práctica.",
      "exp.job2.b1": "Dictado y acompañamiento académico en Programación en C, Arquitectura y Sistemas Operativos.",
      "exp.job2.b2": "Enseñanza de procesos, hilos, concurrencia, semáforos y planificación.",
      "exp.job2.b3": "Preparación de materiales, ejercicios, evaluaciones y tutorías.",
      "exp.job2.b4": "Explicación de conceptos técnicos y acompañamiento de proyectos académicos.",
      "exp.job3.role": "Tutor de programación freelance",
      "exp.job3.org": "Instructor independiente",
      "exp.job3.period": "2023 — Actualidad",
      "exp.job3.b1": "Clases individuales de programación y preparación para exámenes.",
      "exp.job3.b2": "Orientación en resolución de problemas y proyectos académicos.",

      "edu.title": "Educación y certificaciones",
      "edu.degree": "Tecnicatura Universitaria en Programación",
      "edu.course": "Curso de Spring Boot",
      "edu.courseDate": "Marzo de 2025",

      "projects.kicker": "Proyectos",
      "projects.title": "Trabajos destacados",
      "projects.lead": "Productos que diseñé y construí. Cada uno indica su estado real: en producción o todavía en desarrollo.",
      "projects.status.live": "En producción",
      "projects.status.dev": "En desarrollo",
      "projects.featuresLabel": "Funcionalidades principales",
      "projects.scopeLabel": "Alcance actual",
      "projects.roleLabel": "Mi participación y decisiones técnicas",
      "projects.techLabel": "Tecnologías utilizadas",
      "projects.visitSite": "Visitar sitio",
      "projects.tryDemo": "Probar la demo",
      "projects.viewCode": "Ver código",
      "projects.alsoTitle": "También puede interesarte",
      "projects.lx.type": "Plataforma de gestión comercial y catálogo online · Proyecto para un cliente",
      "projects.lx.period": "Julio 2026 — Actualidad",
      "projects.lx.problem": "Un negocio de repuestos de celulares con dos sucursales usaba herramientas separadas para el stock, las ventas y las reparaciones. LEXEL reúne todo en un solo sistema, y el catálogo público lee la misma base de datos que usan los empleados.",
      "projects.lx.f1": "Inventario por sucursal, con stock físico, reservado y disponible.",
      "projects.lx.f2": "Caja e impresión de etiquetas con código de barras y QR.",
      "projects.lx.f3": "Roles y permisos personalizados por empleado y sucursal.",
      "projects.lx.f4": "Catálogo público con búsqueda, carrito, consultas mayoristas y seguimiento de reparaciones.",
      "projects.lx.f5": "Lexi, un asistente de IA para clientes y empleados con Google Gemini.",
      "projects.lx.role": "Lo diseñé y desarrollé por mi cuenta, trabajando directo con el dueño. Las ventas y las reservas corren en transacciones de PostgreSQL que bloquean las filas de stock, para que dos cajeros no vendan la misma última unidad, y las claves de idempotencia hacen seguros los reintentos. Lexi responde las consultas de productos desde la base de datos, sin llamar al modelo, para que no pueda inventar un precio.",
      "projects.lx.note": "El código es privado porque pertenece a un negocio en funcionamiento.",
      "projects.lx.visitAria": "Visitar sitio — LEXEL",

      "projects.de.type": "Plataforma web full stack · Desplegada",
      "projects.de.period": "Junio 2026 — Actualidad",
      "projects.de.problem": "Encontrar actividades deportivas en una ciudad suele implicar rastrear páginas de redes sociales dispersas. DondeEntreno reúne el descubrimiento, la publicación y la administración de actividades deportivas en un solo lugar, organizado por ciudad.",
      "projects.de.f1": "Un mapa ilustrado de la costa muestra en qué barrios hay clases a la mañana, a la tarde o a la noche.",
      "projects.de.f2": "Permisos separados para usuarios, publicadores y administradores.",
      "projects.de.f3": "Las actividades nuevas pasan por solicitud, revisión y aprobación antes de publicarse.",
      "projects.de.f4": "Dondi, un asistente que responde con las clases, los horarios y los precios del catálogo.",
      "projects.de.f5": "Más de 800 pruebas automatizadas que corren en cada cambio, incluidas las de integración con una base PostgreSQL real.",
      "projects.de.role": "Construí y desplegué el producto completo: una API REST en Spring Boot sobre PostgreSQL, con autenticación JWT y permisos por roles, y un frontend en Next.js con TypeScript. La API se duerme en su plan gratuito, así que las páginas públicas salen de una caché que se renueva por detrás y abren sin esperarla. El repositorio explica cada decisión y lo que cuesta.",
      "projects.de.note": "Los clubes, las clases y los precios del sitio son datos de ejemplo.",
      "projects.de.shot1": "Inicio de DondeEntreno: la costa de Mar del Plata con un pin en cada barrio que tiene clases",
      "projects.de.shot2": "Búsqueda de DondeEntreno: carpas de playa sobre el buscador y los filtros",
      "projects.de.visitAria": "Visitar sitio — DondeEntreno",
      "projects.de.codeAria": "Ver código — DondeEntreno",
      "projects.hd.demoAria": "Probar la demo — HelpDesk AI",
      "projects.hd.codeAria": "Ver código — HelpDesk AI",
      "projects.oc.demoAria": "Probar la demo — OficiosCerca",
      "projects.oc.codeAria": "Ver código — OficiosCerca",
      "projects.portfolio.codeAria": "Ver código — este portfolio",

      "projects.hd.shot1": "Portada de HelpDesk AI: página amarilla con tres entradas a la demo y papelitos pegados abajo",
      "projects.hd.shot2": "Pantalla Hoy de HelpDesk AI: los pedidos que falta decidir",
      "projects.hd.type": "Mesa de ayuda para comercios con varias sucursales · Proyecto independiente",
      "projects.hd.period": "Julio 2026 — Actualidad",
      "projects.hd.problem": "En un comercio con varias sucursales, los problemas se avisan con papelitos, llamados y mensajes que se pierden. HelpDesk AI pone cada uno en un solo lugar: dónde pasa, quién lo tiene y cómo termina.",
      "projects.hd.f1": "Una demo que se abre en el navegador, sin registro: podés ser la dueña, soporte o la caja.",
      "projects.hd.f2": "Una pantalla del día con lo que falta decidir, lo que lleva un día sin novedades y quién tiene qué.",
      "projects.hd.f3": "Un aviso cuando ya hay un pedido parecido abierto.",
      "projects.hd.f4": "Helpi, una ayuda con IA que resume el pedido, sugiere categoría y prioridad, y prepara una respuesta. Una persona aplica cada sugerencia.",
      "projects.hd.f5": "Diez aplicaciones en NestJS: órdenes por HTTP, eventos por RabbitMQ y una base PostgreSQL por servicio.",
      "projects.hd.f6": "Más de 1.400 pruebas automatizadas, además de las de integración con PostgreSQL y RabbitMQ reales.",
      "projects.hd.role": "Lo diseño y lo construyo por mi cuenta. El proveedor de IA está detrás de una interfaz: las pruebas corren sin clave, Google Gemini da las respuestas reales y cada una se valida antes de guardarse. La plataforma completa necesita más memoria que la que da un hosting gratuito, así que la demo usa la misma interfaz con datos de ejemplo en el navegador. El repositorio explica cada decisión y lo que cuesta.",
      "projects.hd.note": "La demo usa datos de ejemplo y ahí las respuestas de Helpi ya están escritas. La plataforma completa corre en local.",

      "projects.oc.shot1": "Portada de OficiosCerca: el buscador y el cartel pintado de un electricista sobre un portón verde",
      "projects.oc.shot2": "Comparación en OficiosCerca: el cartel de un profesional con su precio, la fecha y lo que incluye",
      "projects.oc.type": "Marketplace de oficios · Proyecto independiente",
      "projects.oc.period": "Julio 2026 — Actualidad",
      "projects.oc.problem": "Cuando algo se rompe en casa, pedís un nombre, esperás que te contesten y no sabés cuánto debería costar. En OficiosCerca contás el trabajo una vez, hasta tres profesionales te pasan su precio y elegís comparando.",
      "projects.oc.f1": "Una demo sin registro: podés entrar como cliente, profesional o dueño.",
      "projects.oc.f2": "Un pedido a hasta tres profesionales, con el precio, la fecha y lo que incluye cada uno en una sola pantalla.",
      "projects.oc.f3": "Cada profesional tiene su cartel pintado, que se dibuja con su nombre y su oficio, y puede imprimirlo con un QR que abre su perfil.",
      "projects.oc.f4": "Mensajes, estado del trabajo y una reseña al terminar.",
      "projects.oc.f5": "Una pantalla del día para el dueño: a quién verificar, qué reportes resolver y qué clientes siguen esperando.",
      "projects.oc.f6": "Más de 220 pruebas automatizadas, muchas contra una base PostgreSQL real, y ocho recorridos por el sitio en un navegador.",
      "projects.oc.role": "Lo diseño y lo construyo por mi cuenta. Los permisos están dentro de cada consulta a la base: si alguien pide un pedido ajeno, la respuesta es \"no existe\", sin confirmar que está. La dirección aproximada del cliente solo la ven los profesionales a los que les pidió precio. Aceptar un presupuesto es una sola transacción, así que un doble clic no lo acepta dos veces. El repositorio explica cada decisión.",
      "projects.oc.note": "La gente, los precios y las reseñas de la demo son inventados, y los datos se renuevan solos.",

      "projects.portfolio.title": "Este portfolio",
      "projects.portfolio.desc": "Sitio estático construido sin framework ni proceso de build: HTML semántico, CSS moderno, JavaScript modular, interfaz bilingüe, temas claro y oscuro y un layout responsive accesible. Publicado con GitHub Pages.",
      "projects.hotel.title": "Aplicación de gestión hotelera",
      "projects.hotel.desc": "Proyecto académico de la carrera: un sistema en Java para gestionar habitaciones, reservas y el check-in y check-out de huéspedes, usado para practicar diseño orientado a objetos. Se mantiene aquí como trabajo académico: no tiene repositorio público ni demo.",
      "projects.hotel.note": "Trabajo académico · Sin código público ni demo",

      "skills.kicker": "Tecnologías",
      "skills.title": "Tecnologías y prácticas",
      "skills.backend": "Backend",
      "skills.frontend": "Frontend",
      "skills.data": "Bases de datos y mensajería",
      "skills.architecture": "Arquitectura y seguridad",
      "skills.testing": "Testing y calidad",
      "skills.infra": "Infraestructura y herramientas",
      "skills.responsive": "Diseño responsive",
      "skills.authn": "Autenticación",
      "skills.rbac": "Autorización por roles",
      "skills.async": "Comunicación asíncrona",
      "skills.unitTesting": "Pruebas unitarias",
      "skills.integrationTesting": "Pruebas de integración",
      "skills.ai.title": "Desarrollo asistido por IA",
      "skills.ai.p1": "Claude Code y OpenAI Codex forman parte de mi trabajo diario. Los uso para acelerar el análisis, la refactorización y la resolución de errores, y también para explorar alternativas, generar borradores de implementación, revisar código, detectar riesgos, escribir documentación y proponer tests.",
      "skills.ai.p2": "Yo defino los requisitos, tomo las decisiones de diseño, reviso cada cambio, valido los resultados, ejecuto las pruebas y corrijo lo que falla. La responsabilidad técnica sobre la solución sigue siendo mía.",

      "approach.kicker": "Método",
      "approach.title": "Cómo trabajo",
      "approach.a1.t": "Entender el problema",
      "approach.a1.d": "Antes de escribir código me aseguro de tener claro qué debe hacer el producto y para quién.",
      "approach.a2.t": "Dividir el trabajo en etapas",
      "approach.a2.d": "Las funcionalidades grandes se dividen en pasos que se puedan terminar, probar y revisar por separado.",
      "approach.a3.t": "Diseñar antes de implementar",
      "approach.a3.d": "El modelo de datos y los contratos de la API van primero, para que la implementación tenga una guía.",
      "approach.a4.t": "Seguridad y privacidad de los datos",
      "approach.a4.d": "Las reglas de acceso y la protección de los datos personales son parte del diseño, no algo agregado después.",
      "approach.a5.t": "Probar y revisar",
      "approach.a5.d": "Los tests automatizados cubren los flujos críticos, y reviso cada cambio antes de publicarlo.",
      "approach.a6.t": "Documentar e iterar",
      "approach.a6.d": "Las decisiones y las APIs quedan escritas, y se mejoran a medida que el producto crece.",

      "resume.title": "Currículum",
      "resume.lead": "Un resumen de dos páginas con mi experiencia, proyectos, formación y habilidades técnicas.",
      "resume.view": "Ver CV",
      "resume.download": "Descargar PDF",

      "contact.kicker": "Contacto",
      "contact.title": "Hablemos",
      "contact.lead": "Disponible para roles backend y full stack. La forma más rápida de contactarme es por correo o LinkedIn.",
      "contact.email": "Correo",
      "contact.sendEmail": "Enviar correo",
      "contact.copy": "Copiar",
      "contact.copied": "Correo copiado al portapapeles.",
      "contact.copyFailed": "No se pudo copiar automáticamente: seleccioná la dirección manualmente.",
      "contact.connect": "Conectar",
      "contact.seeRepos": "Ver repositorios",

      "footer.rights": "Todos los derechos reservados.",
      "footer.built": "Construido con HTML, CSS y JavaScript. Publicado en GitHub Pages."
    }
  };

  var SUPPORTED = ["en", "es"];
  var DEFAULT_LANG = "en";
  var root = document.documentElement;

  function store(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* storage blocked */ }
  }

  function read(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }

  /* ------------------------------------------------------------------
     Internationalisation
     ------------------------------------------------------------------ */
  var currentLang = DEFAULT_LANG;

  function t(key) {
    var dict = I18N[currentLang] || I18N[DEFAULT_LANG];
    return Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : null;
  }

  function applyLanguage(lang) {
    if (SUPPORTED.indexOf(lang) === -1) lang = DEFAULT_LANG;
    currentLang = lang;
    root.setAttribute("lang", lang);

    // Text nodes
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var value = t(el.getAttribute("data-i18n"));
      if (value !== null) el.textContent = value;
    });

    // Attributes: any data-i18n-<attr> pair, e.g. data-i18n-aria-label
    document.querySelectorAll("*").forEach(function (el) {
      if (!el.dataset) return;
      for (var i = 0; i < el.attributes.length; i++) {
        var name = el.attributes[i].name;
        if (name.indexOf("data-i18n-") !== 0) continue;
        var target = name.slice("data-i18n-".length);
        var value = t(el.attributes[i].value);
        if (value !== null) el.setAttribute(target, value);
      }
    });

    var title = t("doc.title");
    if (title) document.title = title;

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
    });

    // Controls whose label depends on current state, not just language.
    syncThemeLabel();
    syncMenuLabel();
  }

  function initLanguage() {
    var stored = read("lang");
    var initial = SUPPORTED.indexOf(stored) !== -1 ? stored : DEFAULT_LANG;
    applyLanguage(initial);

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var lang = btn.dataset.lang;
        if (lang === currentLang) return;
        applyLanguage(lang);
        store("lang", lang);
      });
    });
  }

  /* ------------------------------------------------------------------
     Theme
     ------------------------------------------------------------------ */
  var themeToggle = document.getElementById("theme-toggle");

  function currentTheme() {
    return root.getAttribute("data-theme") === "light" ? "light" : "dark";
  }

  function syncThemeLabel() {
    if (!themeToggle) return;
    var next = currentTheme() === "light" ? "a11y.themeToDark" : "a11y.themeToLight";
    var label = t(next);
    if (label) themeToggle.setAttribute("aria-label", label);
  }

  function initTheme() {
    if (!themeToggle) return;

    themeToggle.addEventListener("click", function () {
      var next = currentTheme() === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      store("theme", next);
      syncThemeLabel();
    });

    // Follow the OS only while the visitor hasn't chosen explicitly.
    var query = window.matchMedia("(prefers-color-scheme: light)");
    var onChange = function (event) {
      if (read("theme")) return;
      root.setAttribute("data-theme", event.matches ? "light" : "dark");
      syncThemeLabel();
    };
    if (typeof query.addEventListener === "function") {
      query.addEventListener("change", onChange);
    } else if (typeof query.addListener === "function") {
      query.addListener(onChange);
    }

    syncThemeLabel();
  }

  /* ------------------------------------------------------------------
     Mobile navigation
     ------------------------------------------------------------------ */
  var menuToggle = document.getElementById("menu-toggle");
  var siteNav = document.getElementById("site-nav");

  function menuIsOpen() {
    return !!menuToggle && menuToggle.getAttribute("aria-expanded") === "true";
  }

  function syncMenuLabel() {
    if (!menuToggle) return;
    var label = t(menuIsOpen() ? "a11y.menuClose" : "a11y.menuOpen");
    if (label) menuToggle.setAttribute("aria-label", label);
  }

  function setMenu(open) {
    if (!menuToggle || !siteNav) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    siteNav.classList.toggle("is-open", open);
    syncMenuLabel();
  }

  function initMenu() {
    if (!menuToggle || !siteNav) return;

    menuToggle.addEventListener("click", function () {
      setMenu(!menuIsOpen());
    });

    // Close after choosing a destination.
    siteNav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menuIsOpen()) {
        setMenu(false);
        menuToggle.focus();
      }
    });

    // Click outside the header closes it.
    document.addEventListener("click", function (event) {
      if (!menuIsOpen()) return;
      if (event.target.closest(".site-header")) return;
      setMenu(false);
    });

    // Leaving the mobile breakpoint resets the panel.
    var wide = window.matchMedia("(min-width: 900px)");
    var onWide = function (event) { if (event.matches) setMenu(false); };
    if (typeof wide.addEventListener === "function") {
      wide.addEventListener("change", onWide);
    } else if (typeof wide.addListener === "function") {
      wide.addListener(onWide);
    }

    syncMenuLabel();
  }

  /* ------------------------------------------------------------------
     Active section highlighting + sticky header state
     ------------------------------------------------------------------ */
  function initScrollSpy() {
    var links = Array.prototype.slice.call(document.querySelectorAll(".nav-link"));
    if (!links.length || !("IntersectionObserver" in window)) return;

    var byId = {};
    var sections = [];

    links.forEach(function (link) {
      var id = link.getAttribute("href").slice(1);
      var section = document.getElementById(id);
      if (!section) return;
      byId[id] = link;
      sections.push(section);
    });

    if (!sections.length) return;

    var visible = {};

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        visible[entry.target.id] = entry.isIntersecting;
      });

      var activeId = null;
      for (var i = 0; i < sections.length; i++) {
        if (visible[sections[i].id]) { activeId = sections[i].id; break; }
      }

      links.forEach(function (link) {
        var isActive = activeId !== null && link === byId[activeId];
        link.classList.toggle("is-active", isActive);
        if (isActive) {
          link.setAttribute("aria-current", "true");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });

    sections.forEach(function (section) { observer.observe(section); });
  }

  function initHeaderState() {
    var header = document.getElementById("site-header");
    var backToTop = document.getElementById("back-to-top");
    if (!header && !backToTop) return;

    var ticking = false;

    function update() {
      var y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle("is-stuck", y > 8);
      if (backToTop) backToTop.classList.toggle("is-visible", y > 500);
      ticking = false;
    }

    window.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    }, { passive: true });

    update();
  }

  /* ------------------------------------------------------------------
     Reveal on scroll
     ------------------------------------------------------------------ */
  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }

    var observer = new IntersectionObserver(function (entries, self) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        self.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });

    items.forEach(function (el) { observer.observe(el); });

    // Safety net: this animation is decorative, so it must never be the reason
    // a section stays invisible. If the observer hasn't reported by now (an
    // environment where it doesn't fire, a restored scroll position, a stalled
    // frame), reveal whatever is left and stop observing.
    window.setTimeout(function () {
      items.forEach(function (el) {
        if (el.classList.contains("is-visible")) return;
        var box = el.getBoundingClientRect();
        if (box.top < window.innerHeight && box.bottom > 0) {
          el.classList.add("is-visible");
          observer.unobserve(el);
        }
      });
    }, 1200);
  }

  /* ------------------------------------------------------------------
     Copy email
     ------------------------------------------------------------------ */
  function initCopyEmail() {
    var button = document.getElementById("copy-email");
    var status = document.getElementById("copy-status");
    if (!button) return;

    var email = button.dataset.email;
    var resetTimer = null;

    // `ok` must reflect what actually happened: a failed copy never shows the
    // success checkmark or the success colour.
    function report(ok) {
      if (status) {
        status.textContent = t(ok ? "contact.copied" : "contact.copyFailed") || "";
        status.classList.toggle("is-error", !ok);
      }
      button.classList.toggle("is-copied", ok);

      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(function () {
        if (status) {
          status.textContent = "";
          status.classList.remove("is-error");
        }
        button.classList.remove("is-copied");
      }, 2500);
    }

    function fallbackCopy(text) {
      var field = document.createElement("textarea");
      field.value = text;
      field.setAttribute("readonly", "");
      field.style.position = "absolute";
      field.style.left = "-9999px";
      document.body.appendChild(field);
      field.select();

      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      document.body.removeChild(field);
      return ok;
    }

    button.addEventListener("click", function () {
      if (!email) return;

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(email).then(function () {
          report(true);
        }).catch(function () {
          report(fallbackCopy(email));
        });
      } else {
        report(fallbackCopy(email));
      }
    });
  }

  /* ------------------------------------------------------------------
     Footer year
     ------------------------------------------------------------------ */
  function initYear() {
    var el = document.getElementById("year");
    if (el) el.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------ */
  function init() {
    initLanguage();
    initTheme();
    initMenu();
    initScrollSpy();
    initHeaderState();
    initReveal();
    initCopyEmail();
    initYear();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
