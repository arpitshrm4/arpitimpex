import type { Route } from './+types/ironmongery-exporter-india';
import { Link } from 'react-router';
import { ArrowRight, ArrowUpRight, ChevronRight, MessageCircle } from 'lucide-react';
import { categories, companyInfo, images, products, steps } from '@/data/catalogue';
import { seo, absoluteUrl, siteOriginFrom } from '@/lib/seo';
import { FaqAccordion } from '@/components/faq-accordion';
import { EnquiryBanner } from '@/components/enquiry-banner';
import { trackConversion } from '@/lib/analytics';

const IRONMONGERY_FAQS: [string, string][] = [
  [
    'What architectural ironmongery and door hardware does Arpit Impex export from India?',
    'Arpit Impex exports seven hardware categories from Aligarh, India: door locks and rim locks, architectural door handles, euro and mortise cylinders, mortise lock bodies, heavy-duty T-hinges and strap hinges, barrel bolts and gate latches, and structural brackets and anchors.',
  ],
  [
    'Does Arpit Impex manufacture hardware in-house or source from partners?',
    'We operate in-house power presses and tooling lines in Aligarh for selected lock bodies, rim casings, hinges, bolts, and brackets, and coordinate specialized lines through audited local Aligarh supply partners. We confirm the exact arrangement for each model during quotation.',
  ],
  [
    'What are the minimum order quantities (MOQ) and lead times for export orders?',
    'MOQs and production lead times are confirmed per model, finish, and packaging requirement—typically 15 to 30 days for standard catalogue items once specifications and samples are approved.',
  ],
  [
    'Which Incoterms and export documents do you provide?',
    'We quote EXW (Aligarh), FOB (Mundra or Nhava Sheva ports), and CIF (destination port), supplying commercial invoices, packing lists, bills of lading, and certificates of origin where required.',
  ],
  [
    'Can I order physical samples and private-label OEM packaging?',
    'Yes. Evaluation samples, custom electroplated or powder-coated finishes, laser logo marking, and custom barcoded retail boxes are available subject to order volume and specification review.',
  ],
];

export function meta({ matches, location }: Route.MetaArgs) {
  const origin = siteOriginFrom(matches);
  const canonicalUrl = absoluteUrl(origin, '/ironmongery-exporter-india');

  return seo(
    { matches, location },
    {
      title: 'Ironmongery Exporter India | Aligarh Hardware | Arpit Impex',
      description:
        'Established in 2017 in Aligarh, Arpit Impex exports gate hinges, barrel bolts, rim locks, mortise lock bodies, cylinders, and handles worldwide. Request a quote.',
      image: images.pressWorkshop,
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
              name: 'Ironmongery Exporter India',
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
          mainEntity: IRONMONGERY_FAQS.map(([q, a]) => ({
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

export default function IronmongeryExporterIndiaPage() {
  return (
    <main className="ironmongery-landing-page">
      <section className="section">
        <nav className="pdp-breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={14} className="pdp-breadcrumb-sep" aria-hidden="true" />
          <span aria-current="page">Ironmongery Exporter India</span>
        </nav>

        <p className="eyebrow">EST. 2017 · ALIGARH, UTTAR PRADESH, INDIA</p>
        <h1>Architectural Ironmongery &amp; Door Hardware Exporter from India</h1>
        <p className="section-intro" style={{ maxWidth: '860px', lineHeight: '1.75' }}>
          Arpit Impex is an Indian architectural ironmongery and door hardware manufacturer and exporter established in 2017 in Aligarh, India&apos;s lock and hardware hub (Registered GSTIN: {companyInfo.gstNumber}). We supply {products.length} standardized hardware models—combining in-house power press stamping and tooling with audited Aligarh supply partners—to importers, builders merchants, and distributors worldwide.
        </p>

        <div style={{ marginTop: '24px', display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
          <Link
            to="/contact"
            className="button button-dark"
            onClick={() => trackConversion('quote_request_click', { source: 'ironmongery_landing' })}
          >
            Request a Bulk Quote <ArrowRight size={16} />
          </Link>
          <a
            href={`https://wa.me/918285687940?text=${encodeURIComponent('Hello Arpit Impex, I would like to enquire about importing architectural ironmongery from India.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="button outline"
            onClick={() => trackConversion('whatsapp_click', { source: 'ironmongery_landing' })}
          >
            <MessageCircle size={16} /> WhatsApp Export Desk
          </a>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--paper)', borderTop: '1px solid var(--line)' }}>
        <div className="section-heading">
          <div>
            <p className="eyebrow">EXPORT PRODUCT RANGE</p>
            <h2>What We Export Across 7 Hardware Categories</h2>
          </div>
          <Link className="link-inline" to="/products">
            Browse All {products.length} Products <ArrowUpRight size={15} />
          </Link>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
          {categories.map((cat) => (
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
                gap: '10px',
              }}
            >
              <div>
                <h3 style={{ fontSize: '18px', color: 'var(--navy)', margin: '0 0 8px' }}>{cat.name}</h3>
                <p style={{ fontSize: '14px', lineHeight: '1.6', color: 'var(--quiet)', margin: 0 }}>{cat.description}</p>
              </div>
              <span className="link-inline" style={{ fontSize: '13px' }}>
                Explore {cat.name} <ArrowUpRight size={14} aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">EXPORT WORKFLOW</p>
            <h2>How to Order from Arpit Impex</h2>
          </div>
          <Link className="link-inline" to="/quality-inspection">
            Review 5-Stage Quality Checks <ArrowRight size={15} />
          </Link>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '18px' }}>
          {steps.map(([title, desc], idx) => (
            <div key={title} style={{ border: '1px solid var(--line)', padding: '20px', background: '#ffffff' }}>
              <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--bronze)', letterSpacing: '0.06em' }}>
                STEP 0{idx + 1}
              </span>
              <h3 style={{ fontSize: '17px', color: 'var(--navy)', margin: '6px 0 8px' }}>{title}</h3>
              <p style={{ fontSize: '14px', lineHeight: '1.6', color: 'var(--quiet)', margin: 0 }}>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section home-faq-section" aria-labelledby="ironmongery-faq-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">EXPORTER FAQS</p>
            <h2 id="ironmongery-faq-heading">Frequently Asked Questions for Overseas Buyers</h2>
          </div>
          <Link className="link-inline" to="/faq">
            View All Export FAQs <ArrowRight size={15} />
          </Link>
        </div>

        <FaqAccordion items={IRONMONGERY_FAQS} defaultOpenCount={1} />
      </section>

      <EnquiryBanner />
    </main>
  );
}
