import { Link } from 'react-router';
import { ArrowRight, ArrowUpRight, ShieldCheck, Cog, FileText } from 'lucide-react';
import { images, products } from '@/data/catalogue';
import { trackConversion } from '@/lib/analytics';
import { localizePath } from '@/lib/i18n';

export function Hero({ lang = 'en' }: { lang?: 'en' | 'fr' }) {
  const isFr = lang === 'fr';
  return (
    <section className="hero">
      <picture className="hero-bg-picture">
        <source
          media="(max-width: 640px)"
          srcSet="/images/hero-penta-bolt-rim-lock-mobile.webp"
          type="image/webp"
          width="540"
          height="360"
        />
        <img
          src={images.hero}
          alt={
            isFr
              ? 'Serrure en applique 5 pênes J-Lock avec clés en acier inoxydable et gâche'
              : 'J-Lock penta-bolt rim door lock set with solid SS keys, strike box, and decorative escutcheon plate'
          }
          width="1024"
          height="682"
          fetchPriority="high"
          loading="eager"
          className="hero-bg-img"
          style={{ aspectRatio: '1024 / 682' }}
        />
      </picture>
      <div className="hero-shade" />

      <div className="hero-content">
        <p className="eyebrow light">
          <span>01</span>{' '}
          {isFr ? 'QUINCAILLERIE & EXPORT · ALIGARH, INDE' : 'ALIGARH HARDWARE & SOURCING SOLUTION'}
        </p>
        <h1>
          {isFr
            ? 'Exportateur de quincaillerie & serrures de porte depuis l’Inde'
            : 'Ironmongery & Door Hardware Exporter from India'}
          <br />
          <span className="hero-subheading">
            {isFr ? 'Approvisionnement simplifié.' : 'Sourcing made simpler.'}
          </span>
        </h1>
        <p className="hero-copy">
          {isFr
            ? 'Des serrures standards à l’outillage export sur mesure, Arpit Impex simplifie chaque étape : étude de plans, emboutissage de précision, emballage export et expédition depuis Aligarh, Inde.'
            : 'From standard locks to custom export tooling, Arpit Impex streamlines every step: drawing reviews, high-tolerance stamping, master carton packaging, and container delivery from Aligarh, India.'}
        </p>

        <div className="actions">
          <Link
            to={localizePath('/contact', lang)}
            className="button button-light"
            onClick={() => trackConversion('quote_request_click', { source: isFr ? 'fr_hero' : 'hero' })}
          >
            {isFr ? 'Demander un devis B2B' : 'Request a B2B Quote'} <ArrowRight size={16} />
          </Link>
          <Link to={localizePath('/products', lang)} className="button button-outline-light">
            {isFr ? `Explorer ${products.length} produits` : `Explore ${products.length} Products`} <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="hero-highlights">
          <div className="highlight-item">
            <Cog size={15} />
            <span>{isFr ? 'Outillage & presses' : 'Power Press Tooling'}</span>
          </div>
          <div className="highlight-item">
            <ShieldCheck size={15} />
            <span>{isFr ? 'Contrôle qualité' : 'Pre-Dispatch QC'}</span>
          </div>
          <div className="highlight-item">
            <FileText size={15} />
            <span>{isFr ? 'Export direct (FOB/CIF)' : 'Direct Export (FOB/CIF)'}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
