import { Link, useLocation } from 'react-router';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { trackConversion } from '@/lib/analytics';
import { getLangFromPathname, localizePath } from '@/lib/i18n';

export function MobileStickyBar() {
  const location = useLocation();
  const lang = getLangFromPathname(location.pathname);
  const isFr = lang === 'fr';
  const waMsg = isFr
    ? 'Bonjour Arpit Impex, je souhaite demander un devis B2B de quincaillerie.'
    : 'Hello Arpit Impex, I would like to request a B2B hardware quotation.';

  return (
    <div className="mobile-sticky-bar" role="region" aria-label={isFr ? 'Actions rapides' : 'Quick contact actions'}>
      <Link
        to={localizePath('/contact', lang)}
        className="mobile-sticky-btn mobile-sticky-quote"
        onClick={() => trackConversion('quote_request_click', { source: isFr ? 'fr_mobile_sticky' : 'mobile_sticky_bar' })}
      >
        {isFr ? 'Devis B2B' : 'Request Quote'} <ArrowUpRight size={15} aria-hidden="true" />
      </Link>
      <a
        href={`https://wa.me/918285687940?text=${encodeURIComponent(waMsg)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mobile-sticky-btn mobile-sticky-wa"
        onClick={() => trackConversion('whatsapp_click', { source: isFr ? 'fr_mobile_sticky' : 'mobile_sticky_bar' })}
      >
        <MessageCircle size={15} aria-hidden="true" /> WhatsApp
      </a>
    </div>
  );
}
