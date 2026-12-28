import type { Route } from './+types/fr';
import { Link } from 'react-router';
import { ArrowRight, ArrowUpRight, Factory, Award, ShieldCheck, Ship, MessageCircle, Mail, Phone } from 'lucide-react';
import { companyInfo, images, products } from '@/data/catalogue';
import { seo, absoluteUrl, siteOriginFrom } from '@/lib/seo';
import { FaqAccordion } from '@/components/faq-accordion';
import { trackConversion } from '@/lib/analytics';

const FR_TRUST_ITEMS = [
  {
    icon: Factory,
    label: 'Fondé en 2017 · Aligarh',
    detail: 'Presses mécaniques internes et partenaires locaux audités',
  },
  {
    icon: Award,
    label: `GSTIN ${companyInfo.gstNumber}`,
    detail: 'Fabricant et exportateur enregistré en Inde',
  },
  {
    icon: ShieldCheck,
    label: 'Contrôle qualité avant expédition',
    detail: 'Vérification des mécanismes, épaisseurs et finitions',
  },
  {
    icon: Ship,
    label: 'EXW · FOB · CIF',
    detail: 'Expédition maritime et aérienne avec documents export',
  },
] as const;

const FR_CATEGORIES = [
  {
    id: 'door-locks',
    name: 'Serrures de porte et serrures en applique',
    desc: 'Serrures à 5 pênes, serrures à mortaiser multi-leviers et boîtiers renforcés en acier doux.',
  },
  {
    id: 'door-handles',
    name: 'Poignées de porte et tirants architecturaux',
    desc: 'Poignées en alliage de zinc, laiton massif et acier inoxydable avec finitions électroplaquées.',
  },
  {
    id: 'cylinders',
    name: 'Cylindres européens et cylindres à mortaiser',
    desc: 'Cylindres profilés en laiton massif avec clés numérotées en acier inoxydable ou clés à points.',
  },
  {
    id: 'lock-bodies',
    name: 'Boîtiers de serrure à mortaiser et loqueteaux',
    desc: 'Coffre étroit 20–25 mm pour profilés aluminium et boîtiers standards jusqu’à 85 mm d’entraxe.',
  },
  {
    id: 'hinges',
    name: 'Pentures et charnières de portail robustes',
    desc: 'Pentures en T, charnières droites et pentures coudées de 150 mm à 350 mm pour portails bois.',
  },
  {
    id: 'bolts-latches',
    name: 'Verrous, targettes et loquets de portail',
    desc: 'Verrous coulissants galvanisés, crémones, loquets à anneau, loquets Suffolk et moraillons.',
  },
  {
    id: 'brackets-anchors',
    name: 'Équerres structurelles et pattes de scellement',
    desc: 'Équerres à 90°, plaques plates, pattes en Z et supports d’ancrage en acier laminé (3–5 mm).',
  },
] as const;

const FR_STEPS = [
  ['Partagez votre besoin', 'Indiquez les modèles, plans ou photos, quantités, finitions souhaitées et port de destination.'],
  ['Confirmation technique', 'Nous vérifions les dimensions, matériaux, accessoires inclus et le mode de fabrication (interne ou partenaire).'],
  ['Devis commercial', 'Nous précisons les prix unitaires, la quantité minimale de commande (MOQ), le délai et les Incoterms.'],
  ['Échantillon d’évaluation', 'Disponibilité, coût et délai d’envoi de l’échantillon confirmés avant lancement de la série.'],
  ['Contrôle qualité & emballage', 'Points d’inspection, étiquetage code-barres ou emballage OEM convenus avant expédition.'],
  ['Expédition & documents', 'Coordination maritime/aérienne et remise des factures commerciales, liste de colisage, connaissement (B/L) et certificat d’origine.'],
] as const;

