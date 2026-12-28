import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { trackConversion } from '@/lib/analytics';
import { getLangFromPathname, localizePath, stripLangPrefix } from '@/lib/i18n';

const EN_NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products' },
  { to: '/about', label: 'About Us' },
  { to: '/process', label: 'Export Process' },
  { to: '/ironmongery-exporter-india', label: 'Ironmongery' },
  { to: '/blog', label: 'Blog' },
  { to: '/brochure', label: 'Brochure' },
  { to: '/contact', label: 'Contact' },
];

const FR_NAV_LINKS = [
  { to: '/fr', label: 'Accueil' },
  { to: '/fr/products', label: 'Produits' },
  { to: '/fr/about', label: 'À propos' },
  { to: '/fr/process', label: 'Export' },
  { to: '/fr/ironmongery-exporter-india', label: 'Quincaillerie' },
  { to: '/fr/blog', label: 'Blog' },
  { to: '/fr/brochure', label: 'Catalogue' },
  { to: '/fr/contact', label: 'Contact' },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const lang = getLangFromPathname(location.pathname);
  const isFrench = lang === 'fr';
  const navLinks = isFrench ? FR_NAV_LINKS : EN_NAV_LINKS;

  const basePath = stripLangPrefix(location.pathname);
  const enTarget = `${basePath}${location.search}`;
  const frTarget = `${localizePath(basePath, 'fr')}${location.search}`;

  return (
    <header
      className="site-header"
      style={{
        backgroundColor: '#ffffff',
        background: '#ffffff',
      }}
    >
      <Link className="brand" to={isFrench ? '/fr' : '/'}>
        <img
          src="/images/logo.webp"
          alt="Arpit Impex Logo"
          className="brand-logo-img"
          width="36"
          height="36"
          style={{ aspectRatio: '1 / 1' }}
        />
        <span className="brand-text">
          ARPIT IMPEX
          <small>{isFrench ? 'ALIGARH · FABRICATION · EXPORT' : 'ALIGARH · SOURCING · EXPORTS'}</small>
        </span>
      </Link>

      <nav
        className={`site-nav ${open ? 'is-open' : ''}`}
        aria-label={isFrench ? 'Navigation principale' : 'Main Navigation'}
      >
        {navLinks.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/' || link.to === '/fr'}
            className={({ isActive }) => (isActive ? 'active' : '')}
            onClick={() => setOpen(false)}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="header-actions">
        <div className="lang-switcher" role="group" aria-label={isFrench ? 'Changer de langue' : 'Language switcher'}>
          <Link
            to={enTarget}
            className={`lang-switch-link ${!isFrench ? 'is-active' : ''}`}
            hrefLang="en"
            aria-current={!isFrench ? 'true' : undefined}
          >
            EN
          </Link>
          <span className="lang-switch-sep" aria-hidden="true">|</span>
          <Link
            to={frTarget}
            className={`lang-switch-link ${isFrench ? 'is-active' : ''}`}
            hrefLang="fr"
            aria-current={isFrench ? 'true' : undefined}
          >
            FR
          </Link>
        </div>
        <Link
          className="header-cta"
          to={localizePath('/contact', lang)}
          onClick={() => trackConversion('quote_request_click', { source: isFrench ? 'fr_header' : 'header' })}
        >
          {isFrench ? 'Devis B2B' : 'Request Quote'} <ArrowUpRight size={15} />
        </Link>
        <button
          type="button"
          className="mobile-menu-toggle"
          aria-label={open ? (isFrench ? 'Fermer le menu' : 'Close menu') : (isFrench ? 'Ouvrir le menu' : 'Open menu')}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}
