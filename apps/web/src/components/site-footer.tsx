import { Link, useLocation } from 'react-router';
import { Phone, Mail, ArrowRight } from 'lucide-react';
import { categories, companyInfo } from '@/data/catalogue';
import { trackConversion } from '@/lib/analytics';
import { FR_CATEGORY_NAMES, getLangFromPathname, localizePath, stripLangPrefix } from '@/lib/i18n';

export function SiteFooter() {
  const location = useLocation();
  const lang = getLangFromPathname(location.pathname);
  const isFr = lang === 'fr';
  const lp = (path: string) => localizePath(path, lang);
  const altLangPath = isFr ? stripLangPrefix(location.pathname) : localizePath(location.pathname, 'fr');

  return (
    <footer>
      <div className="footer-grid">
        <div>
          <Link to={lp('/')} className="footer-brand">
            <img
              src="/images/logo.webp"
              alt="Arpit Impex"
              className="footer-logo-img"
              width="36"
              height="36"
            />
            <span>ARPIT IMPEX<span className="gold">.</span></span>
          </Link>
          <p>
            {isFr
              ? 'Fabricant et exportateur de quincaillerie architecturale basé à Aligarh, Inde. Serrures, boîtiers à mortaiser, cylindres, poignées et pentures pour acheteurs B2B.'
              : 'Architectural door hardware manufacturer and export supply partner based in Aligarh, India. Supplying door locks, mortise lock bodies, cylinders, and handles to B2B buyers.'}
          </p>
          <small>
            {isFr
              ? 'Commandes en gros · Spécifications techniques · OEM sur mesure · Coordination export'
              : 'Bulk enquiries · Product specifications · Customization discussions · Export coordination'}
          </small>
        </div>
        <div>
          <h3>{isFr ? 'Explorer' : 'Explore'}</h3>
          <Link to={lp('/products')}>{isFr ? 'Tous les produits' : 'All Products'}</Link>
          <Link to={lp('/blog')}>{isFr ? 'Blog & guides sourcing' : 'Blog & Sourcing Guides'}</Link>
          <Link to={lp('/guides')}>{isFr ? 'Guides techniques' : 'Technical Reference Guides'}</Link>
          <Link to={lp('/oem-private-label')}>{isFr ? 'OEM & outillage sur mesure' : 'OEM & Custom Tooling'}</Link>
          <Link to={lp('/quality-inspection')}>{isFr ? 'Qualité & inspection' : 'Quality & Inspection'}</Link>
          <Link to={lp('/process')}>{isFr ? 'Processus d’export' : 'Export Process'}</Link>
          <Link to={lp('/ironmongery-exporter-india')}>{isFr ? 'Exportateur quincaillerie' : 'Ironmongery Exporter'}</Link>
          <Link to={lp('/faq')}>{isFr ? 'FAQ Export' : 'Export FAQs'}</Link>
          <Link to={altLangPath} hrefLang={isFr ? 'en' : 'fr'}>
            {isFr ? 'English version (EN)' : 'Version française (FR)'}
          </Link>
          <Link to={lp('/about')}>{isFr ? 'À propos' : 'About Us'}</Link>
          <Link to={lp('/contact')}>{isFr ? 'Demander un devis B2B' : 'Request a B2B Quote'}</Link>
        </div>
        <div>
          <h3>{isFr ? 'Catégories de produits' : 'Product Categories'}</h3>
          {categories.map((c) => (
            <Link key={c.id} to={lp(`/category/${c.id}`)}>
              {isFr ? (FR_CATEGORY_NAMES[c.id] ?? c.name) : c.name}
            </Link>
          ))}
        </div>
        <div>
          <h3>{isFr ? 'Contact direct' : 'Get in Touch'}</h3>
          <p>
            <strong>{companyInfo.name}</strong>
            <br />
            {companyInfo.location}
          </p>
          <p style={{ marginTop: '-4px', marginBottom: '8px' }}>
            <a
              href={companyInfo.googleBusinessUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'var(--bronze)', fontSize: '12px', textDecoration: 'none', fontWeight: 600 }}
            >
              {isFr ? '📍 Voir sur Google Maps →' : '📍 View on Google Maps →'}
            </a>
          </p>
          <div className="footer-contact-list">
            <div className="footer-contact-item">
              <span style={{ color: 'var(--quiet)', fontSize: '12px' }}>Contact:</span>
              <strong style={{ color: 'var(--navy)', fontSize: '12px' }}>{companyInfo.contactPerson}</strong>
            </div>
            <div className="footer-contact-item">
              <Phone size={14} style={{ color: 'var(--bronze)', flexShrink: 0 }} />
              <a
                href={`tel:${companyInfo.phone}`}
                className="footer-contact-link"
                onClick={() => trackConversion('phone_click', { source: isFr ? 'fr_footer' : 'footer' })}
              >
                {companyInfo.phone}
              </a>
            </div>
            <div className="footer-contact-item">
              <Mail size={14} style={{ color: 'var(--bronze)', flexShrink: 0 }} />
              <a
                href={`mailto:${companyInfo.email}`}
                className="footer-contact-link"
                onClick={() => trackConversion('email_click', { source: isFr ? 'fr_footer' : 'footer' })}
              >
                {companyInfo.email}
              </a>
            </div>
          </div>
          <div className="footer-whatsapp-card">
            <a
              href="https://wa.me/918285687940"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-qr-img-link"
              title={isFr ? 'Ouvrir WhatsApp avec Arpit Impex' : 'Open WhatsApp chat with Arpit Impex'}
              aria-label={isFr ? 'Scanner ou cliquer le QR code WhatsApp' : 'Scan or click WhatsApp QR Code'}
            >
              <img
                src="/images/whatsapp-qr.webp"
                alt={isFr ? 'QR code WhatsApp pour contact rapide' : 'Scan WhatsApp QR code for quick business connect'}
                width="64"
                height="64"
                className="footer-qr-code"
                loading="lazy"
              />
            </a>
            <div className="footer-qr-info">
              <span className="footer-qr-title">{isFr ? 'Connexion WhatsApp rapide' : 'Quick WhatsApp Connect'}</span>
              <span className="footer-qr-sub">
                {isFr ? 'Scannez le QR ou cliquez pour discuter' : 'Scan QR or click to chat with sales desk'}
              </span>
              <a
                href="https://wa.me/918285687940"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-qr-link"
                onClick={() => trackConversion('whatsapp_click', { source: isFr ? 'fr_footer' : 'footer' })}
              >
                {isFr ? 'Discuter' : 'Chat'}: +91 8285687940 ↗
              </a>
            </div>
          </div>
          <Link
            to={lp('/contact')}
            className="footer-enquiry-btn"
            onClick={() => trackConversion('quote_request_click', { source: isFr ? 'fr_footer' : 'footer' })}
          >
            {isFr ? 'Envoyer une demande directe' : 'Send Direct Enquiry'} <ArrowRight size={14} />
          </Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>
          {isFr
            ? '© 2026 Arpit Impex. Demandes B2B · Fabrication et exportation depuis Aligarh, Inde'
            : '© 2026 Arpit Impex. B2B hardware enquiries · Manufacturing and export supply from Aligarh, India'}
        </span>
        <div>
          <Link to={lp('/privacy')}>{isFr ? 'Confidentialité' : 'Privacy Policy'}</Link>
          <Link to={lp('/terms')}>{isFr ? 'Conditions générales' : 'Terms & Conditions'}</Link>
        </div>
      </div>
    </footer>
  );
}
