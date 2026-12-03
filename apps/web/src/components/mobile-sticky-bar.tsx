import { Link } from 'react-router';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { trackConversion } from '@/lib/analytics';

export function MobileStickyBar() {
  return (
    <div className="mobile-sticky-bar" role="region" aria-label="Quick contact actions">
      <Link
        to="/contact"
        className="mobile-sticky-btn mobile-sticky-quote"
        onClick={() => trackConversion('quote_request_click', { source: 'mobile_sticky_bar' })}
      >
        Request Quote <ArrowUpRight size={15} aria-hidden="true" />
      </Link>
      <a
        href={`https://wa.me/918285687940?text=${encodeURIComponent('Hello Arpit Impex, I would like to request a B2B hardware quotation.')}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mobile-sticky-btn mobile-sticky-wa"
        onClick={() => trackConversion('whatsapp_click', { source: 'mobile_sticky_bar' })}
      >
        <MessageCircle size={15} aria-hidden="true" /> WhatsApp
      </a>
    </div>
  );
}
