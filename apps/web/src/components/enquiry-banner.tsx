import { Link } from 'react-router';
import { ArrowRight, MessageCircle, Mail } from 'lucide-react';
import { companyInfo } from '@/data/catalogue';
import { getLangFromPathname, localizePath } from '@/lib/i18n';
import { useLocation } from 'react-router';

export function EnquiryBanner({ lang }: { lang?: 'en' | 'fr' }) {
  const location = useLocation();
  const resolvedLang = lang ?? getLangFromPathname(location.pathname);
  const isFr = resolvedLang === 'fr';
  const waUrl = `https://wa.me/918285687940?text=${encodeURIComponent(
    isFr
      ? 'Bonjour Arpit Impex, j’ai un besoin de quincaillerie en gros et je souhaite discuter des spécifications et tarifs.'
      : 'Hello Arpit Impex, I have a bulk hardware requirement and would like to discuss specifications and pricing.'
  )}`;

  return (
    <section className="inquiry-cta-section">
      <div className="inquiry-cta-content">
        <p className="eyebrow light">
          {isFr ? 'BUREAU EXPORT B2B DIRECT' : 'DIRECT B2B SOURCING DESK'}
        </p>
        <h2>
          {isFr
            ? 'Un produit ou projet de quincaillerie en tête ?'
            : 'Have a hardware product or project in mind?'}
        </h2>
        <p className="inquiry-cta-lead">
          {isFr
            ? 'Partagez vos références, plans, dimensions ou volumes estimés. Notre équipe d’Aligarh étudie vos spécifications et envoie un devis FOB/CIF sous 24 heures.'
            : 'Share your target model numbers, drawings, dimensions, or required volumes. Our Aligarh commercial desk reviews specifications and provides FOB/CIF quotations within 24 hours.'}
        </p>

        <div className="inquiry-cta-actions">
          <Link to={localizePath('/contact', resolvedLang)} className="button button-light">
            {isFr ? 'Demander un devis B2B' : 'Request Formal B2B Quote'} <ArrowRight size={16} />
          </Link>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="button button-outline-light"
          >
            <MessageCircle size={16} />
            {isFr ? 'WhatsApp instantané' : 'Instant WhatsApp Chat'}
          </a>
          <a
            href={`mailto:${companyInfo.email}`}
            className="button button-outline-light"
          >
            <Mail size={16} />
            {companyInfo.email}
          </a>
        </div>
      </div>
    </section>
  );
}
