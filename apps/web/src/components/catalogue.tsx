import { Link, useLocation, useSearchParams } from 'react-router';
import { FileText, Printer, ArrowRight, ChevronRight } from 'lucide-react';
import { categories, products } from '@/data/catalogue';
import { ProductGrid } from '@/components/product-grid';
import { FR_CATEGORY_NAMES, getLangFromPathname, localizePath } from '@/lib/i18n';

export function Catalogue() {
  const [params] = useSearchParams();
  const location = useLocation();
  const lang = getLangFromPathname(location.pathname);
  const isFr = lang === 'fr';
  const category = params.get('category') || 'all';

  return (
    <section className="section catalogue">
      <nav className="pdp-breadcrumbs" aria-label={isFr ? 'Fil d’Ariane' : 'Breadcrumb'}>
        <Link to={localizePath('/', lang)}>{isFr ? 'Accueil' : 'Home'}</Link>
        <ChevronRight size={14} className="pdp-breadcrumb-sep" aria-hidden="true" />
        <span aria-current="page">{isFr ? 'Produits' : 'Products'}</span>
      </nav>

      <p className="eyebrow">
        {isFr
          ? 'QUINCAILLERIE ARCHITECTURALE & CATALOGUE EXPORT EN GROS'
          : 'WHOLESALE ARCHITECTURAL HARDWARE & EXPORT CATALOGUE'}
      </p>
      <h1>
        {isFr
          ? 'Quincaillerie architecturale, serrures et charnières en gros depuis l’Inde'
          : 'Wholesale Architectural Hardware, Door Locks & Hinges from India'}
      </h1>
      <p className="section-intro" style={{ maxWidth: '880px', lineHeight: '1.8' }}>
        {isFr
          ? `Parcourez notre catalogue export complet : ${products.length} serrures de porte, serrures à mortaiser, cylindres européens, poignées, pentures de portail, verrous galvanisés et équerres fabriqués à Aligarh, Inde. Arpit Impex fournit des plans dimensionnels, finitions sur mesure et emballage OEM pour importateurs et distributeurs.`
          : `Browse our comprehensive export catalogue of wholesale architectural hardware: ${products.length} architectural door locks, heavy duty mortise locks, precision euro cylinders, heritage door handles, heavy-duty T-hinges, cast iron ironmongery, galvanized padbolts, and gate latches manufactured in Aligarh, India. Serving international importers, regional building material wholesalers, and institutional contractors, Arpit Impex provides verified dimensional drawings, surface electroplating options, and flexible OEM private-label packaging with full container export coordination.`}
      </p>

      {/* Prominent Digital Brochure Callout Banner */}
      <div className="catalogue-brochure-banner">
        <div className="brochure-banner-content">
          <span className="brochure-banner-tag">
            <FileText size={14} /> {isFr ? 'CATALOGUE NUMÉRIQUE OFFICIEL 2026' : 'OFFICIAL 2026 DIGITAL BROCHURE'}
          </span>
          <h2>
            {isFr
              ? 'Besoin de notre catalogue complet et de nos fiches techniques ?'
              : 'Looking for our Complete Product Brochure & Specification Sheets?'}
          </h2>
          <p>
            {isFr
              ? `Accédez au recueil complet des ${products.length} références de quincaillerie avec dimensions, finitions, mécanismes et fiches export prêtes à imprimer.`
              : `Access the full compendium of all ${products.length} catalogued architectural hardware and ironmongery items with detailed engineering dimensions, finish treatments, locking mechanisms, and print-ready export sheets.`}
          </p>
        </div>
        <div className="brochure-banner-actions">
          <Link to={localizePath('/brochure', lang)} className="button brochure-banner-btn">
            <Printer size={16} />
            <span>{isFr ? 'Ouvrir & imprimer le catalogue' : 'Open & Print Brochure'}</span>
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>

      <div className="filters">
        <Link
          to={localizePath('/products', lang)}
          className={category === 'all' ? 'selected' : ''}
        >
          {isFr ? `Tous les produits (${products.length})` : `All Products (${products.length})`}
        </Link>
        {categories.map((c) => (
          <Link
            key={c.id}
            to={localizePath(`/category/${c.id}`, lang)}
            className={category === c.id ? 'selected' : ''}
          >
            {isFr ? (FR_CATEGORY_NAMES[c.id] ?? c.name) : c.name}
          </Link>
        ))}
      </div>

      <p className="catalogue-note">
        {isFr
          ? 'Catalogue B2B en gros uniquement. Les spécifications dimensionnelles, échantillons de finitions et emballages export sont confirmés sur devis.'
          : 'Bulk B2B supply catalogue. Manufacturing status, dimensional specifications, finish samples, and export packaging details are confirmed on enquiry.'}
      </p>

      <ProductGrid category={category} lang={lang} />
    </section>
  );
}
