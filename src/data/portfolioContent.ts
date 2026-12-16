// Fuente única de verdad del portfolio de Diego Olate (diciembre de 2026).
// Actualiza aquí las cifras comprobables y enlaces en un solo lugar.

export interface NavAnchor {
  id: string;
  label: string;
}

export interface ProofMetric {
  value: string;
  label: string;
}

export interface ServiceBlock {
  number: string;
  icon: string;
  title: string;
  description: string;
  tags: string[];
}

export interface CaseShowcaseCard {
  id: string;
  badge: string;
  title: string;
  metrics: string;
  focusLabel: string;
  focusDetail: string;
  ctaLabel: string;
  url: string;
  icon: string;
  featured?: boolean;
}

export interface SystemCase {
  badge: string;
  icon: string;
  title: string;
  description: string;
}

export interface WorkflowStep {
  step: string;
  title: string;
  description: string;
  icon: string;
}

export interface SkillGroup {
  id: string;
  tier: 'primary' | 'secondary' | 'tertiary' | 'compact';
  icon: string;
  title: string;
  items: string[];
}

export const portfolioContent = {
  seo: {
    title: 'Diego Olate — Community Manager, contenido y automatización con IA en Málaga',
    description: 'Community Manager, creador de contenido y automatización con IA',
  },

  navigation: [
    { id: 'que-hago', label: 'Qué hago' },
    { id: 'caso-samoy', label: 'Caso Samoy' },
    { id: 'sistemas', label: 'Sistemas' },
    { id: 'trabajar-conmigo', label: 'Trabajar conmigo' },
    { id: 'contacto', label: 'Contacto' },
  ] as NavAnchor[],

  // 1. Portada
  hero: {
    name: 'Diego Olate',
    subtitle: 'Community Manager, creador de contenido y automatización con IA',
    body: 'Llevo 2 años creando contenido diario para un comercio de Málaga: estrategia, grabación, edición, publicación y comunidad en TikTok e Instagram. Mi vídeo más visto supera las 506.000 visualizaciones. Ahora quiero aplicar ese sistema —contenido que se ve, producido con constancia y apoyado en agentes de IA— a nuevos sectores y proyectos.',
    metaLine: 'Málaga, España · TikTok e Instagram · Vídeo corto · Motion graphics · Sistemas con IA',
    primaryCta: { label: 'Ver mi trabajo', href: '#caso-samoy' },
    secondaryCta: { label: 'Formas de trabajar conmigo', href: '#trabajar-conmigo' },
    photo: {
      src: '/profile.png',
      alt: 'Retrato de Diego Olate, Community Manager y creador de contenido en Málaga',
      locationLabel: 'Ubicación',
      locationValue: 'Málaga, España',
    },
  },

  // 2. Cifras comprobables (datos de diciembre de 2026 — actualizar aquí antes de enviar)
  metricsNote: 'Cifras de diciembre de 2026',
  metrics: [
    { value: '+506K', label: 'visualizaciones en mi vídeo más visto' },
    { value: '13K', label: 'seguidores en el TikTok que gestiono' },
    { value: '128K', label: '«me gusta» acumulados en TikTok' },
    { value: '2 años', label: 'de experiencia creando contenido a diario' },
  ] as ProofMetric[],

  // 3. Qué hago (4 bloques)
  whatIDo: {
    eyebrow: 'Qué hago',
    title: 'Contenido diario y sistemas que lo sostienen',
    blocks: [
      {
        number: '01',
        icon: 'forum',
        title: 'Gestión de redes y comunidad',
        description:
          'Planifico y publico contenido para TikTok e Instagram, respondo a la comunidad y adapto cada pieza al formato y al momento: campañas, novedades e información útil que la gente guarda y comparte.',
        tags: ['TikTok', 'Instagram', 'Calendario de contenido', 'Comunidad'],
      },
      {
        number: '02',
        icon: 'videocam',
        title: 'Producción de vídeo corto',
        description:
          'Grabo en el lugar, edito en CapCut y diseño en Canva. Trabajo el gancho de los primeros segundos, el ritmo y el cierre para que el vídeo se vea entero y se comparta.',
        tags: ['Reels y TikToks', 'Grabación', 'CapCut', 'Canva'],
      },
      {
        number: '03',
        icon: 'auto_awesome',
        title: 'Contenido y automatización con IA',
        description:
          'Diseño flujos con agentes en Google Antigravity: skills personalizadas, reglas de entorno y servidores MCP conectados a herramientas de diseño, vídeo y nube. Los uso para ideas, guiones, copies, variantes visuales y producción por lotes, con revisión humana antes de publicar.',
        tags: ['Google Antigravity', 'Agentes y skills', 'MCP', 'Gemini'],
      },
      {
        number: '04',
        icon: 'animation',
        title: 'Motion graphics por código',
        description:
          'Creo animaciones y piezas de campaña con HyperFrames, Remotion y EffectCraft, además de vídeo generativo con Google Flow. Formatos 9:16 y 1:1 con zonas seguras validadas, logos transparentes y exportaciones listas para publicar.',
        tags: ['HyperFrames', 'Remotion', 'EffectCraft', 'Google Flow', 'Lottie'],
      },
    ] as ServiceBlock[],
  },

  // 4. Caso de éxito: Samoy Nostrum (prueba, no destino)
  samoyCase: {
    eyebrow: 'Caso de éxito · Prueba de resultados',
    title: 'Samoy Nostrum: dos años de contenido diario',
    intro:
      'Samoy Nostrum, en el Parque Comercial Málaga Nostrum, es donde aprendí el oficio: producir contenido todos los días, con un negocio real detrás y una comunidad local que responde. Es mi prueba de resultados; las habilidades son las que llevo al siguiente proyecto, sea del sector que sea.',
    tasksHeading: 'Qué hago allí',
    tasks: [
      'Estrategia y calendario de contenido para TikTok e Instagram.',
      'Grabación y edición de vídeos cortos: producto, campañas de temporada, humor y contenido de servicio.',
      'Diseño de piezas y plantillas en Canva con identidad visual consistente.',
      'Atención a la comunidad y contenido útil para clientes de la zona.',
      'Sistemas con IA para acelerar ideas, guiones, variantes y producción por lotes.',
    ],
    resultsHeading: 'Resultados',
    results: [
      { highlight: '+506.000 visualizaciones', detail: 'Vídeo más visto' },
      { highlight: '+153.000 y +140.000 visualizaciones', detail: 'Otros vídeos destacados' },
      { highlight: '13.000 seguidores y 128.700 «me gusta»', detail: 'TikTok @samoy.nostrum' },
      { highlight: '132 publicaciones y 1.599 seguidores', detail: 'Instagram @samoynostrum' },
      { highlight: '74.500 visualizaciones en su primera tarde', detail: 'Vídeo navideño de diciembre de 2026' },
    ],
    showcasesHeading: 'Canales y pieza destacada',
    showcases: [
      {
        id: 'samoy-tiktok',
        badge: 'TikTok',
        title: '@samoy.nostrum',
        metrics: '13K seguidores · 128,7K me gusta · Vídeo top +506K',
        focusLabel: 'Pilares de formato',
        focusDetail: 'Producto · Humor · Campañas · Servicio',
        ctaLabel: 'Ver perfil en TikTok',
        url: 'https://www.tiktok.com/@samoy.nostrum',
        icon: 'play_circle',
      },
      {
        id: 'samoy-instagram',
        badge: 'Instagram',
        title: '@samoynostrum',
        metrics: '132 publicaciones · 1.599 seguidores',
        focusLabel: 'Enfoque',
        focusDetail: 'Reels · Carruseles · Diseño en Canva',
        ctaLabel: 'Ver perfil en Instagram',
        url: 'https://www.instagram.com/samoynostrum/',
        icon: 'photo_camera',
      },
      {
        id: 'samoy-navidad',
        badge: 'Pieza destacada · 9:16',
        title: 'Campaña Diciembre 2026',
        metrics: '74.500 visualizaciones en su primera tarde',
        focusLabel: 'Formato vertical',
        focusDetail: 'Vídeo navideño publicado en TikTok',
        ctaLabel: 'Ver vídeo navideño',
        url: 'https://www.tiktok.com/@samoy.nostrum/video/7718415347568643351',
        icon: 'movie',
        featured: true,
      },
    ] as CaseShowcaseCard[],
  },

  // 5. Habilidades que se trasladan a otros sectores
  sectors: {
    eyebrow: 'Habilidades transferibles',
    title: 'Lo que aprendí en retail sirve en cualquier sector',
    body: 'Vender contenido a diario en un comercio me enseñó lo que cualquier marca necesita: constancia, velocidad, lectura de la comunidad y piezas pensadas para el móvil. Esas habilidades se trasladan a turismo y ocio, inmobiliaria, salud y belleza, deporte, educación, servicios y tecnología. Cambia el producto; el sistema de contenido es el mismo.',
    list: [
      'Turismo y ocio',
      'Inmobiliaria',
      'Salud y belleza',
      'Deporte',
      'Educación',
      'Servicios',
      'Tecnología',
    ],
  },

  // 6. Sistemas y proyectos con IA (mini casos)
  systems: {
    eyebrow: 'Sistemas y proyectos con IA',
    title: 'Sistemas que construyo',
    cases: [
      {
        badge: 'Sistema interno',
        icon: 'hub',
        title: 'Factoría de campañas multi-agente',
        description:
          'Sistema de producción construido en Google Antigravity, con skills reutilizables y orquestación multi-agente. A partir de un briefing genera guiones, piezas 1:1 y 9:16 en Canva y renders de vídeo con zonas seguras validadas.',
      },
      {
        badge: 'Biblioteca interna',
        icon: 'movie_filter',
        title: 'Pipeline de motion graphics por código',
        description:
          'Biblioteca de recetas de animación con HyperFrames, Remotion y EffectCraft MCP para anuncios de temporada, animaciones de producto y logos con transparencia en MP4, ProRes con canal alfa y Lottie.',
      },
      {
        badge: 'Prototipos y herramientas internas',
        icon: 'terminal',
        title: 'Apps y herramientas de negocio',
        description:
          'Desarrollo asistido por agentes de aplicaciones web y utilidades internas con Next.js, React, TypeScript, Tailwind, Supabase y Vercel, además de herramientas de escritorio y Android.',
      },
    ] as SystemCase[],
    workflowHeading: 'Flujo de trabajo de principio a fin',
    workflowSteps: [
      {
        step: '01 · Briefing',
        title: 'Objetivo, formato y canales',
        description: 'Definición de mensaje, enfoque de campaña y requisitos para 9:16 y 1:1.',
        icon: 'assignment',
      },
      {
        step: '02 · Agentes y Skills',
        title: 'Guiones, copies y variantes',
        description: 'Orquestación multi-agente para estructurar ideas, textos y versiones por lote.',
        icon: 'smart_toy',
      },
      {
        step: '03 · Producción y Motion',
        title: 'Piezas 1:1 y 9:16 validadas',
        description: 'Generación de piezas, renders de animación y control de zonas seguras.',
        icon: 'layers',
      },
      {
        step: '04 · Criterio Humano',
        title: 'Revisión final y publicación',
        description: 'Ajuste de tono, validación visual y salida ordenada en cada canal.',
        icon: 'verified',
      },
    ] as WorkflowStep[],
  },

  // 7. Formas de trabajar conmigo (empresa o cliente)
  collaboration: {
    eyebrow: 'Colaboración',
    title: 'Dos formas de trabajar conmigo',
    inHouse: {
      badge: 'Para empresas',
      title: 'En tu equipo',
      body: 'Me incorporo a una empresa que necesite contenido constante y una comunidad atendida, aportando además los sistemas con IA que hacen la producción semanal más rápida y ordenada. Busco un proyecto donde crecer fuera del retail, en Málaga y su provincia.',
      ctaLabel: 'Hablemos de tu equipo',
      ctaHref: '#contacto',
    },
    client: {
      badge: 'Por proyecto o por meses',
      title: 'Como cliente',
      intro:
        'Trabajo por proyecto o por meses con negocios que necesitan contenido sin montar un departamento interno:',
      bullets: [
        {
          title: 'Gestión de contenido',
          detail: 'calendario, grabación, edición, publicación y comunidad en TikTok e Instagram.',
        },
        {
          title: 'Producción de vídeo y motion',
          detail: 'piezas de campaña en 9:16 y 1:1, animaciones y vídeo generativo.',
        },
        {
          title: 'Sistemas con IA',
          detail: 'skills, agentes y automatizaciones para que tu equipo produzca más rápido con el mismo criterio.',
        },
      ],
      ctaLabel: 'Hablemos de tu proyecto',
      ctaHref: '#contacto',
    },
  },

  // 8. Experiencia
  experience: {
    eyebrow: 'Experiencia',
    title: 'Trayectoria demostrable',
    role: 'Community Manager y creador de contenido',
    company: 'Samoy Nostrum, Málaga',
    period: '2 años de trayectoria · Actualidad',
    bullets: [
      'Gestión integral de TikTok e Instagram de un comercio local.',
      'Producción completa de vídeo corto: idea, grabación, edición y publicación.',
      'Diseño gráfico para redes y campañas en Canva.',
      'Atención a la comunidad y contenido de servicio.',
      'Creación de sistemas con agentes de IA para la producción de contenido.',
    ],
  },

  // 9. Habilidades y herramientas (orden y peso visual estricto)
  skills: {
    eyebrow: 'Habilidades y herramientas',
    title: 'Qué domino y en qué orden aporta valor',
    groups: [
      {
        id: 'community',
        tier: 'primary',
        icon: 'campaign',
        title: 'Community management y contenido',
        items: [
          'Estrategia y calendario para TikTok e Instagram',
          'Grabación y edición en CapCut',
          'Diseño en Canva Pro',
          'Comunidad y métricas',
          'Meta Business Suite',
        ],
      },
      {
        id: 'ai-automation',
        tier: 'secondary',
        icon: 'smart_toy',
        title: 'Automatización con IA y agentes',
        items: [
          'Google Antigravity',
          'Skills personalizadas y reglas .gemini',
          'Servidores MCP',
          'Orquestación multi-agente',
          'Automatización de navegador y lotes con JSON',
        ],
      },
      {
        id: 'motion',
        tier: 'tertiary',
        icon: 'motion_photos_auto',
        title: 'Motion graphics y producción con IA',
        items: [
          'HyperFrames',
          'Remotion',
          'EffectCraft MCP',
          'Google Flow, Veo y Nano Banana',
          'Canva y Affinity vía MCP',
          'Python y MediaPipe',
          'MP4, ProRes con alfa y Lottie',
        ],
      },
      {
        id: 'dev-audio',
        tier: 'compact',
        icon: 'code',
        title: 'Desarrollo y herramientas a medida',
        items: [
          'Next.js, React, TypeScript y Tailwind',
          'Supabase y Vercel',
          'Python/PySide6',
          'Capacitor Android',
          'Ableton Live vía MCP y procesamiento de audio en GPU',
        ],
      },
    ] as SkillGroup[],
  },

  // 10. Contacto
  contact: {
    eyebrow: 'Contacto',
    title: 'Hablemos',
    body: 'Si buscas a alguien para tu equipo o un socio de contenido para tu negocio, escríbeme y te enseño el trabajo en detalle. Estoy en Málaga y trabajo en toda la provincia; los sistemas con IA también los puedo montar en remoto.',
    email: 'diegoiolate3@gmail.com',
    threads: {
      label: 'Threads',
      handle: '@diegoiolate3',
      url: 'https://threads.net/@diegoiolate3',
    },
    linkedin: {
      label: 'LinkedIn',
      handle: 'diego-olate',
      url: 'https://linkedin.com/in/diego-olate',
    },
  },
} as const;
