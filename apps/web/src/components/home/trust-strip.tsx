import { Link } from 'react-router';
import { ShieldCheck, Factory, Ship, Award } from 'lucide-react';
import { companyInfo } from '@/data/catalogue';
import { localizePath } from '@/lib/i18n';

const TRUST_ITEMS = [
  {
    icon: Factory,
    label: 'Est. 2017 · Aligarh',
    detail: 'In-house pressing + audited local tooling partners',
    to: '/about',
  },
  {
    icon: Award,
    label: `GSTIN ${companyInfo.gstNumber}`,
    detail: 'Indian registered manufacturer & exporter',
    to: '/about',
  },
  {
    icon: ShieldCheck,
    label: 'Pre-Dispatch QC',
    detail: 'Mechanism, gauge, finish & salt-spray checks',
    to: '/quality-inspection',
  },
  {
    icon: Ship,
    label: 'EXW · FOB · CIF',
    detail: 'Sea & air consolidation with export documentation',
    to: '/process',
  },
] as const;

const FR_TRUST_ITEMS = [
  {
    icon: Factory,
    label: 'Fondé en 2017 · Aligarh',
    detail: 'Presses internes + partenaires locaux audités',
    to: '/about',
  },
  {
    icon: Award,
    label: `GSTIN ${companyInfo.gstNumber}`,
    detail: 'Fabricant et exportateur enregistré en Inde',
    to: '/about',
  },
  {
    icon: ShieldCheck,
    label: 'Contrôle qualité avant envoi',
    detail: 'Mécanismes, épaisseurs, finitions & brouillard salin',
    to: '/quality-inspection',
  },
  {
    icon: Ship,
    label: 'EXW · FOB · CIF',
    detail: 'Expédition maritime/aérienne & documents export',
    to: '/process',
  },
] as const;

export function TrustStrip({ lang = 'en' }: { lang?: 'en' | 'fr' }) {
  const isFr = lang === 'fr';
  const items = isFr ? FR_TRUST_ITEMS : TRUST_ITEMS;
  return (
    <section
      className="trust-strip"
      aria-label={isFr ? 'Références fabrication et export' : 'Manufacturing and export credentials'}
    >
      <div className="trust-strip-grid">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <Link key={item.label} to={localizePath(item.to, lang)} className="trust-strip-item">
              <span className="trust-strip-icon" aria-hidden="true">
                <Icon size={18} />
              </span>
              <div className="trust-strip-text">
                <strong>{item.label}</strong>
                <span>{item.detail}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
