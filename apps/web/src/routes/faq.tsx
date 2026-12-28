import type { Route } from './+types/faq';
import { Link, useLocation } from 'react-router';
import { ArrowRight, ChevronRight, MessageCircle } from 'lucide-react';
import { faqs, companyInfo, images } from '@/data/catalogue';
import { seo, absoluteUrl, siteOriginFrom } from '@/lib/seo';
import { EnquiryBanner } from '@/components/enquiry-banner';
import { FaqAccordion } from '@/components/faq-accordion';
import { getLangFromPathname, localizePath } from '@/lib/i18n';

const EXTRA_EXPORT_FAQS: [string, string][] = [
  [
    'What payment terms do you offer for international B2B hardware orders?',
    'Standard export payment terms are Telegraphic Transfer (T/T advance deposit with balance against shipping documents / Bill of Lading copy) or confirmed irrevocable Letter of Credit (L/C) for qualifying container orders. Exact terms are confirmed on the proforma invoice.',
  ],
  [
    'How can I import door locks and architectural hardware from India smoothly?',
    'Share your target models, quantities, finish, and destination port. We confirm in-house vs. partner supply, issue an EXW, FOB, or CIF quotation, provide evaluation samples if needed, complete pre-dispatch quality checks, and supply the commercial invoice, packing list, bill of lading, and certificate of origin.',
  ],
];

const ALL_EXPORT_FAQS: string[][] = [...faqs, ...EXTRA_EXPORT_FAQS];

const FR_ALL_EXPORT_FAQS: [string, string][] = [
  [
    'Quelles catégories de quincaillerie propose Arpit Impex ?',
    'Nous exportons sept catégories depuis Aligarh, en Inde : serrures de porte et en applique, poignées architecturales, cylindres européens et à mortaiser, boîtiers de serrure, pentures et charnières de portail, verrous et loquets, ainsi que des équerres et pattes de scellement.',
  ],
  [
    'Quels produits sont fabriqués en interne et lesquels via nos partenaires ?',
    'Nous fabriquons une sélection de références dans notre unité d’Aligarh et coordonnons d’autres gammes via des partenaires locaux audités. Le mode de fabrication exact est confirmé pour chaque demande avant devis.',
  ],
  [
    'Acceptez-vous les commandes en gros et B2B ?',
    'Oui. Nous travaillons avec des importateurs, distributeurs régionaux, grossistes en matériaux de construction, entrepreneurs et acheteurs institutionnels.',
  ],
  [
    'Proposez-vous des finitions sur mesure et un emballage OEM ?',
    'Oui, les finitions électroplaquées ou thermolaquées sur mesure, les adaptations dimensionnelles et l’emballage en marque privée (OEM) sont étudiés selon le volume et la MOQ.',
  ],
  [
    'Puis-je demander des échantillons avant une commande en volume ?',
    'Oui. La disponibilité, le coût et le délai d’expédition des échantillons sont confirmés pour chaque référence avant la production de série.',
  ],
  [
    'Quels détails fournir pour obtenir un devis précis ?',
    'Indiquez le modèle ou plan technique, la quantité estimée, la finition souhaitée, le conditionnement et le port ou la ville de destination.',
  ],
  [
    'Comment sont déterminés la MOQ et les délais de fabrication ?',
    'Ils dépendent du mode de fabrication (interne ou partenaire), des matières premières, des finitions et de l’emballage. Le délai habituel est de 15 à 30 jours pour les articles standards.',
  ],
  [
    'Quels Incoterms proposez-vous pour l’exportation ?',
    'Nous établissons des devis en EXW (Aligarh), FOB (ports de Mundra ou Nhava Sheva) et CIF (port de destination convenu).',
  ],
  [
    'Quels contrôles qualité sont réalisés avant l’expédition ?',
    'Selon le produit : vérification des dimensions, finition de surface, fonctionnement des clés, course du mécanisme et solidité des cartons export.',
  ],
  [
    'Quels documents d’exportation fournissez-vous ?',
    'Facture commerciale, liste de colisage, connaissement (Bill of Lading) et certificat d’origine lorsque requis.',
  ],
  [
    'Quelles modalités de paiement acceptez-vous à l’export ?',
    'Virement bancaire international T/T (acompte puis solde contre copie des documents d’expédition) ou lettre de crédit (L/C) irrévocable confirmée pour les commandes par conteneur.',
  ],
  [
    'Comment importer des serrures et de la quincaillerie depuis l’Inde ?',
    'Transmettez vos références, quantités et port de destination. Nous confirmons la disponibilité, envoyons un devis EXW/FOB/CIF, fournissons des échantillons si besoin, réalisons le contrôle qualité et préparons les documents douaniers.',
  ],
];

