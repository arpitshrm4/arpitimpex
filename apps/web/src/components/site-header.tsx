import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { trackConversion } from '@/lib/analytics';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products' },
  { to: '/about', label: 'About Us' },
  { to: '/process', label: 'Export Process' },
  { to: '/ironmongery-exporter-india', label: 'Ironmongery' },
  { to: '/blog', label: 'Blog' },
  { to: '/brochure', label: 'Brochure' },
  { to: '/contact', label: 'Contact' },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const isFrench = location.pathname === '/fr' || location.pathname.startsWith('/fr/');

  return (
    <header
      className="site-header"
      style={{
        backgroundColor: '#ffffff',
        background: '#ffffff',
      }}
    >
      <Link className="brand" to="/">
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
          <small>ALIGARH · SOURCING · EXPORTS</small>
        </span>
      </Link>

      <nav
        className={`site-nav ${open ? 'is-open' : ''}`}
        aria-label="Main Navigation"
      >
        {NAV_LINKS.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/'}
            className={({ isActive }) => (isActive ? 'active' : '')}
            onClick={() => setOpen(false)}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="header-actions">
        <div className="lang-switcher" role="group" aria-label="Language switcher">
          <Link
            to="/"
            className={`lang-switch-link ${!isFrench ? 'is-active' : ''}`}
            hrefLang="en"
            aria-current={!isFrench ? 'true' : undefined}
          >
            EN
          </Link>
          <span className="lang-switch-sep" aria-hidden="true">|</span>
          <Link
            to="/fr"
            className={`lang-switch-link ${isFrench ? 'is-active' : ''}`}
            hrefLang="fr"
            aria-current={isFrench ? 'true' : undefined}
          >
            FR
          </Link>
        </div>
        <Link
          className="header-cta"
          to="/contact"
          onClick={() => trackConversion('quote_request_click', { source: 'header' })}
        >
          {isFrench ? 'Devis B2B' : 'Request Quote'} <ArrowUpRight size={15} />
        </Link>
        <button
          type="button"
          className="mobile-menu-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}
