export const languages = {
  es: 'Español',
  en: 'English',
  pt: 'Português',
} as const;

export type Locale = keyof typeof languages;

export const defaultLocale: Locale = 'es';

export const localeLabels: Record<Locale, { code: string; name: string; htmlLang: string; ogLocale: string }> = {
  es: { code: 'ES', name: 'Español', htmlLang: 'es-AR', ogLocale: 'es_AR' },
  en: { code: 'EN', name: 'English', htmlLang: 'en-US', ogLocale: 'en_US' },
  pt: { code: 'PT', name: 'Português', htmlLang: 'pt-BR', ogLocale: 'pt_BR' },
};

export interface NavTranslations {
  skipToContent: string;
  home: string;
  company: string;
  services: string;
  allServices: string;
  portfolio: string;
  news: string;
  contact: string;
  languageLabel: string;
  openMenu: string;
  closeMenu: string;
  servicesMenuLabel: string;
  themeLabel: string;
  themeLight: string;
  themeDark: string;
  themeSystem: string;
}

export const ui: Record<Locale, {
  nav: NavTranslations;
  site: {
    brand: string;
    tagline: string;
    description: string;
    copyright: string;
    hoursLabel: string;
    hoursValue: string;
    phoneLabel: string;
    emailLabel: string;
    locationLabel: string;
    locationValue: string;
    followUs: string;
    quickLinks: string;
    capabilities: string;
  };
  home: {
    seoTitle: string;
    seoDescription: string;
    eyebrow: string;
    heroTitle: string;
    heroSubtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    metricsHeading: string;
    metrics: Array<{ target: number; suffix: string; label: string; detail: string }>;
    solutionsEyebrow: string;
    solutionsTitle: string;
    solutionsSubtitle: string;
    solutionsBadge: string;
    tickerPrimary: string;
    tickerSecondary: string;
    pillarsEyebrow: string;
    pillarsTitle: string;
    pillarsSubtitle: string;
    pillars: Array<{ tag: string; title: string; description: string }>;
    servicesEyebrow: string;
    servicesTitle: string;
    servicesSubtitle: string;
    viewAllServices: string;
    exploreService: string;
    clientsEyebrow: string;
    clientsTitle: string;
    clientsSubtitle: string;
    portfolioEyebrow: string;
    portfolioTitle: string;
    portfolioSubtitle: string;
    viewAllCases: string;
    newsEyebrow: string;
    newsTitle: string;
    newsSubtitle: string;
    viewAllNews: string;
    ctaBannerTitle: string;
    ctaBannerSubtitle: string;
    ctaBannerButton: string;
  };
  company: {
    seoTitle: string;
    seoDescription: string;
    eyebrow: string;
    title: string;
    intro: string;
    expansionTitle: string;
    expansionBody: string;
    valuesTitle: string;
    values: Array<{ title: string; description: string }>;
    ecosystemTitle: string;
    ecosystemSubtitle: string;
    ecosystemPoints: string[];
  };
  servicesPage: {
    seoTitle: string;
    seoDescription: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    filterAll: string;
    deliverablesLabel: string;
    toolsLabel: string;
    applicationsLabel: string;
    benefitsLabel: string;
    requestQuote: string;
    backToServices: string;
    safetySubservicesTitle: string;
  };
  portfolioPage: {
    seoTitle: string;
    seoDescription: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    disclaimer: string;
    simulatedBadge: string;
    sectorLabel: string;
    challengeLabel: string;
    architectureLabel: string;
    impactLabel: string;
    backToPortfolio: string;
  };
  newsPage: {
    seoTitle: string;
    seoDescription: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    readArticle: string;
    backToNews: string;
    publishedOn: string;
    readTimeSuffix: string;
  };
  contactPage: {
    seoTitle: string;
    seoDescription: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    directChannels: string;
    formTitle: string;
    formNote: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      companyLabel: string;
      companyPlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      serviceLabel: string;
      servicePlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submitButton: string;
      submitting: string;
      successTitle: string;
      successBody: string;
      resetButton: string;
      errorRequired: string;
      errorEmail: string;
      errorMinMessage: string;
    };
  };
}> = {
  es: {
    nav: {
      skipToContent: 'Saltar al contenido principal',
      home: 'Inicio',
      company: 'Empresa',
      services: 'Servicios',
      allServices: 'Ver los 10 servicios',
      portfolio: 'Casos de Estudio',
      news: 'Novedades',
      contact: 'Contacto',
      languageLabel: 'Selector de idioma',
      openMenu: 'Abrir menú de navegación',
      closeMenu: 'Cerrar menú de navegación',
      servicesMenuLabel: 'Desplegar lista de los 10 servicios de ingeniería',
      themeLabel: 'Selector de tema',
      themeLight: 'Claro',
      themeDark: 'Oscuro',
      themeSystem: 'Sistema',
    },
    site: {
      brand: 'HDS Technology S.R.L.',
      tagline: 'Compromiso permanente con la innovación y la superación continua.',
      description: 'Ingeniería industrial, automatización, robótica, PLC, metrología e intralogística desde Córdoba, Argentina para Latinoamérica.',
      copyright: '© 2026 HDS Technology S.R.L. Todos los derechos reservados.',
      hoursLabel: 'Horario operativo',
      hoursValue: 'Lun–Vie de 8:00 a 16:30 hs (ART)',
      phoneLabel: 'Teléfono',
      emailLabel: 'Email',
      locationLabel: 'Planta y Sede',
      locationValue: 'Colonia Impira y Pasaje A. Los Pinos, Córdoba, Argentina',
      followUs: 'Canales',
      quickLinks: 'Navegación',
      capabilities: 'Ingeniería',
    },
    home: {
      seoTitle: 'HDS Technology S.R.L. | Ingeniería Industrial, Robótica y Automatización 5.0',
      seoDescription: 'Más de 25 años integrando robótica, programación de PLC, metrología dimensional, intralogística y montajes industriales en Córdoba y Latinoamérica.',
      eyebrow: 'Córdoba, Argentina · Expansión Latinoamérica · Desde 2000',
      heroTitle: 'Impulsamos la Industria 5.0 integrando inteligencia artificial y talento humano',
      heroSubtitle: 'Diseñamos, simulamos, fabricamos y ponemos en marcha celdas robotizadas, líneas automatizadas con PLC, metrología de alta precisión e intralogística inteligente para el sector automotriz e industrial.',
      ctaPrimary: 'Explorar los 10 servicios',
      ctaSecondary: 'Solicitar asesoramiento técnico',
      metricsHeading: 'Indicadores operativos verificados',
      metrics: [
        { target: 12, suffix: '+', label: 'Proyectos', detail: 'Proyectos integrales finalizados en plantas industriales' },
        { target: 50, suffix: '', label: 'Empleados', detail: 'Especialistas en mecánica, eléctrica, robótica y PLC' },
        { target: 8, suffix: '', label: 'Áreas clave', detail: 'Cobertura integral desde diseño CAD hasta puesta en marcha' },
        { target: 10, suffix: 'M USD', label: 'Ventas anuales', detail: 'Volumen operativo en proyectos llave en mano' },
        { target: 8, suffix: '', label: 'Proyectos 2025', detail: 'Celdas, líneas automatizadas y montajes ejecutados en 2025' },
        { target: 40, suffix: '', label: 'Aliados estratégicos', detail: 'Red de partners en Argentina, Paraguay, China e India' },
      ],
      solutionsEyebrow: '/ Soluciones /',
      solutionsTitle: 'Soluciones tecnológicas para la industria automotriz',
      solutionsSubtitle: 'Con más de 25 años de trayectoria en Córdoba, integramos diseño, simulación, fabricación, automatización y robótica aplicada bajo un enfoque integral en la producción.',
      solutionsBadge: '100% Llave en Mano · CAD · PLC · Robótica',
      tickerPrimary: '/ Conectamos partners clave para optimizar la excelencia con compromiso ambiental',
      tickerSecondary: '/ Integramos inteligencia artificial para llevarla al siguiente nivel',
      pillarsEyebrow: 'Enfoque Integral en Producción',
      pillarsTitle: 'Del concepto CAD a la celda en régimen de planta',
      pillarsSubtitle: 'Integramos todas las disciplinas de ingeniería bajo un único flujo trazable, eliminando brechas entre diseño, fabricación, automatización y control dimensional.',
      pillars: [
        {
          tag: '01 / Ingeniería & Simulación',
          title: 'Validación virtual antes de fabricar',
          description: 'Modelado 2D/3D en Catia y AutoCAD, simulación de flujo en Process Simulator y estudio cinemático en Robcad para garantizar tiempos de ciclo sin colisiones.',
        },
        {
          tag: '02 / Automatismo & Robótica',
          title: 'Celdas robotizadas y migración de PLC',
          description: 'Programación offline y en planta, tableros eléctricos, redes industriales certificadas con Fluke Networks y modos de operación remoto y mantenimiento.',
        },
        {
          tag: '03 / Metrología & Trazabilidad',
          title: 'Control dimensional certificado en línea',
          description: 'Verificación geométrica con brazo portátil Romer Absolute Arm y Laser Tracker directamente en planta para homologar herramentales y montajes de gran porte.',
        },
      ],
      servicesEyebrow: 'Capacidades Técnicas',
      servicesTitle: '10 áreas de ingeniería industrial especializada',
      servicesSubtitle: 'Cada servicio cuenta con ficha técnica, alcance operativo, herramientas de ingeniería y entregables verificables.',
      viewAllServices: 'Ver matriz completa de servicios',
      exploreService: 'Ver ficha técnica',
      clientsEyebrow: 'Alianzas y Terminales',
      clientsTitle: 'Líderes industriales que confían en HDS',
      clientsSubtitle: 'Trayectoria comprobada en terminales automotrices Tier-1, autopartistas, energía e industria pesada.',
      portfolioEyebrow: 'Casos de Estudio Técnicos',
      portfolioTitle: 'Arquitecturas de ingeniería aplicadas a planta',
      portfolioSubtitle: 'Ejemplos representativos (simulados a partir de nuestras capacidades reales) que ilustran cómo integramos robótica, PLC, metrología e intralogística.',
      viewAllCases: 'Explorar casos de estudio',
      newsEyebrow: 'Novedades Técnicas',
      newsTitle: 'Ingeniería aplicada y tendencias en Industria 5.0',
      newsSubtitle: 'Análisis técnicos sobre almacenes inteligentes, metrología en planta y modernización de arquitecturas de control.',
      viewAllNews: 'Leer todas las publicaciones',
      ctaBannerTitle: '¿Necesita integrar una celda, migrar PLC o auditar su planta?',
      ctaBannerSubtitle: 'Nuestro equipo de ingeniería en Córdoba responde en menos de 24 horas hábiles con alcance preliminar y planificación.',
      ctaBannerButton: 'Enviar consulta técnica',
    },
    company: {
      seoTitle: 'Empresa | HDS Technology S.R.L. — Ingeniería desde el año 2000',
      seoDescription: 'Conozca la historia, valores y red de más de 40 aliados estratégicos de HDS Technology S.R.L. en Córdoba, Paraguay, China e India.',
      eyebrow: 'Trayectoria Corporativa',
      title: 'Solidez técnica y expansión internacional sin fronteras',
      intro: 'Desde su fundación en el año 2000 en Córdoba, Argentina, HDS Technology S.R.L. se consolidó en el polo automotriz desarrollando proyectos de alta complejidad que integran ingeniería mecánica, eléctrica, automatización y robótica.',
      expansionTitle: 'Proyección Latinoamérica y Alianzas Globales',
      expansionBody: 'A partir de 2024 iniciamos un proceso de expansión hacia Latinoamérica, consolidando operaciones en Paraguay y estableciendo alianzas estratégicas en Asia (China e India) para incorporar tecnología de vanguardia con foco en eficiencia y sostenibilidad.',
      valuesTitle: 'Principios operativos de ingeniería',
      values: [
        { title: 'Compromiso con el cliente', description: 'Soluciones a medida frente a desafíos productivos reales, priorizando plazos de parada de planta.' },
        { title: 'Confianza verificable', description: 'Respeto por la palabra asumida y documentación técnica auditada en cada entrega.' },
        { title: 'Profesionalización continua', description: 'Capacitación permanente en robótica, sensórica, PLC y normativa de seguridad industrial.' },
        { title: 'Servicio con trazabilidad', description: 'Procedimientos estandarizados que garantizan repetibilidad y certificación posterior en planta.' },
        { title: 'Trabajo multidisciplinario', description: 'Intercambio directo entre proyectistas CAD, programadores de PLC, metrólogos y montajistas.' },
        { title: 'Vanguardia tecnológica', description: 'Adopción responsable de IA industrial, visión artificial, AGV/AMR y metrología láser portátil.' },
      ],
      ecosystemTitle: 'Ecosistema de más de 40 empresas aliadas',
      ecosystemSubtitle: 'Multiplicamos nuestra capacidad de carga horaria y respuesta simultánea en planta integrando especialistas certificados:',
      ecosystemPoints: [
        'Diseño mecánico y simulación de procesos a nivel local y nacional.',
        'Construcción y mecanizado de precisión en Córdoba y Argentina.',
        'Automatización, sensórica y control eléctrico con fabricantes líderes mundiales.',
        'Componentes mecánicos y sistemas de movimiento de primera línea global.',
      ],
    },
    servicesPage: {
      seoTitle: 'Servicios de Ingeniería Industrial (10 Áreas) | HDS Technology S.R.L.',
      seoDescription: 'Catálogo completo de los 10 servicios de HDS Technology: Metrología, Seguridad e Higiene, Logística, Instalaciones, Diseño CAD, Automatismo, Mecánica, PLC, Robótica y Redes Fluke.',
      eyebrow: 'Catálogo Técnico Completo',
      title: '10 disciplinas integradas para todo el ciclo productivo',
      subtitle: 'Desde obras civiles y acometidas de planta hasta programación offline de robots, migración de PLC y certificación Fluke Networks.',
      filterAll: 'Todas las áreas (10)',
      deliverablesLabel: 'Entregables técnicos',
      toolsLabel: 'Plataformas y equipamiento',
      applicationsLabel: 'Aplicaciones en planta',
      benefitsLabel: 'Impacto operativo',
      requestQuote: 'Consultar por este servicio',
      backToServices: 'Volver a los 10 servicios',
      safetySubservicesTitle: 'Alcance detallado en Seguridad e Higiene Industrial',
    },
    portfolioPage: {
      seoTitle: 'Casos de Estudio y Arquitecturas | HDS Technology S.R.L.',
      seoDescription: 'Arquitecturas técnicas simuladas de robótica automotriz, migración PLC, metrología dimensional e intralogística AGV/AMR.',
      eyebrow: 'Portfolio Técnico',
      title: 'Arquitecturas y casos de estudio de ingeniería',
      subtitle: 'Modelos técnicos de referencia que muestran cómo estructuramos proyectos llave en mano en entornos automotrices e industriales.',
      disclaimer: 'Nota de transparencia: Al no contar con documentación fotográfica pública de clientes bajo NDA, estos casos presentan arquitecturas simuladas construidas sobre las herramientas y métricas operativas reales de HDS Technology.',
      simulatedBadge: 'Arquitectura Referencial',
      sectorLabel: 'Sector',
      challengeLabel: 'Desafío de planta',
      architectureLabel: 'Arquitectura implementada',
      impactLabel: 'Métricas de desempeño',
      backToPortfolio: 'Ver todos los casos de estudio',
    },
    newsPage: {
      seoTitle: 'Novedades Técnicas y Blog Industrial | HDS Technology S.R.L.',
      seoDescription: 'Artículos técnicos sobre almacenes inteligentes, metrología portátil con brazos Romer/Hexagon, y migraciones de PLC hacia la Industria 5.0.',
      eyebrow: 'Centro de Conocimiento',
      title: 'Novedades técnicas e Industria 5.0',
      subtitle: 'Publicaciones de ingeniería sobre intralogística autónoma, metrología en línea y modernización de automatismos industriales.',
      readArticle: 'Leer artículo completo',
      backToNews: 'Volver a Novedades',
      publishedOn: 'Publicado el',
      readTimeSuffix: 'min de lectura',
    },
    contactPage: {
      seoTitle: 'Contacto Técnico | HDS Technology S.R.L. — Córdoba, Argentina',
      seoDescription: 'Comuníquese con el equipo de ingeniería de HDS Technology S.R.L. en Córdoba (+54 351 540 7482 / info@hds.cx) para proyectos industriales.',
      eyebrow: 'Mesa de Ingeniería',
      title: 'Envíenos su consulta técnica',
      subtitle: 'Detállenos su requerimiento de automatización, robótica, metrología, seguridad o montaje industrial. Un ingeniero especialista evaluará el alcance.',
      directChannels: 'Canales directos de planta',
      formTitle: 'Solicitud de evaluación técnica',
      formNote: 'Formulario autónomo con validación en cliente (simulación de envío lista para conectar a endpoint corporativo o CRM).',
      form: {
        nameLabel: 'Nombre y apellido',
        namePlaceholder: 'Ej. Ing. Martín Sosa',
        companyLabel: 'Empresa / Planta',
        companyPlaceholder: 'Ej. Planta Automotriz Córdoba',
        emailLabel: 'Correo corporativo',
        emailPlaceholder: 'nombre@empresa.com',
        serviceLabel: 'Área de interés',
        servicePlaceholder: 'Seleccione un servicio',
        messageLabel: 'Alcance técnico o consulta',
        messagePlaceholder: 'Describa línea productiva, equipamiento actual (PLC/robot), plazos estimados o ubicación de planta...',
        submitButton: 'Enviar solicitud técnica',
        submitting: 'Validando y registrando consulta...',
        successTitle: 'Consulta técnica registrada correctamente',
        successBody: 'En un entorno conectado al backend corporativo, su requerimiento sería enrutado al equipo de ingeniería en Córdoba (info@hds.cx). Para contacto inmediato utilice el teléfono o correo directo.',
        resetButton: 'Enviar otra consulta',
        errorRequired: 'Este campo es obligatorio.',
        errorEmail: 'Ingrese un correo electrónico válido.',
        errorMinMessage: 'Por favor detalle al menos 15 caracteres para evaluar su consulta.',
      },
    },
  },
  en: {
    nav: {
      skipToContent: 'Skip to main content',
      home: 'Home',
      company: 'Company',
      services: 'Services',
      allServices: 'View all 10 services',
      portfolio: 'Case Studies',
      news: 'News',
      contact: 'Contact',
      languageLabel: 'Language selector',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      servicesMenuLabel: 'Expand list of all 10 engineering services',
      themeLabel: 'Theme selector',
      themeLight: 'Light',
      themeDark: 'Dark',
      themeSystem: 'System',
    },
    site: {
      brand: 'HDS Technology S.R.L.',
      tagline: 'Permanent commitment to innovation and continuous improvement.',
      description: 'Industrial engineering, automation, robotics, PLC programming, metrology, and intralogistics from Córdoba, Argentina to Latin America.',
      copyright: '© 2026 HDS Technology S.R.L. All rights reserved.',
      hoursLabel: 'Operating Hours',
      hoursValue: 'Mon–Fri 8:00 AM to 4:30 PM (ART)',
      phoneLabel: 'Phone',
      emailLabel: 'Email',
      locationLabel: 'Headquarters',
      locationValue: 'Colonia Impira & Pasaje A. Los Pinos, Córdoba, Argentina',
      followUs: 'Channels',
      quickLinks: 'Navigation',
      capabilities: 'Engineering',
    },
    home: {
      seoTitle: 'HDS Technology S.R.L. | Industrial Engineering, Robotics & Industry 5.0',
      seoDescription: 'Over 25 years integrating industrial robotics, PLC migrations, 3D metrology, smart intralogistics, and plant installations across Latin America.',
      eyebrow: 'Córdoba, Argentina · Latin America Expansion · Since 2000',
      heroTitle: 'Driving Industry 5.0 by integrating artificial intelligence and human talent',
      heroSubtitle: 'We design, simulate, build, and commission robotic cells, PLC-automated assembly lines, shop-floor 3D metrology, and smart intralogistics for automotive and heavy manufacturing.',
      ctaPrimary: 'Explore all 10 services',
      ctaSecondary: 'Request technical assessment',
      metricsHeading: 'Verified operational indicators',
      metrics: [
        { target: 12, suffix: '+', label: 'Projects', detail: 'Turnkey industrial projects delivered across plants' },
        { target: 50, suffix: '', label: 'Employees', detail: 'Mechanical, electrical, robotics & PLC specialists' },
        { target: 8, suffix: '', label: 'Core divisions', detail: 'Full lifecycle from CAD simulation to commissioning' },
        { target: 10, suffix: 'M USD', label: 'Annual revenue', detail: 'Turnkey automotive & industrial project volume' },
        { target: 8, suffix: '', label: '2025 Projects', detail: 'Automated lines, cells and installations delivered in 2025' },
        { target: 40, suffix: '', label: 'Strategic allies', detail: 'Partner network spanning Argentina, Paraguay, China & India' },
      ],
      solutionsEyebrow: '/ Solutions /',
      solutionsTitle: 'Technological solutions for the automotive industry',
      solutionsSubtitle: 'With over 25 years of field trajectory from Córdoba, we integrate design, simulation, fabrication, automation, and applied robotics under an end-to-end production workflow.',
      solutionsBadge: '100% Turnkey · CAD · PLC · Robotics',
      tickerPrimary: '/ Connecting key partners to optimize excellence with environmental commitment',
      tickerSecondary: '/ Integrating artificial intelligence to take industry to the next level',
      pillarsEyebrow: 'End-to-End Production Approach',
      pillarsTitle: 'From CAD simulation to full-rate plant commissioning',
      pillarsSubtitle: 'Every engineering discipline operates under a unified traceable workflow, eliminating handoff gaps between design, manufacturing, automation, and dimensional control.',
      pillars: [
        {
          tag: '01 / Design & Simulation',
          title: 'Virtual validation before fabrication',
          description: '2D/3D modeling in Catia and AutoCAD, material-flow validation in Process Simulator, and Robcad reachability studies for collision-free cycle times.',
        },
        {
          tag: '02 / Automation & Robotics',
          title: 'Robotic cells & PLC migrations',
          description: 'Offline and on-site programming, electrical panels, Fluke-certified industrial networks, plus remote diagnostics and maintenance operating modes.',
        },
        {
          tag: '03 / Metrology & Traceability',
          title: 'Certified shop-floor dimensional control',
          description: 'Portable 3D verification with Romer Absolute Arm and Laser Tracker directly on the line to certify tooling, fixtures, and large structures.',
        },
      ],
      servicesEyebrow: 'Technical Capabilities',
      servicesTitle: '10 specialized industrial engineering areas',
      servicesSubtitle: 'Each capability includes technical specifications, plant scope, engineering toolchains, and measurable deliverables.',
      viewAllServices: 'View complete service matrix',
      exploreService: 'Technical spec',
      clientsEyebrow: 'Partners & OEMs',
      clientsTitle: 'Industrial leaders who trust HDS',
      clientsSubtitle: 'Proven field execution across Tier-1 automotive OEMs, suppliers, energy, and construction leaders.',
      portfolioEyebrow: 'Technical Case Studies',
      portfolioTitle: 'Plant-ready engineering architectures',
      portfolioSubtitle: 'Representative architectures (modeled from our real capabilities) illustrating how we integrate robotics, PLC, metrology, and intralogistics.',
      viewAllCases: 'Explore case studies',
      newsEyebrow: 'Technical Insights',
      newsTitle: 'Applied engineering & Industry 5.0 briefs',
      newsSubtitle: 'Technical notes on smart warehousing, shop-floor precision metrology, and industrial control modernization.',
      viewAllNews: 'Read all publications',
      ctaBannerTitle: 'Planning a robotic cell, PLC migration, or plant certification?',
      ctaBannerSubtitle: 'Our Córdoba engineering team responds within 24 business hours with preliminary scope and schedule.',
      ctaBannerButton: 'Submit technical inquiry',
    },
    company: {
      seoTitle: 'Company | HDS Technology S.R.L. — Engineering Excellence Since 2000',
      seoDescription: 'Discover HDS Technology S.R.L., founded in Córdoba in 2000, expanding across Paraguay and Asia with 40+ strategic engineering partners.',
      eyebrow: 'Corporate Profile',
      title: 'Technical solidity and cross-border expansion',
      intro: 'Founded in 2000 in Córdoba, Argentina, HDS Technology S.R.L. grew inside the automotive hub delivering high-complexity projects combining mechanical, electrical, automation, and robotics engineering.',
      expansionTitle: 'Latin America Growth & Global Alliances',
      expansionBody: 'Since 2024, we expanded operations into Paraguay and forged strategic technology partnerships in Asia (China and India) to accelerate sustainable, high-impact industrial solutions.',
      valuesTitle: 'Core engineering principles',
      values: [
        { title: 'Client commitment', description: 'Tailored engineering solutions aligned with strict plant shutdown windows and production targets.' },
        { title: 'Verifiable trust', description: 'Accountability backed by audited technical documentation on every project milestone.' },
        { title: 'Continuous upskilling', description: 'Ongoing training across robotics, industrial networking, PLC platforms, and occupational safety.' },
        { title: 'Certified quality', description: 'Standardized QA procedures ensuring repeatability and shop-floor certification.' },
        { title: 'Multidisciplinary integration', description: 'Direct collaboration between CAD designers, PLC programmers, metrologists, and field crews.' },
        { title: 'Technological vanguard', description: 'Practical adoption of industrial AI, machine vision, AGV/AMR fleets, and portable laser metrology.' },
      ],
      ecosystemTitle: 'Ecosystem of 40+ partner companies',
      ecosystemSubtitle: 'We scale simultaneous engineering hours and field capacity by integrating vetted specialists:',
      ecosystemPoints: [
        'Local and national mechanical design and process simulation.',
        'Precision fabrication and CNC machining across Córdoba and Argentina.',
        'Global tier-one automation, sensing, and electrical control platforms.',
        'World-class motion control and mechanical assembly components.',
      ],
    },
    servicesPage: {
      seoTitle: 'Industrial Engineering Services (10 Areas) | HDS Technology S.R.L.',
      seoDescription: 'Complete 10-service catalog: Metrology, EHS, Intralogistics, Industrial Installations, CAD Simulation, Automation, Mechanical Builds, PLC, Robotics, and Fluke Networks.',
      eyebrow: 'Full Technical Catalog',
      title: '10 integrated engineering disciplines across the plant lifecycle',
      subtitle: 'From civil works and utility hookups to offline robot programming, PLC migrations, and Fluke Networks certification.',
      filterAll: 'All areas (10)',
      deliverablesLabel: 'Technical deliverables',
      toolsLabel: 'Platforms & instrumentation',
      applicationsLabel: 'Plant applications',
      benefitsLabel: 'Operational impact',
      requestQuote: 'Inquire about this service',
      backToServices: 'Back to all 10 services',
      safetySubservicesTitle: 'Detailed scope in Industrial Health & Safety',
    },
    portfolioPage: {
      seoTitle: 'Technical Case Studies & Architectures | HDS Technology S.R.L.',
      seoDescription: 'Representative industrial case studies covering automotive robotic welding cells, PLC migrations, 3D metrology, and AGV/AMR smart warehouses.',
      eyebrow: 'Technical Portfolio',
      title: 'Engineering architectures & case studies',
      subtitle: 'Reference technical models demonstrating how we structure turnkey projects for automotive and manufacturing plants.',
      disclaimer: 'Transparency note: Because client plant photography is restricted under NDA, these case studies present simulated reference architectures built around HDS Technology’s real toolchains and operational benchmarks.',
      simulatedBadge: 'Reference Architecture',
      sectorLabel: 'Sector',
      challengeLabel: 'Plant challenge',
      architectureLabel: 'Implemented architecture',
      impactLabel: 'Performance metrics',
      backToPortfolio: 'View all case studies',
    },
    newsPage: {
      seoTitle: 'Technical News & Industry 5.0 Briefs | HDS Technology S.R.L.',
      seoDescription: 'Engineering articles on smart intralogistics, portable Romer/Hexagon metrology, and Industry 5.0 PLC modernization.',
      eyebrow: 'Engineering Knowledge Base',
      title: 'Technical news & Industry 5.0',
      subtitle: 'Engineering briefings on autonomous intralogistics, shop-floor metrology, and control system modernization.',
      readArticle: 'Read full article',
      backToNews: 'Back to News',
      publishedOn: 'Published on',
      readTimeSuffix: 'min read',
    },
    contactPage: {
      seoTitle: 'Technical Contact | HDS Technology S.R.L. — Córdoba, Argentina',
      seoDescription: 'Contact HDS Technology S.R.L. engineering team in Córdoba (+54 351 540 7482 / info@hds.cx) for industrial automation and metrology projects.',
      eyebrow: 'Engineering Desk',
      title: 'Send your technical inquiry',
      subtitle: 'Share your automation, robotics, metrology, safety, or plant installation requirements. A specialist engineer will review the scope.',
      directChannels: 'Direct plant channels',
      formTitle: 'Technical assessment request',
      formNote: 'Standalone client-validated form (simulated submission ready to wire into a corporate API or CRM endpoint).',
      form: {
        nameLabel: 'Full name',
        namePlaceholder: 'e.g. Eng. Martín Sosa',
        companyLabel: 'Company / Plant',
        companyPlaceholder: 'e.g. Córdoba Automotive Plant',
        emailLabel: 'Corporate email',
        emailPlaceholder: 'name@company.com',
        serviceLabel: 'Service area',
        servicePlaceholder: 'Select a service',
        messageLabel: 'Technical scope or inquiry',
        messagePlaceholder: 'Describe your production line, current PLC/robot hardware, target window, or plant location...',
        submitButton: 'Submit technical request',
        submitting: 'Validating and logging inquiry...',
        successTitle: 'Technical inquiry logged successfully',
        successBody: 'In a backend-connected deployment, this request routes directly to our Córdoba engineering desk (info@hds.cx). For immediate assistance, please use our direct phone or email.',
        resetButton: 'Send another inquiry',
        errorRequired: 'This field is required.',
        errorEmail: 'Please enter a valid email address.',
        errorMinMessage: 'Please provide at least 15 characters to assess your scope.',
      },
    },
  },
  pt: {
    nav: {
      skipToContent: 'Ir para o conteúdo principal',
      home: 'Início',
      company: 'Empresa',
      services: 'Serviços',
      allServices: 'Ver todos os 10 serviços',
      portfolio: 'Estudos de Caso',
      news: 'Novidades',
      contact: 'Contato',
      languageLabel: 'Seletor de idioma',
      openMenu: 'Abrir menu de navegação',
      closeMenu: 'Fechar menu de navegação',
      servicesMenuLabel: 'Expandir lista dos 10 serviços de engenharia',
      themeLabel: 'Seletor de tema',
      themeLight: 'Claro',
      themeDark: 'Escuro',
      themeSystem: 'Sistema',
    },
    site: {
      brand: 'HDS Technology S.R.L.',
      tagline: 'Compromisso permanente com a inovação e a superação contínua.',
      description: 'Engenharia industrial, automação, robótica, CLP, metrologia e intralogística de Córdoba, Argentina para a América Latina.',
      copyright: '© 2026 HDS Technology S.R.L. Todos os direitos reservados.',
      hoursLabel: 'Horário de operação',
      hoursValue: 'Seg–Sex das 8:00 às 16:30 (ART)',
      phoneLabel: 'Telefone',
      emailLabel: 'Email',
      locationLabel: 'Sede Industrial',
      locationValue: 'Colonia Impira e Pasaje A. Los Pinos, Córdoba, Argentina',
      followUs: 'Canais',
      quickLinks: 'Navegação',
      capabilities: 'Engenharia',
    },
    home: {
      seoTitle: 'HDS Technology S.R.L. | Engenharia Industrial, Robótica e Indústria 5.0',
      seoDescription: 'Mais de 25 anos integrando robótica, programação de CLP, metrologia dimensional, intralogística e montagens industriais na América Latina.',
      eyebrow: 'Córdoba, Argentina · Expansão América Latina · Desde 2000',
      heroTitle: 'Impulsionamos a Indústria 5.0 integrando inteligência artificial e talento humano',
      heroSubtitle: 'Projetamos, simulamos, fabricamos e comissionamos células robotizadas, linhas automatizadas com CLP, metrologia de alta precisão e intralogística inteligente para o setor automotivo e industrial.',
      ctaPrimary: 'Explorar os 10 serviços',
      ctaSecondary: 'Solicitar avaliação técnica',
      metricsHeading: 'Indicadores operacionais verificados',
      metrics: [
        { target: 12, suffix: '+', label: 'Projetos', detail: 'Projetos integrais finalizados em plantas industriais' },
        { target: 50, suffix: '', label: 'Colaboradores', detail: 'Especialistas em mecânica, elétrica, robótica e CLP' },
        { target: 8, suffix: '', label: 'Áreas chave', detail: 'Cobertura integral do CAD ao comissionamento em planta' },
        { target: 10, suffix: 'M USD', label: 'Vendas anuais', detail: 'Volume operacional em projetos turnkey' },
        { target: 8, suffix: '', label: 'Projetos 2025', detail: 'Células, linhas automatizadas e montagens executadas em 2025' },
        { target: 40, suffix: '', label: 'Aliados estratégicos', detail: 'Rede de parceiros na Argentina, Paraguai, China e Índia' },
      ],
      solutionsEyebrow: '/ Soluções /',
      solutionsTitle: 'Soluções tecnológicas para a indústria automotiva',
      solutionsSubtitle: 'Com mais de 25 anos de trajetória em Córdoba, integramos projeto, simulação, fabricação, automação e robótica aplicada sob uma abordagem integral na produção.',
      solutionsBadge: '100% Turnkey · CAD · CLP · Robótica',
      tickerPrimary: '/ Conectamos parceiros chave para otimizar a excelência com compromisso ambiental',
      tickerSecondary: '/ Integramos inteligência artificial para levá-la ao próximo nível',
      pillarsEyebrow: 'Abordagem Integral de Produção',
      pillarsTitle: 'Do projeto CAD à célula em regime de fábrica',
      pillarsSubtitle: 'Integramos todas as disciplinas de engenharia em um fluxo único rastreável, eliminando lacunas entre projeto, fabricação, automação e controle dimensional.',
      pillars: [
        {
          tag: '01 / Engenharia & Simulação',
          title: 'Validação virtual antes de fabricar',
          description: 'Modelagem 2D/3D em Catia e AutoCAD, simulação de fluxos no Process Simulator e estudo cinemático no Robcad para ciclos sem colisões.',
        },
        {
          tag: '02 / Automação & Robótica',
          title: 'Células robotizadas e migração de CLP',
          description: 'Programação offline e em planta, painéis elétricos, redes industriais certificadas com Fluke Networks e operação em modo remoto.',
        },
        {
          tag: '03 / Metrologia & Rastreabilidade',
          title: 'Controle dimensional certificado na linha',
          description: 'Verificação geométrica com braço portátil Romer Absolute Arm e Laser Tracker diretamente na planta para homologar ferramental e grandes estruturas.',
        },
      ],
      servicesEyebrow: 'Capacidades Técnicas',
      servicesTitle: '10 áreas de engenharia industrial especializada',
      servicesSubtitle: 'Cada serviço conta com ficha técnica, escopo operacional, plataformas de engenharia e entregáveis verificáveis.',
      viewAllServices: 'Ver matriz completa de serviços',
      exploreService: 'Ver ficha técnica',
      clientsEyebrow: 'Parcerias e Montadoras',
      clientsTitle: 'Líderes industriais que confiam na HDS',
      clientsSubtitle: 'Experiência comprovada em montadoras automotivas Tier-1, autopeças, energia e indústria pesada.',
      portfolioEyebrow: 'Estudos de Caso Técnicos',
      portfolioTitle: 'Arquiteturas de engenharia aplicadas à fábrica',
      portfolioSubtitle: 'Modelos técnicos de referência (simulados a partir de nossas capacidades reais) demonstrando a integração de robótica, CLP, metrologia e intralogística.',
      viewAllCases: 'Explorar estudos de caso',
      newsEyebrow: 'Novidades Técnicas',
      newsTitle: 'Engenharia aplicada e tendências na Indústria 5.0',
      newsSubtitle: 'Artigos técnicos sobre armazéns inteligentes, metrologia em planta e modernização de arquiteturas de controle.',
      viewAllNews: 'Ler todas as publicações',
      ctaBannerTitle: 'Precisa integrar uma célula, migrar CLP ou certificar sua planta?',
      ctaBannerSubtitle: 'Nossa equipe de engenharia em Córdoba responde em até 24 horas úteis com escopo preliminar e cronograma.',
      ctaBannerButton: 'Enviar consulta técnica',
    },
    company: {
      seoTitle: 'Empresa | HDS Technology S.R.L. — Engenharia desde 2000',
      seoDescription: 'Conheça a história, os valores e a rede com mais de 40 aliados estratégicos da HDS Technology S.R.L. em Córdoba, Paraguai, China e Índia.',
      eyebrow: 'Trajetória Corporativa',
      title: 'Solidez técnica e expansão internacional sem fronteiras',
      intro: 'Desde sua fundação em 2000 em Córdoba, Argentina, a HDS Technology S.R.L. consolidou-se no polo automotivo desenvolvendo projetos de alta complexidade integrando engenharia mecânica, elétrica, automação e robótica.',
      expansionTitle: 'Projeção América Latina e Alianças Globais',
      expansionBody: 'A partir de 2024 iniciamos nossa expansão para a América Latina, consolidando operações no Paraguai e estabelecendo alianças estratégicas na Ásia (China e Índia) para incorporar tecnologia de ponta com foco em eficiência e sustentabilidade.',
      valuesTitle: 'Princípios operacionais de engenharia',
      values: [
        { title: 'Compromisso com o cliente', description: 'Soluções sob medida para desafios reais de produção, respeitando janelas de parada de planta.' },
        { title: 'Confiança verificável', description: 'Compromisso com a palavra assumida e documentação técnica auditada em cada entrega.' },
        { title: 'Profissionalização contínua', description: 'Capacitação constante em robótica, redes industriais, CLP e normas de segurança.' },
        { title: 'Serviço com rastreabilidade', description: 'Procedimentos padronizados que garantem repetibilidade e certificação em fábrica.' },
        { title: 'Trabalho multidisciplinar', description: 'Integração direta entre projetistas CAD, programadores de CLP, metrologistas e montadores.' },
        { title: 'Vanguarda tecnológica', description: 'Adoção responsável de IA industrial, visão computacional, AGV/AMR e metrologia laser portátil.' },
      ],
      ecosystemTitle: 'Ecossistema de mais de 40 empresas aliadas',
      ecosystemSubtitle: 'Multiplicamos nossa capacidade de resposta simultânea em fábrica integrando especialistas certificados:',
      ecosystemPoints: [
        'Projeto mecânico e simulação de processos em âmbito local e nacional.',
        'Construção e usinagem de precisão em Córdoba e na Argentina.',
        'Automação, sensórica e controle elétrico com líderes globais.',
        'Componentes mecânicos e sistemas de movimento de primeira linha mundial.',
      ],
    },
    servicesPage: {
      seoTitle: 'Serviços de Engenharia Industrial (10 Áreas) | HDS Technology S.R.L.',
      seoDescription: 'Catálogo completo dos 10 serviços da HDS Technology: Metrologia, Segurança e Higiene, Logística, Instalações, Projeto CAD, Automação, Mecânica, CLP, Robótica e Redes Fluke.',
      eyebrow: 'Catálogo Técnico Completo',
      title: '10 disciplinas integradas para todo o ciclo produtivo',
      subtitle: 'De obras civis e utilidades industriais até programação offline de robôs, migração de CLP e certificação Fluke Networks.',
      filterAll: 'Todas as áreas (10)',
      deliverablesLabel: 'Entregáveis técnicos',
      toolsLabel: 'Plataformas e equipamentos',
      applicationsLabel: 'Aplicações em planta',
      benefitsLabel: 'Impacto operacional',
      requestQuote: 'Consultar sobre este serviço',
      backToServices: 'Voltar aos 10 serviços',
      safetySubservicesTitle: 'Escopo detalhado em Segurança e Higiene Industrial',
    },
    portfolioPage: {
      seoTitle: 'Estudos de Caso e Arquiteturas | HDS Technology S.R.L.',
      seoDescription: 'Arquiteturas técnicas simuladas de robótica automotiva, migração de CLP, metrologia dimensional e intralogística AGV/AMR.',
      eyebrow: 'Portfólio Técnico',
      title: 'Arquiteturas e estudos de caso de engenharia',
      subtitle: 'Modelos técnicos de referência que mostram como estruturamos projetos turnkey em ambientes automotivos e industriais.',
      disclaimer: 'Nota de transparência: Como imagens reais de fábrica são protegidas por NDA, estes casos apresentam arquiteturas simuladas construídas sobre as ferramentas e métricas reais da HDS Technology.',
      simulatedBadge: 'Arquitetura Referencial',
      sectorLabel: 'Setor',
      challengeLabel: 'Desafio de planta',
      architectureLabel: 'Arquitetura implementada',
      impactLabel: 'Métricas de desempenho',
      backToPortfolio: 'Ver todos os estudos de caso',
    },
    newsPage: {
      seoTitle: 'Novidades Técnicas e Blog Industrial | HDS Technology S.R.L.',
      seoDescription: 'Artigos técnicos sobre armazéns inteligentes, metrologia portátil Romer/Hexagon e modernização de CLP na Indústria 5.0.',
      eyebrow: 'Centro de Conhecimento',
      title: 'Novidades técnicas e Indústria 5.0',
      subtitle: 'Publicações de engenharia sobre intralogística autônoma, metrologia em linha e modernização de automação industrial.',
      readArticle: 'Ler artigo completo',
      backToNews: 'Voltar para Novidades',
      publishedOn: 'Publicado em',
      readTimeSuffix: 'min de leitura',
    },
    contactPage: {
      seoTitle: 'Contato Técnico | HDS Technology S.R.L. — Córdoba, Argentina',
      seoDescription: 'Entre em contato com a equipe de engenharia da HDS Technology S.R.L. em Córdoba (+54 351 540 7482 / info@hds.cx) para projetos industriais.',
      eyebrow: 'Mesa de Engenharia',
      title: 'Envie sua consulta técnica',
      subtitle: 'Detalhe sua necessidade de automação, robótica, metrologia, segurança ou montagem industrial. Um engenheiro especialista avaliará o escopo.',
      directChannels: 'Canais diretos de planta',
      formTitle: 'Solicitação de avaliação técnica',
      formNote: 'Formulário autônomo com validação no cliente (simulação de envio pronta para integração com API ou CRM corporativo).',
      form: {
        nameLabel: 'Nome completo',
        namePlaceholder: 'Ex. Eng. Martín Sosa',
        companyLabel: 'Empresa / Planta',
        companyPlaceholder: 'Ex. Planta Automotiva Córdoba',
        emailLabel: 'Email corporativo',
        emailPlaceholder: 'nome@empresa.com',
        serviceLabel: 'Área de interesse',
        servicePlaceholder: 'Selecione um serviço',
        messageLabel: 'Escopo técnico ou consulta',
        messagePlaceholder: 'Descreva a linha produtiva, equipamentos atuais (CLP/robô), prazos estimados ou localização da planta...',
        submitButton: 'Enviar solicitação técnica',
        submitting: 'Validando e registrando consulta...',
        successTitle: 'Consulta técnica registrada com sucesso',
        successBody: 'Em um ambiente conectado ao backend corporativo, sua solicitação seria encaminhada à equipe de engenharia em Córdoba (info@hds.cx). Para contato imediato, utilize o telefone ou email direto.',
        resetButton: 'Enviar outra consulta',
        errorRequired: 'Este campo é obrigatório.',
        errorEmail: 'Informe um email válido.',
        errorMinMessage: 'Detalhe pelo menos 15 caracteres para avaliar seu escopo.',
      },
    },
  },
};