export function meta({ matches, location }: Route.MetaArgs) {
  const origin = siteOriginFrom(matches);
  const isFr = location.pathname === '/fr' || location.pathname.startsWith('/fr/');
  const canonicalUrl = absoluteUrl(origin, isFr ? '/fr/faq' : '/faq');
  const activeFaqs = isFr ? FR_ALL_EXPORT_FAQS : ALL_EXPORT_FAQS;

  return seo(
    { matches, location },
    {
      title: isFr
        ? 'FAQ Export Quincaillerie : MOQ, Incoterms & Qualité | Arpit Impex'
        : 'Export Hardware FAQs: MOQ, Incoterms, Samples & QC | Arpit Impex',
      description: isFr
        ? 'Réponses pour les acheteurs B2B : MOQ, délais, Incoterms EXW/FOB/CIF, échantillons, OEM, paiements et contrôle qualité depuis l’Inde.'
        : 'Answers for overseas door hardware buyers: MOQs, lead times, EXW/FOB/CIF Incoterms, samples, OEM packaging, payment terms, and pre-dispatch QC from India.',
      image: images.executiveOffice,
      alternates: [
        { hreflang: 'en', path: '/faq' },
        { hreflang: 'fr', path: '/fr/faq' },
        { hreflang: 'x-default', path: '/faq' },
      ],
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: isFr ? 'Accueil' : 'Home',
              item: absoluteUrl(origin, isFr ? '/fr' : '/'),
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: isFr ? 'FAQ Export' : 'Export FAQs',
              item: canonicalUrl,
            },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: activeFaqs.map(([q, a]) => ({
            '@type': 'Question',
            name: q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: a,
            },
          })),
        },
      ],
    }
  );
}

export default function ExportFaqPage() {
  const location = useLocation();
  const lang = getLangFromPathname(location.pathname);
  const isFr = lang === 'fr';
  const activeFaqs = isFr ? FR_ALL_EXPORT_FAQS : ALL_EXPORT_FAQS;

  return (
    <main className="faq-page">
      <section className="section">
        <nav className="pdp-breadcrumbs" aria-label={isFr ? 'Fil d’Ariane' : 'Breadcrumb'}>
          <Link to={localizePath('/', lang)}>{isFr ? 'Accueil' : 'Home'}</Link>
          <ChevronRight size={14} className="pdp-breadcrumb-sep" aria-hidden="true" />
          <span aria-current="page">{isFr ? 'FAQ Export' : 'Export FAQs'}</span>
        </nav>

        <p className="eyebrow">
          {isFr ? 'BASE DE CONNAISSANCES ACHATS & EXPORT B2B' : 'B2B PROCUREMENT & EXPORT KNOWLEDGE BASE'}
        </p>
        <h1>
          {isFr
            ? 'FAQ Exportation de Quincaillerie Architecturale'
            : 'Architectural Hardware Export FAQs'}
        </h1>
        <p className="section-intro" style={{ maxWidth: '820px', lineHeight: '1.75' }}>
          {isFr
            ? `Réponses directes pour importateurs, distributeurs et professionnels s’approvisionnant en serrures, cylindres, poignées et pentures depuis ${companyInfo.city}, Inde.`
            : `Direct answers for importers, builders merchants, and distributors sourcing door locks, mortise lock bodies, cylinders, handles, and gate ironmongery from ${companyInfo.city}, India.`}
        </p>

        <div style={{ marginTop: '32px' }}>
          <FaqAccordion items={activeFaqs} defaultOpenCount={2} />
        </div>

        <div style={{ marginTop: '36px', display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center' }}>
          <Link to={localizePath('/contact', lang)} className="button button-dark">
            {isFr ? 'Demander un devis B2B' : 'Request a B2B Quote'} <ArrowRight size={16} />
          </Link>
          <a
            href={`https://wa.me/918285687940?text=${encodeURIComponent(
              isFr
                ? 'Bonjour Arpit Impex, j’ai une question concernant vos conditions d’exportation B2B.'
                : 'Hello Arpit Impex, I have a question regarding B2B hardware export terms.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="button outline"
          >
            <MessageCircle size={16} /> {isFr ? 'Demander sur WhatsApp' : 'Ask on WhatsApp'}
          </a>
          <Link to={localizePath('/process', lang)} className="link-inline">
            {isFr ? 'Processus export & Incoterms' : 'Export Process & Incoterms'}
          </Link>
          <Link to={localizePath('/quality-inspection', lang)} className="link-inline">
            {isFr ? 'Contrôle qualité (5 étapes)' : '5-Stage Quality Inspection'}
          </Link>
        </div>
      </section>

      <EnquiryBanner lang={lang} />
    </main>
  );
}
