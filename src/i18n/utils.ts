import { defaultLocale, languages, ui, type Locale } from './ui';

export function isValidLocale(lang: string | undefined): lang is Locale {
  return Boolean(lang && lang in languages);
}

export function getLocale(lang: string | undefined): Locale {
  return isValidLocale(lang) ? lang : defaultLocale;
}

export function useTranslations(lang: Locale) {
  return ui[lang] ?? ui[defaultLocale];
}

export type PageSection = 'home' | 'company' | 'services' | 'portfolio' | 'news' | 'contact';

export function getLocalizedPath(lang: Locale, section: PageSection, slug?: string): string {
  const base = `/${lang}`;
  switch (section) {
    case 'home':
      return `${base}/`;
    case 'company':
      return `${base}/company/`;
    case 'services':
      return slug ? `${base}/services/${slug}/` : `${base}/services/`;
    case 'portfolio':
      return slug ? `${base}/portfolio/${slug}/` : `${base}/portfolio/`;
    case 'news':
      return slug ? `${base}/news/${slug}/` : `${base}/news/`;
    case 'contact':
      return `${base}/contact/`;
  }
}

export function extractSlug(entryId: string): string {
  // Astro content loader ids look like "es/metrologia" or "es/metrologia.mdx"
  const parts = entryId.split('/');
  const file = parts[parts.length - 1] ?? entryId;
  return file.replace(/\.(mdx?|json)$/, '');
}

export const clientPartners = [
  { slug: 'stellantis', name: 'Stellantis', sector: 'Automotive OEM' },
  { slug: 'peugeot', name: 'Peugeot', sector: 'Automotive OEM' },
  { slug: 'prestige', name: 'Prestige Auto | Mercedes-Benz', sector: 'Automotive & Mobility' },
  { slug: 'mercedes', name: 'Mercedes-Benz', sector: 'Automotive OEM' },
  { slug: 'roggio', name: 'Grupo Roggio', sector: 'Infrastructure' },
  { slug: 'maxion-montich', name: 'Maxion Montich', sector: 'Structural Chassis' },
  { slug: 'coca-cola', name: 'Coca-Cola', sector: 'Beverage Automation' },
  { slug: 'nucleoelectrica', name: 'Nucleoeléctrica Argentina S.A.', sector: 'Energy & Nuclear' },
  { slug: 'toyota', name: 'Toyota', sector: 'Automotive OEM' },
  { slug: 'volkswagen', name: 'Volkswagen', sector: 'Automotive OEM' },
  { slug: 'nissan', name: 'Nissan', sector: 'Automotive OEM' },
  { slug: 'renault', name: 'Renault', sector: 'Automotive OEM' },
  { slug: 'ford', name: 'Ford', sector: 'Automotive OEM' },
  { slug: 'iveco', name: 'Iveco', sector: 'Commercial Vehicles' },
  { slug: 'citroen', name: 'Citroën', sector: 'Automotive OEM' },
  { slug: 'fca', name: 'FCA', sector: 'Automotive Group' },
  { slug: 'gm', name: 'General Motors', sector: 'Automotive OEM' },
  { slug: 'magneti-marelli', name: 'Magneti Marelli', sector: 'Tier-1 Systems' },
  { slug: 'gestamp', name: 'Gestamp', sector: 'Body-in-White' },
  { slug: 'lear', name: 'Lear Corporation', sector: 'Automotive Seating' },
  { slug: 'metalsa', name: 'Metalsa', sector: 'Structural Chassis' },
  { slug: 'maxion', name: 'Maxion', sector: 'Wheels & Chassis' },
  { slug: 'aethra', name: 'Aethra', sector: 'Stamping & Tooling' },
  { slug: 'holcim', name: 'Holcim', sector: 'Cement & Materials' },
  { slug: 'international', name: 'International', sector: 'Heavy Trucks' },
  { slug: 'cliba', name: 'Cliba', sector: 'Environmental Services' },
  { slug: 'cotac', name: 'Cotac', sector: 'Logistics & Industrial' },
  { slug: 'gob-cordoba', name: 'Gobierno de Córdoba', sector: 'Public Infrastructure' },
] as const;

export function getNewsImageBasePath(translationKey: string): string {
  switch (translationKey) {
    case 'news-01-almacenes-inteligentes':
      return '/images/news/almacenes-inteligentes';
    case 'news-02-metrologia-alta-precision':
      return '/images/news/metrologia-arm';
    default:
      return '/images/news/plc-fluke-industria5';
  }
}

/**
 * Formats a page title to remain under 60 characters (~580px SERP width)
 * while preserving the HDS Technology brand suffix whenever possible.
 */
export function formatSeoTitle(primary: string, fallbackShort?: string, maxLen = 54): string {
  const clean = primary.trim();
  const fullBrand = `${clean} | HDS Technology`;
  if (fullBrand.length <= maxLen) return fullBrand;

  const shortBrand = `${clean} | HDS`;
  if (shortBrand.length <= maxLen) return shortBrand;

  if (fallbackShort) {
    const shortWithFullBrand = `${fallbackShort.trim()} | HDS Technology`;
    if (shortWithFullBrand.length <= maxLen) return shortWithFullBrand;

    const shortWithShortBrand = `${fallbackShort.trim()} | HDS`;
    if (shortWithShortBrand.length <= maxLen) return shortWithShortBrand;
  }

  const suffix = ' | HDS';
  const budget = maxLen - suffix.length;
  const sliced = clean.slice(0, budget);
  const lastSpace = sliced.lastIndexOf(' ');
  const trimmed = (lastSpace > budget * 0.5 ? sliced.slice(0, lastSpace) : sliced).replace(/[\s:,\-–—/]+$/, '');
  return `${trimmed}${suffix}`;
}

/**
 * Ensures meta descriptions stay within the ~160-character SERP snippet budget.
 */
export function formatSeoDescription(description: string, maxLen = 160): string {
  const clean = description.trim();
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  const trimmed = (lastSpace > maxLen * 0.6 ? sliced.slice(0, lastSpace) : sliced).replace(/[\s:,\-–—/;]+$/, '');
  return `${trimmed}…`;
}
