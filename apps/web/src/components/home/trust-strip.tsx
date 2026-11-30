import { Link } from 'react-router';
import { ShieldCheck, Factory, Ship, Award } from 'lucide-react';
import { companyInfo } from '@/data/catalogue';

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
    detail: 'Verified Indian registered manufacturer & exporter',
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

export function TrustStrip() {
  return (
    <section className="trust-strip" aria-label="Manufacturing and export credentials">
      <div className="trust-strip-grid">
        {TRUST_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <Link key={item.label} to={item.to} className="trust-strip-item">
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
