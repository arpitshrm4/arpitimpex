import type { Route } from './+types/faq';
import { Link } from 'react-router';
import { ArrowRight, ChevronRight, MessageCircle } from 'lucide-react';
import { faqs, companyInfo, images } from '@/data/catalogue';
import { seo, absoluteUrl, siteOriginFrom } from '@/lib/seo';
import { EnquiryBanner } from '@/components/enquiry-banner';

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

export function meta({ matches, location }: Route.MetaArgs) {
  const origin = siteOriginFrom(matches);
  const canonicalUrl = absoluteUrl(origin, '/faq');

  return seo(
    { matches, location },
    {
      title: 'Export Hardware FAQs: MOQ, Incoterms, Samples & QC | Arpit Impex',
      description:
        'Answers for overseas door hardware buyers: MOQs, lead times, EXW/FOB/CIF Incoterms, samples, OEM packaging, payment terms, and pre-dispatch QC from India.',
      image: images.executiveOffice,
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
              name: 'Export FAQs',
              item: canonicalUrl,
            },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: ALL_EXPORT_FAQS.map(([q, a]) => ({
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
  return (
    <main className="faq-page">
      <section className="section">
        <nav className="pdp-breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={14} className="pdp-breadcrumb-sep" aria-hidden="true" />
          <span aria-current="page">Export FAQs</span>
        </nav>

        <p className="eyebrow">B2B PROCUREMENT &amp; EXPORT KNOWLEDGE BASE</p>
        <h1>Architectural Hardware Export FAQs</h1>
        <p className="section-intro" style={{ maxWidth: '820px', lineHeight: '1.75' }}>
          Direct answers for importers, builders merchants, and distributors sourcing door locks, mortise lock bodies, cylinders, handles, and gate ironmongery from {companyInfo.city}, India.
        </p>

        <div className="home-faq-grid" style={{ marginTop: '32px' }}>
          {ALL_EXPORT_FAQS.map(([question, answer], idx) => (
            <details key={question} className="home-faq-item" open={idx < 2}>
              <summary className="home-faq-question">
                <span>{question}</span>
                <span className="home-faq-toggle" aria-hidden="true">+</span>
              </summary>
              <p className="home-faq-answer">{answer}</p>
            </details>
          ))}
        </div>

        <div style={{ marginTop: '36px', display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center' }}>
          <Link to="/contact" className="button button-dark">
            Request a B2B Quote <ArrowRight size={16} />
          </Link>
          <a
            href={`https://wa.me/918285687940?text=${encodeURIComponent('Hello Arpit Impex, I have a question regarding B2B hardware export terms.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="button outline"
          >
            <MessageCircle size={16} /> Ask on WhatsApp
          </a>
          <Link to="/process" className="link-inline">
            Export Process &amp; Incoterms
          </Link>
          <Link to="/quality-inspection" className="link-inline">
            5-Stage Quality Inspection
          </Link>
        </div>
      </section>

      <EnquiryBanner />
    </main>
  );
}
