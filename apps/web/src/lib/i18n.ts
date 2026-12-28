export type SiteLang = 'en' | 'fr';

export function getLangFromPathname(pathname: string): SiteLang {
  return pathname === '/fr' || pathname.startsWith('/fr/') ? 'fr' : 'en';
}

export function stripLangPrefix(pathname: string): string {
  if (pathname === '/fr' || pathname === '/fr/') return '/';
  if (pathname.startsWith('/fr/')) return pathname.slice(3);
  return pathname || '/';
}

export function localizePath(path: string, lang: SiteLang): string {
  if (
    !path.startsWith('/') ||
    path.startsWith('/images/') ||
    path.startsWith('/api/') ||
    path === '/sitemap.xml' ||
    path === '/robots.txt' ||
    path === '/llms.txt'
  ) {
    return path;
  }

  const base = stripLangPrefix(path);
  if (lang === 'fr') {
    return base === '/' ? '/fr' : `/fr${base}`;
  }
  return base;
}

export const FR_CATEGORY_NAMES: Record<string, string> = {
  'door-locks': 'Serrures de porte & serrures en applique',
  'door-handles': 'Poignées de porte & tirants',
  cylinders: 'Cylindres européens & à mortaiser',
  'lock-bodies': 'Boîtiers de serrure à mortaiser',
  hinges: 'Pentures & charnières de portail',
  'bolts-latches': 'Verrous, targettes & loquets',
  'brackets-anchors': 'Équerres & pattes de scellement',
};

export const FR_CATEGORY_SHORT_NAMES: Record<string, string> = {
  'door-locks': 'Serrures',
  'door-handles': 'Poignées',
  cylinders: 'Cylindres',
  'lock-bodies': 'Boîtiers',
  hinges: 'Pentures & charnières',
  'bolts-latches': 'Verrous & loquets',
  'brackets-anchors': 'Équerres & pattes',
};