const FR_FAQS: [string, string][] = [
  [
    'Quelles catégories de quincaillerie propose Arpit Impex ?',
    'Nous exportons sept catégories depuis Aligarh, en Inde : serrures de porte et en applique, poignées architecturales, cylindres européens et à mortaiser, boîtiers de serrure, pentures et charnières de portail, verrous et loquets, ainsi que des équerres et pattes de scellement.',
  ],
  [
    'Travaillez-vous uniquement en B2B et en gros ?',
    'Oui. Arpit Impex est un fournisseur B2B dédié aux importateurs, distributeurs, grossistes en matériaux de construction, quincailliers industriels et entrepreneurs.',
  ],
  [
    'Quels sont la quantité minimale (MOQ) et les délais de fabrication ?',
    'La MOQ et le délai dépendent du modèle, de la finition et du conditionnement. Pour les références standards du catalogue, le délai habituel est de 15 à 30 jours après validation finale.',
  ],
  [
    'Quels Incoterms proposez-vous pour l’exportation ?',
    'Nous établissons des devis en EXW (Aligarh), FOB (ports indiens de Mundra ou Nhava Sheva) et CIF (port de destination convenu), selon vos besoins logistiques.',
  ],
  [
    'Est-il possible de commander des échantillons et un emballage OEM ?',
    'Oui. Des échantillons d’évaluation, le marquage laser de votre marque, des finitions spécifiques et des boîtes personnalisées avec codes-barres sont disponibles sur demande selon le volume.',
  ],
  [
    'Dans quelle langue s’effectue la correspondance commerciale ?',
    'Notre équipe export traite les devis en anglais et peut répondre aux demandes initiales envoyées en français par e-mail ou WhatsApp.',
  ],
];

