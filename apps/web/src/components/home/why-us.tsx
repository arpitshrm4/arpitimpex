import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { images } from '@/data/catalogue';
import { localizePath } from '@/lib/i18n';

export function WhyUs({ lang = 'en' }: { lang?: 'en' | 'fr' }) {
  const isFr = lang === 'fr';
  const points = isFr
    ? [
        {
          num: '01',
          title: 'Presses mécaniques & outillage internes',
          text: 'Presses mécaniques, matrices d’emboutissage et équipements pour former boîtiers de serrures, coffres en applique et gâches à Aligarh.',
        },
        {
          num: '02',
          title: 'Revue technique par référence',
          text: 'Partagez vos plans, fichiers CAO ou échantillons physiques. Nous vérifions les entraxes, carrés et finitions avant devis.',
        },
        {
          num: '03',
          title: 'Contrôle qualité & mécanique avant envoi',
          text: 'Inspection par commande portant sur la course des pênes, tension des ressorts, fluidité des clés inox et résistance à la corrosion.',
        },
        {
          num: '04',
          title: 'Emballage export & logistique',
          text: 'Sachets individuels, étiquetage code-barres personnalisé, cartons export renforcés et documentation douanière complète.',
        },
      ]
    : [
        {
          num: '01',
          title: 'In-House Pressing & Component Tooling',
          text: 'Mechanical power presses, stamping dies, and tooling equipment to form mild steel lock bodies, outer rim casings, and strike plates right here in Aligarh.',
        },
        {
          num: '02',
          title: 'Model-Level Specification Reviews',
          text: 'Share drawing files, CAD models, or physical samples. We analyze backset dimensions, spindle hubs, and finish requirements before quoting.',
        },
        {
          num: '03',
          title: 'Pre-Dispatch Quality & Mechanism Checks',
          text: 'Order-specific inspection covering bolt throw travel, spring latch tension, SS key smoothness, and salt-spray resistant coatings.',
        },
        {
          num: '04',
          title: 'Export Packaging & Logistics Coordination',
          text: 'Individual visual polybags, customized barcode labeling, heavy-duty sea freight master cartons, and complete export shipping documents.',
        },
      ];

  return (
    <section className="intro-section">
      <div className="intro-art">
        <div className="intro-art-frame">
          <img
            src={images.factoryEntrance}
            alt={
              isFr
                ? 'Locaux de fabrication et d’exportation Arpit Impex à Aligarh, Inde'
                : 'Arpit Impex registered manufacturing and export premises in Aligarh, India'
            }
            width="800"
            height="600"
            loading="lazy"
            style={{ aspectRatio: '4 / 3', objectFit: 'cover' }}
          />
        </div>
        <div className="intro-art-caption">
          <span>{isFr ? 'LOCAUX ALIGARH' : 'ALIGARH PREMISES'}</span>
          <span>{isFr ? '01 / SITE ENREGISTRÉ & EXPÉDITION' : '01 / REGISTERED FACILITY & DISPATCH'}</span>
        </div>
      </div>

      <div className="intro-copy">
        <p className="eyebrow">{isFr ? 'EXCELLENCE OUTILLAGE & EXPORT' : 'SOURCING & TOOLING EXCELLENCE'}</p>
        <h2>
          {isFr
            ? 'Plus que des produits. Une façon plus claire de s’approvisionner.'
            : 'More than products. A clearer way to source.'}
        </h2>
        <p className="intro-lead">
          {isFr
            ? 'Nous associons notre savoir-faire d’outillage à Aligarh à une communication export transparente — sans marges intermédiaires, avec moins d’erreurs de spécification et des expéditions fiables dans le monde entier.'
            : 'We combine local Aligarh tooling capabilities with transparent export desk communication — eliminating middleman markups, reducing specification errors, and providing dependable hardware shipments worldwide.'}
        </p>

        <div className="intro-points">
          {points.map((p) => (
            <div className="point-row" key={p.num}>
              <span className="point-num">{p.num}</span>
              <div className="point-body">
                <strong>{p.title}</strong>
                <p>{p.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: '36px', display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center' }}>
          <Link to={localizePath('/about', lang)} className="button button-dark">
            {isFr ? 'Notre usine & capacités' : 'Our Manufacturing & Capabilities'} <ArrowRight size={16} />
          </Link>
          <Link to={localizePath('/oem-private-label', lang)} className="link-inline">
            {isFr ? 'OEM & marque privée' : 'OEM & Private Label'}
          </Link>
          <Link to={localizePath('/quality-inspection', lang)} className="link-inline">
            {isFr ? 'Inspection qualité (5 étapes)' : '5-Stage Quality Inspection'}
          </Link>
          <Link to={localizePath('/blog', lang)} className="link-inline">
            {isFr ? 'Blog sourcing' : 'Sourcing Blog'}
          </Link>
        </div>
      </div>
    </section>
  );
}
