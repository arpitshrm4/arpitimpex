import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { faqs } from '@/data/catalogue';
import { FaqAccordion } from '@/components/faq-accordion';
import { localizePath } from '@/lib/i18n';

// Render the core export-intent FAQs (matching FAQPage JSON-LD on HomePage)
export const HOME_EXPORT_FAQS = faqs.slice(0, 6);

export const FR_HOME_EXPORT_FAQS: [string, string][] = [
  [
    'Quelles catégories de quincaillerie propose Arpit Impex ?',
    'Nous exportons sept catégories depuis Aligarh, en Inde : serrures de porte et en applique, poignées architecturales, cylindres européens et à mortaiser, boîtiers de serrure, pentures et charnières de portail, verrous et loquets, ainsi que des équerres et pattes de scellement.',
  ],
  [
    'Quels produits sont fabriqués en interne et lesquels via nos partenaires ?',
    'Nous fabriquons une sélection de références dans notre unité d’Aligarh et coordonnons d’autres gammes via des partenaires locaux audités. Pour chaque demande, nous confirmons le mode de fabrication avant devis.',
  ],
  [
    'Acceptez-vous les commandes en gros et B2B ?',
    'Oui. Nous travaillons exclusivement avec des clients professionnels : importateurs, distributeurs régionaux, grossistes, quincailliers industriels et entrepreneurs.',
  ],
  [
    'Proposez-vous des finitions sur mesure et un emballage OEM ?',
    'Oui, les finitions électroplaquées ou thermolaquées sur mesure, les dimensions spécifiques et l’emballage en marque privée (OEM) sont étudiés selon la quantité minimale (MOQ).',
  ],
  [
    'Puis-je demander des échantillons avant une commande en volume ?',
    'Oui. La disponibilité, le coût et le délai d’expédition de l’échantillon sont confirmés pour le modèle demandé avant le lancement de la production en série.',
  ],
  [
    'Quels détails fournir pour obtenir un devis précis ?',
    'Merci d’indiquer le modèle ou plan technique, la quantité estimée, la finition souhaitée, le conditionnement et le port ou la ville de destination.',
  ],
];

export function ExportFaqs({ lang = 'en' }: { lang?: 'en' | 'fr' }) {
  const isFr = lang === 'fr';
  const items = isFr ? FR_HOME_EXPORT_FAQS : HOME_EXPORT_FAQS;
  return (
    <section className="section home-faq-section" aria-labelledby="home-faq-heading">
      <div className="section-heading">
        <div>
          <p className="eyebrow">
            {isFr ? 'FAQ ACHETEURS & EXPORT' : 'BUYER & EXPORT PROCUREMENT FAQS'}
          </p>
          <h2 id="home-faq-heading">
            {isFr
              ? 'Des réponses claires avant votre demande de devis.'
              : 'Clear answers before you request a quote.'}
          </h2>
        </div>
        <div>
          <p className="section-heading-desc">
            {isFr
              ? 'Conditions commerciales clés : fabrication interne vs partenaires, MOQ, échantillons, emballage OEM et expéditions export.'
              : 'Key commercial terms covering in-house vs. partner supply, MOQs, samples, private-label packaging, and export dispatch.'}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '18px', alignItems: 'center' }}>
            <Link className="link-inline" to={localizePath('/faq', lang)}>
              {isFr ? 'Voir toutes les FAQ' : 'View All Export FAQs'} <ArrowRight size={15} />
            </Link>
            <Link className="link-inline" to={localizePath('/guides', lang)}>
              {isFr ? 'Guides de sourcing' : 'Read Full Sourcing Guides'} <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>

      <FaqAccordion items={items} defaultOpenCount={1} />
    </section>
  );
}
