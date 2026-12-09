/**
 * Bilingual content + i18n helpers.
 *
 * `ui[lang]` is the single source of truth for all on-page copy.
 * English (`en`) is the default locale, served at `/`.
 * Spanish (`es`) is served under `/es`.
 */

export type Lang = 'en' | 'es';

export const defaultLang: Lang = 'en';
export const locales: Lang[] = ['en', 'es'];
export const languageNames: Record<Lang, string> = {
  en: 'English',
  es: 'Español',
};

/** Resolve the active locale from a URL pathname (`/es/...` => 'es'). */
export function getLangFromUrl(url: URL): Lang {
  const seg = url.pathname.split('/').filter(Boolean)[0];
  return seg === 'es' ? 'es' : 'en';
}

/** Strip the locale prefix, returning the canonical route ('/', '/blog', ...). */
export function stripLocale(pathname: string): string {
  const parts = pathname.split('/').filter(Boolean);
  if (parts[0] === 'es') parts.shift();
  return '/' + parts.join('/');
}

/** Build a localized href for a canonical route. */
export function localizeUrl(route: string, lang: Lang): string {
  const clean = route === '/' ? '' : route.replace(/\/+$/, '');
  return lang === 'en' ? clean || '/' : '/es' + clean;
}

export const ui = {
  en: {
    meta: {
      title: 'Mizolutions — Reliability engineering for critical cloud systems',
      description:
        'Senior SRE consultancy: fault-tolerant cloud architecture, observability, and Infrastructure as Code. Proven on Trinitrade, an algorithmic trading platform built to institutional standards.',
    },
    nav: {
      services: 'Services',
      case: 'Case study',
      method: 'Method',
      writing: 'Writing',
      about: 'About',
      contact: 'Contact',
    },
    hero: {
      kicker: 'Reliability engineering · Cloud · SRE',
      title: "Reliability engineering for systems that can't afford to fail.",
      subtitle:
        'Mizolutions is the engineering practice of a senior SRE designing fault-tolerant, observable, cost-disciplined cloud infrastructure — proven on Trinitrade, an algorithmic trading platform built to institutional standards.',
      ctaPrimary: 'Book a reliability review',
      ctaSecondary: 'Read the Trinitrade case study',
    },
    services: {
      heading: 'What I build',
      items: [
        {
          title: 'Cloud-Native Architecture',
          body: 'High-throughput cloud workloads on ECS Fargate, Postgres/Timescale, and event-driven backbones. Built to scale, billed for what you actually run.',
        },
        {
          title: 'SRE & Observability',
          body: 'SLOs, actionable alerting, and end-to-end tracing that turn 3 a.m. pages into 9 a.m. post-mortems. Real signals, not log soup.',
        },
        {
          title: 'Infrastructure as Code',
          body: 'Every environment reproducible from one `cdk deploy`. Immutable deploys, blast-radius isolation, and disaster recovery you have actually tested.',
        },
      ],
    },
    caseStudy: {
      kicker: 'Case study',
      title: 'Trinitrade — production-grade reliability on a $100 budget',
      body: "An algorithmic trading platform that ran entirely in the cloud on ECS Fargate and PostgreSQL, provisioned end-to-end as code with CDK. Trinitrade is not a get-rich product — it doesn't make money, and I can prove I was rigorous about that. It is a proving ground for the reliability engineering I bring to clients: immutable deploys, SLO-backed alerting, a tamper-evident audit chain, chaos drills, and ruthless cost discipline.",
      metrics: [
        { value: '19', label: 'CloudFormation stacks — 100% IaC' },
        { value: '11', label: 'Grafana dashboards: infra · money path · SLOs' },
        { value: '7/7', label: 'strategy families tested → NO-GO, and I stopped' },
        { value: 'Mon–Fri', label: 'on only in market hours — off-hours ≈ $0' },
      ],
      captionGrafana: 'Sanitized Grafana — order latency & fill ratio',
      captionCloudwatch: 'Sanitized CloudWatch — SLO alarm, healthy',
      note: 'Dashboards and alarms shown are sanitized production captures. No P&L, no account identifiers.',
      cta: 'Read the full case study',
    },
    method: {
      kicker: 'Method',
      title: 'How I work',
      body: 'I treat infrastructure as a product: immutable deployments, declarative state, and pipelines that fail loudly before they fail silently. Every change is reversible, every cost line is justified, and every system ships with the observability to prove it works — and the runbooks for when it does not.',
      principles: [
        {
          title: 'Immutable & declarative',
          body: 'Environments rebuilt from code, never patched by hand. The repo is the source of truth.',
        },
        {
          title: 'Cost-disciplined',
          body: 'Every resource justified; scale-to-zero where it makes sense. Reliability without a runaway bill.',
        },
        {
          title: 'Observable by default',
          body: 'SLOs, tracing, and runbooks ship with the system — not bolted on after the incident.',
        },
      ],
    },
    about: {
      kicker: 'About',
      title: 'The engineer behind Mizolutions',
      body: "I'm Misael Tenorio, a Senior DevOps & Site Reliability Engineer with 17 years in IT — 12 of them in SRE & DevOps. I architect high-availability cloud environments on AWS and Azure, with a focus on Infrastructure as Code, observability, and FinOps.",
      ctaProfile: 'View my CV',
      ctaPdf: 'Download PDF ↓',
    },
    newsletter: {
      title: 'The Reliability Log',
      body: 'Field notes on cloud architecture, observability, and the incidents that taught me something. No growth hacks, no fluff — just engineering. One email when there is something worth your inbox.',
      placeholder: 'you@company.com',
      button: 'Subscribe',
      note: 'No spam. Unsubscribe anytime.',
    },
    blog: {
      title: 'Writing',
      subtitle: 'Engineering notes, architecture decisions, and post-mortems.',
      empty: 'No posts published yet. The first one is in the oven.',
      readMore: 'Read',
      backToList: '← All writing',
    },
    footer: {
      tagline: 'Reliability engineering for critical cloud systems.',
      builtWith: 'Built with Astro. Deployed on Vercel. Zero stock photos.',
      rights: 'All rights reserved.',
    },
    a11y: {
      skip: 'Skip to content',
      langSwitch: 'Switch language',
    },
  },

  es: {
    meta: {
      title: 'Mizolutions — Ingeniería de confiabilidad para sistemas cloud críticos',
      description:
        'Consultoría SRE senior: arquitectura cloud tolerante a fallos, observabilidad e Infraestructura como Código. Probada en Trinitrade, una plataforma de trading algorítmico con estándares institucionales.',
    },
    nav: {
      services: 'Servicios',
      case: 'Caso de estudio',
      method: 'Método',
      writing: 'Blog',
      about: 'Sobre mí',
      contact: 'Contacto',
    },
    hero: {
      kicker: 'Ingeniería de confiabilidad · Cloud · SRE',
      title: 'Ingeniería de confiabilidad para sistemas que no se pueden permitir fallar.',
      subtitle:
        'Mizolutions es la práctica de ingeniería de un SRE senior que diseña infraestructura cloud tolerante a fallos, observable y con disciplina de costos — probada en Trinitrade, una plataforma de trading algorítmico construida con estándares institucionales.',
      ctaPrimary: 'Agenda una revisión de confiabilidad',
      ctaSecondary: 'Lee el caso de estudio de Trinitrade',
    },
    services: {
      heading: 'Qué construyo',
      items: [
        {
          title: 'Arquitectura Cloud-Native',
          body: 'Cargas cloud de alto rendimiento sobre ECS Fargate, Postgres/Timescale y backbones orientados a eventos. Diseñadas para escalar, facturadas por lo que realmente usas.',
        },
        {
          title: 'SRE y Observabilidad',
          body: 'SLOs, alertas accionables y trazas de extremo a extremo que convierten pages de las 3 a.m. en post-mortems de las 9 a.m. Señales reales, no sopa de logs.',
        },
        {
          title: 'Infraestructura como Código',
          body: 'Cada entorno reproducible desde un solo `cdk deploy`. Despliegues inmutables, aislamiento de blast-radius y recuperación ante desastres que sí has probado.',
        },
      ],
    },
    caseStudy: {
      kicker: 'Caso de estudio',
      title: 'Trinitrade — confiabilidad de grado producción con un presupuesto de $100',
      body: 'Una plataforma de trading algorítmico que corrió por completo en la nube sobre ECS Fargate y PostgreSQL, aprovisionada de extremo a extremo como código con CDK. Trinitrade no es un producto de enriquecimiento rápido — no gana dinero, y puedo demostrar que fui riguroso al respecto. Es un campo de pruebas para la ingeniería de confiabilidad que llevo a mis clientes: despliegues inmutables, alertas respaldadas por SLOs, una cadena de auditoría a prueba de manipulación, chaos drills y disciplina de costos sin concesiones.',
      metrics: [
        { value: '19', label: 'stacks de CloudFormation — 100% IaC' },
        { value: '11', label: 'dashboards de Grafana: infra · ruta del dinero · SLOs' },
        { value: '7/7', label: 'familias de estrategia probadas → NO-GO, y paré' },
        { value: 'Lun–Vie', label: 'ON solo en horario de mercado — fuera ≈ $0' },
      ],
      captionGrafana: 'Grafana sanitizado — latencia de orden y ratio de fills',
      captionCloudwatch: 'CloudWatch sanitizado — alarma de SLO, sana',
      note: 'Los dashboards y alarmas mostrados son capturas de producción sanitizadas. Sin P&L, sin identificadores de cuenta.',
      cta: 'Lee el caso de estudio completo',
    },
    method: {
      kicker: 'Método',
      title: 'Cómo trabajo',
      body: 'Trato la infraestructura como un producto: despliegues inmutables, estado declarativo y pipelines que fallan ruidosamente antes de fallar en silencio. Cada cambio es reversible, cada línea de costo está justificada y cada sistema se entrega con la observabilidad para demostrar que funciona — y los runbooks para cuando no.',
      principles: [
        {
          title: 'Inmutable y declarativo',
          body: 'Entornos reconstruidos desde código, nunca parcheados a mano. El repo es la fuente de verdad.',
        },
        {
          title: 'Disciplina de costos',
          body: 'Cada recurso justificado; scale-to-zero donde tiene sentido. Confiabilidad sin una factura desbocada.',
        },
        {
          title: 'Observable por defecto',
          body: 'SLOs, trazas y runbooks se entregan con el sistema — no atornillados después del incidente.',
        },
      ],
    },
    about: {
      kicker: 'Sobre mí',
      title: 'El ingeniero detrás de Mizolutions',
      body: 'Soy Misael Tenorio, Ingeniero Senior DevOps y SRE con 17 años en TI — 12 de ellos en SRE y DevOps. Diseño entornos cloud de alta disponibilidad en AWS y Azure, con foco en Infraestructura como Código, observabilidad y FinOps.',
      ctaProfile: 'Ver mi CV',
      ctaPdf: 'Descargar PDF ↓',
    },
    newsletter: {
      title: 'The Reliability Log',
      body: 'Notas de campo sobre arquitectura cloud, observabilidad y los incidentes que me enseñaron algo. Sin growth hacks, sin relleno — solo ingeniería. Un correo cuando haya algo que valga tu bandeja.',
      placeholder: 'tu@empresa.com',
      button: 'Suscribirme',
      note: 'Sin spam. Cancela cuando quieras.',
    },
    blog: {
      title: 'Blog',
      subtitle: 'Notas de ingeniería, decisiones de arquitectura y post-mortems.',
      empty: 'Aún no hay posts publicados. El primero está en el horno.',
      readMore: 'Leer',
      backToList: '← Todo el blog',
    },
    footer: {
      tagline: 'Ingeniería de confiabilidad para sistemas cloud críticos.',
      builtWith: 'Hecho con Astro. Desplegado en Vercel. Cero fotos de stock.',
      rights: 'Todos los derechos reservados.',
    },
    a11y: {
      skip: 'Saltar al contenido',
      langSwitch: 'Cambiar idioma',
    },
  },
} as const;
