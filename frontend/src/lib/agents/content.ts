import {getLocalizedPath, type Locale} from '../../i18n/routes'
import {absoluteUrl} from '../seo/siteUrl'

/** Plain-text/markdown versions of key pages for AI agents and LLM crawlers. */
export function homeMarkdown(locale: Locale, siteUrl: string): string {
  const u = (key: Parameters<typeof getLocalizedPath>[1]) =>
    absoluteUrl(getLocalizedPath(locale, key), siteUrl)

  if (locale === 'en') {
    return `# Vertebra — Manage your commercial and industrial properties with AI, no spreadsheets

Vertebra is a property management platform for owners and administrators of commercial and industrial real estate in Latin America. It brings contracts, maintenance, billing and payments into one place and uses AI to automate the repetitive work.

## Key pages

- [Modules](${u('modules')}): contracts, maintenance, billing, collections and payments.
- [Benefits](${u('benefits')}): what owners and administrators gain.
- [AI](${u('ai')}): how Vertebra's artificial intelligence automates property operations.
- [ROI calculator](${u('roiCalculator')}): estimate the savings for your portfolio.
- [Pricing](${u('pricing')})
- [About](${u('about')})
- [Book a demo](${u('agenda')})

## Contact

- Book a demo: ${u('agenda')}
- Contact: ${u('contact')}
`
  }

  return `# Vertebra — Administra tus propiedades comerciales e industriales con IA, sin hojas de cálculo

Vertebra es una plataforma de administración de propiedades para propietarios y administradores de inmuebles comerciales e industriales en Latinoamérica. Reúne contratos, mantenimientos, facturación y pagos en un solo lugar y usa inteligencia artificial para automatizar el trabajo repetitivo.

## Páginas clave

- [Módulos](${u('modules')}): contratos, mantenimientos, facturación, cobranza y pagos.
- [Beneficios](${u('benefits')}): qué ganan propietarios y administradores.
- [IA](${u('ai')}): cómo la inteligencia artificial de Vertebra automatiza la operación.
- [Calculadora ROI](${u('roiCalculator')}): estima el ahorro para tu portafolio.
- [Precios](${u('pricing')})
- [Nosotros](${u('about')})
- [Solicita una demo](${u('agenda')})

## Contacto

- Solicita una demo: ${u('agenda')}
- Contacto: ${u('contact')}
`
}

export function llmsTxt(siteUrl: string): string {
  const es = (k: Parameters<typeof getLocalizedPath>[1]) => absoluteUrl(getLocalizedPath('es', k), siteUrl)
  const en = (k: Parameters<typeof getLocalizedPath>[1]) => absoluteUrl(getLocalizedPath('en', k), siteUrl)
  return `# Vertebra

> Proptech mexicana con una plataforma web para administrar propiedades comerciales e industriales: contratos, mantenimientos, facturación y pagos en un solo lugar, con un asistente de IA llamado Eva. / Mexican proptech with a web platform to manage commercial and industrial properties: contracts, maintenance, billing and payments in one place, with an AI assistant called Eva.

- Para quién es: propietarios, administradores e inquilinos de portafolios industriales y comerciales.
- Origen: nació de la experiencia de gestionar portafolios industriales y comerciales.
- El nombre se escribe "Vertebra" o "Vértebra".
- Demo: ${es('agenda')} · WhatsApp: +1 786 620 7272

## Qué hace la plataforma

- Propiedades: unidades y áreas del portafolio, con contratos asociados, pagos de servicios, metraje y documentación.
- Contratos: ciclo de vida de arrendamiento, compraventa, mantenimiento y otros, con control de vencimientos, ocupación e incrementos.
- Contable: pagos y cobros, y facturación automatizada.
- Mantenimiento: solicitudes de usuarios internos y externos, inspecciones periódicas, órdenes de trabajo, cotizaciones y activos.
- Mantenimiento predictivo y correctivo: Eva revisa los activos cada día y propone órdenes de trabajo e inspecciones antes de que venzan, según historial, kilometraje, horas de uso y fechas de servicio.
- Métricas y reportes: ocupación, finanzas y mantenimiento en tiempo real.
- Eva: asistente integrada con respuestas, sugerencias y acceso directo a la información.

## Páginas en español

- [Inicio (markdown)](${absoluteUrl('/es/index.md', siteUrl)}): resumen de Vertebra y páginas clave.
- [Módulos](${es('modules')}): funcionalidades de la plataforma.
- [Beneficios](${es('benefits')}): qué obtiene cada rol (propietario, inquilino, administrador).
- [IA](${es('ai')}): Eva, la asistente inteligente.
- [Calculadora ROI](${es('roiCalculator')}): estima el retorno para tu portafolio.
- [Precios](${es('pricing')})
- [Nosotros](${es('about')}): historia, fundadores y equipo.
- [Blog](${es('blog')}): artículos.
- [Centro de ayuda](${es('helpCenter')})
- [Contacto](${es('contact')})

## English pages

- [Home (markdown)](${absoluteUrl('/en/index.md', siteUrl)}): overview and key pages.
- [Modules](${en('modules')}): platform features.
- [Benefits](${en('benefits')}): value for owners, tenants and administrators.
- [AI](${en('ai')}): Eva, the AI assistant.
- [ROI calculator](${en('roiCalculator')}): estimate the return for your portfolio.
- [Pricing](${en('pricing')})
- [About](${en('about')}): story, founders and team.
- [Blog](${en('blog')})
- [Help center](${en('helpCenter')})
- [Contact](${en('contact')})
- [Book a demo](${en('agenda')})
`
}
