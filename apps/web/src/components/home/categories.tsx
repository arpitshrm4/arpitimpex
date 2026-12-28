import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { categories, products } from '@/data/catalogue';
import { localizePath } from '@/lib/i18n';

const FR_CATEGORY_COPY: Record<string, { name: string; description: string }> = {
  'door-locks': {
    name: 'Serrures de porte & serrures en applique',
    description: 'Serrures à 5 pênes, serrures à mortaiser multi-leviers et boîtiers acier doux.',
  },
  'door-handles': {
    name: 'Poignées de porte & tirants',
    description: 'Poignées zinc, laiton massif et inox en finitions or satiné, noir mat et antique.',
  },
  cylinders: {
    name: 'Cylindres européens & à mortaiser',
    description: 'Cylindres en laiton massif avec clés numérotées inox ou clés à points.',
  },
  'lock-bodies': {
    name: 'Boîtiers de serrure à mortaiser',
    description: 'Coffres étroits 20–25 mm aluminium et boîtiers standards jusqu’à 85 mm.',
  },
  hinges: {
    name: 'Pentures & charnières de portail',
    description: 'Pentures en T et charnières droites 150–350 mm pour portails et portes bois.',
  },
  'bolts-latches': {
    name: 'Verrous, targettes & loquets',
    description: 'Verrous coulissants galvanisés, loquets à anneau, Suffolk et moraillons.',
  },
  'brackets-anchors': {
    name: 'Équerres & pattes de scellement',
    description: 'Équerres 90°, plaques plates, pattes en Z et supports acier (3–5 mm).',
  },
};

export function Categories({ lang = 'en' }: { lang?: 'en' | 'fr' }) {
  const isFr = lang === 'fr';
  return (
    <section className="products-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">
            {isFr ? 'UN PARTENAIRE · QUINCAILLERIE ARCHITECTURALE' : 'ONE PARTNER · ARCHITECTURAL HARDWARE'}
          </p>
          <h2>{isFr ? 'Un seul partenaire. Plus de possibilités.' : 'One partner. More possibilities.'}</h2>
        </div>
        <div>
          <p className="section-heading-desc">
            {isFr
              ? 'Découvrez 7 catégories spécialisées fabriquées et exportées depuis Aligarh, Inde — des serrures de sécurité aux pentures robustes de portail.'
              : 'Explore 7 specialized manufacturing and sourcing categories from Aligarh, India — from high-security rim deadbolts to outdoor heavy-duty gate ironmongery.'}
          </p>
          <Link className="link-inline" to={localizePath('/products', lang)}>
            {isFr
              ? `Voir les ${products.length} produits du catalogue`
              : `View All ${products.length} Products in Catalogue`}{' '}
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>

      <div
        className="category-grid"
        role="region"
        aria-label={isFr ? 'Carrousel des catégories de produits' : 'Product Categories Carousel'}
      >
        {categories.map((c, i) => {
          const localized = isFr ? FR_CATEGORY_COPY[c.id] : undefined;
          const displayName = localized?.name ?? c.name;
          const displayDesc = localized?.description ?? c.description;
          return (
            <article key={c.id} className="category-card">
              <Link
                to={localizePath(`/category/${c.id}`, lang)}
                className="category-card-link"
              >
                <img
                  src={c.image}
                  alt={isFr ? `Catégorie ${displayName.toLowerCase()}` : `Representative ${c.name.toLowerCase()}`}
                  width="500"
                  height="435"
                  loading="lazy"
                  className="category-card-img"
                />
                <div className="category-overlay" />
                <div className="category-copy">
                  <span className="category-num">0{i + 1} / {isFr ? 'CATÉGORIE' : 'CATEGORY'}</span>
                  <h3>{displayName}</h3>
                  <p>{displayDesc}</p>
                  <span className="category-link-text">
                    {isFr ? 'Explorer la gamme' : 'Explore Collection'}{' '}
                    <span className="sr-only">{isFr ? displayName : `of ${c.name}`}</span>{' '}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}
