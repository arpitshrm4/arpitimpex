import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { faqs } from '@/data/catalogue';

// Render the core export-intent FAQs (matching FAQPage JSON-LD on HomePage)
export const HOME_EXPORT_FAQS = faqs.slice(1, 7);

export function ExportFaqs() {
  return (
    <section className="section home-faq-section" aria-labelledby="home-faq-heading">
      <div className="section-heading">
        <div>
          <p className="eyebrow">BUYER &amp; EXPORT PROCUREMENT FAQS</p>
          <h2 id="home-faq-heading">Clear answers before you request a quote.</h2>
        </div>
        <div>
          <p className="section-heading-desc">
            Key commercial terms covering in-house vs. partner supply, MOQs, samples, private-label packaging, and export dispatch.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '18px', alignItems: 'center' }}>
            <Link className="link-inline" to="/faq">
              View All Export FAQs <ArrowRight size={15} />
            </Link>
            <Link className="link-inline" to="/guides">
              Read Full Sourcing Guides <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>

      <div className="home-faq-grid">
        {HOME_EXPORT_FAQS.map(([question, answer], idx) => (
          <details key={question} className="home-faq-item" open={idx === 0}>
            <summary className="home-faq-question">
              <span>{question}</span>
              <span className="home-faq-toggle" aria-hidden="true">+</span>
            </summary>
            <p className="home-faq-answer">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