export function meta({ matches, location }: Route.MetaArgs) {
  const origin = siteOriginFrom(matches);
  const canonicalUrl = absoluteUrl(origin, '/fr');

  return seo(
    { matches, location },
    {
      title: 'Exportateur Quincaillerie & Serrures Inde | Arpit Impex',
      description:
        'Arpit Impex exporte des serrures de porte, cylindres européens, poignées, pentures de portail et verrous depuis Aligarh, Inde. Demandez un devis B2B.',
      image: images.hero,
      alternates: [
        { hreflang: 'en', path: '/' },
        { hreflang: 'fr', path: '/fr' },
        { hreflang: 'x-default', path: '/' },
      ],
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: absoluteUrl(origin, '/'),
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Version française',
              item: canonicalUrl,
            },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: 'Arpit Impex',
          url: 'https://arpitimpex.com',
          logo: 'https://arpitimpex.com/images/logo.webp',
          foundingDate: '2017',
          vatID: companyInfo.gstNumber,
          telephone: companyInfo.phone,
          email: companyInfo.email,
          address: {
            '@type': 'PostalAddress',
            streetAddress: companyInfo.address,
            addressLocality: companyInfo.city,
            addressRegion: companyInfo.state,
            postalCode: companyInfo.pincode,
            addressCountry: 'IN',
          },
          sameAs: [companyInfo.googleBusinessUrl],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: FR_FAQS.map(([q, a]) => ({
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

export default function FrenchLandingPage() {
  const waMessage = encodeURIComponent(
    'Bonjour Arpit Impex, je souhaite recevoir un devis B2B pour votre quincaillerie de porte exportée depuis l’Inde.'
  );

  return (
    <main className="fr-landing-page">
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
            alt="Serrure en applique 5 pênes Arpit Impex avec clés en acier inoxydable"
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
            <span>FR</span> ALIGARH, INDE · FOURNISSEUR B2B EXPORT
          </p>
          <h1>
            Exportateur de quincaillerie &amp; serrures de porte depuis l’Inde<br />
            <span className="hero-subheading">Approvisionnement simplifié.</span>
          </h1>
          <p className="hero-copy">
            Fondé en 2017 à Aligarh (capitale indienne de la serrurerie), Arpit Impex accompagne les importateurs, distributeurs et grossistes francophones : {products.length} modèles standards, fabrication OEM, contrôle qualité avant expédition et logistique EXW / FOB / CIF.
          </p>

          <div className="actions">
            <Link
              to="/contact"
              className="button button-light"
              onClick={() => trackConversion('quote_request_click', { source: 'fr_hero' })}
            >
              Demander un devis B2B <ArrowRight size={16} />
            </Link>
            <a
              href={`https://wa.me/918285687940?text=${waMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="button button-outline-light"
              onClick={() => trackConversion('whatsapp_click', { source: 'fr_hero' })}
            >
              <MessageCircle size={16} /> WhatsApp Export
            </a>
          </div>
        </div>
      </section>

      <section className="trust-strip" aria-label="Références fabrication et export">
        <div className="trust-strip-grid">
          {FR_TRUST_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="trust-strip-item">
                <span className="trust-strip-icon" aria-hidden="true">
                  <Icon size={18} />
                </span>
                <div className="trust-strip-text">
                  <strong>{item.label}</strong>
                  <span>{item.detail}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">CATALOGUE EXPORT · 7 CATÉGORIES</p>
            <h2>Nos gammes de quincaillerie architecturale</h2>
          </div>
          <div>
            <p className="section-heading-desc">
              Les fiches techniques détaillées sont actuellement publiées en anglais. Cliquez sur une catégorie pour consulter les modèles et références.
            </p>
            <Link className="link-inline" to="/products">
              Voir les {products.length} produits (EN) <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
          {FR_CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              to={`/category/${cat.id}`}
              style={{
                background: '#ffffff',
                border: '1px solid var(--line)',
                padding: '22px',
                textDecoration: 'none',
                color: 'inherit',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '12px',
              }}
            >
              <div>
                <h3 style={{ fontSize: '17px', color: 'var(--navy)', margin: '0 0 8px' }}>{cat.name}</h3>
                <p style={{ fontSize: '14px', lineHeight: '1.6', color: 'var(--quiet)', margin: 0 }}>{cat.desc}</p>
              </div>
              <span className="link-inline" style={{ fontSize: '13px' }}>
                Voir la catégorie (EN) <ArrowUpRight size={14} aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section" style={{ background: 'var(--paper)', borderTop: '1px solid var(--line)' }}>
        <div className="section-heading">
          <div>
            <p className="eyebrow">PROCESSUS DE COMMANDE</p>
            <h2>Comment importer depuis Arpit Impex</h2>
          </div>
          <Link className="link-inline" to="/process">
            Détails export (EN) <ArrowRight size={15} />
          </Link>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '18px' }}>
          {FR_STEPS.map(([title, desc], idx) => (
            <div key={title} style={{ border: '1px solid var(--line)', padding: '20px', background: '#ffffff' }}>
              <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--bronze)', letterSpacing: '0.06em' }}>
                ÉTAPE 0{idx + 1}
              </span>
              <h3 style={{ fontSize: '17px', color: 'var(--navy)', margin: '6px 0 8px' }}>{title}</h3>
              <p style={{ fontSize: '14px', lineHeight: '1.6', color: 'var(--quiet)', margin: 0 }}>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section home-faq-section" aria-labelledby="fr-faq-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">QUESTIONS FRÉQUENTES</p>
            <h2 id="fr-faq-heading">FAQ Exportation &amp; Commandes B2B</h2>
          </div>
          <Link className="link-inline" to="/faq">
            Toutes les FAQ (EN) <ArrowRight size={15} />
          </Link>
        </div>

        <FaqAccordion items={FR_FAQS} defaultOpenCount={1} />
      </section>

      <section className="section" style={{ borderTop: '1px solid var(--line)' }}>
        <div style={{ maxWidth: '820px' }}>
          <p className="eyebrow">CONTACT EXPORT DIRECT</p>
          <h2>Obtenez votre devis en 12 à 24 heures ouvrées</h2>
          <p style={{ fontSize: '15px', lineHeight: '1.7', color: 'var(--quiet)' }}>
            Envoyez-nous vos références, dimensions, finitions, quantités estimées et port de destination par WhatsApp ou e-mail.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', marginTop: '20px' }}>
            <a
              href={`https://wa.me/918285687940?text=${waMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="button button-dark"
              onClick={() => trackConversion('whatsapp_click', { source: 'fr_bottom' })}
            >
              <MessageCircle size={16} /> WhatsApp : {companyInfo.phone}
            </a>
            <a
              href={`mailto:${companyInfo.email}?subject=${encodeURIComponent('Demande de devis B2B - Arpit Impex')}`}
              className="button outline"
              onClick={() => trackConversion('email_click', { source: 'fr_bottom' })}
            >
              <Mail size={16} /> {companyInfo.email}
            </a>
            <a
              href={`tel:${companyInfo.phone}`}
              className="button outline"
              onClick={() => trackConversion('phone_click', { source: 'fr_bottom' })}
            >
              <Phone size={16} /> Appeler
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
