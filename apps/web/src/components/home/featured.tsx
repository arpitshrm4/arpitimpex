import { Link } from 'react-router';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ProductGrid } from '@/components/product-grid';
import { products } from '@/data/catalogue';
import { localizePath } from '@/lib/i18n';

const FEATURED_SLUGS = [
  'j-lock-mild-steel-door-penta-bolt-lock-set',
  '6-lever-zinc-alloy-single-chal-mortise-lock',
  'euro-cylinder-lock-numbered-keys',
  '160mm-brushed-gold-door-handle',
  'matte-black-heavy-duty-t-hinge',
  'heavy-duty-galvanized-sliding-barrel-bolt-latch',
  'heavy-duty-black-metal-hasp-hinge-latch',
  'solid-brass-architectural-barrel-tower-bolt',
];

export function Featured({ lang = 'en' }: { lang?: 'en' | 'fr' }) {
  const isFr = lang === 'fr';
  const featuredProducts = FEATURED_SLUGS
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <section className="featured-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">{isFr ? 'SÉLECTION EXPORT' : 'CURATED EXPORT HIGHLIGHTS'}</p>
          <h2>{isFr ? 'Les produits que nous recommandons en priorité.' : 'Products we recommend first.'}</h2>
        </div>
        <div>
          <p className="section-heading-desc">
            {isFr
              ? 'Serrures architecturales, cylindres en laiton, poignées et pentures forgées plébiscités par nos importateurs et distributeurs.'
              : 'High-demand architectural locks, brass cylinders, handles, and forged gate ironmongery proven with overseas buyers and bulk distributors.'}
          </p>
          <Link to={localizePath('/products', lang)} className="link-inline">
            {isFr ? `Explorer les ${products.length} produits` : `Explore All ${products.length} Products`} <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>

      <ProductGrid items={featuredProducts} limit={8} firstCover={true} lang={lang} />

      <div className="featured-bottom-cta">
        <Link to={localizePath('/products', lang)} className="button button-dark">
          {isFr
            ? `Parcourir le catalogue export (${products.length} réf.)`
            : `Browse Full Export Catalogue (${products.length} Items)`}{' '}
          <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}
