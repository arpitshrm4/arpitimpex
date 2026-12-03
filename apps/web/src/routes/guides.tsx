import type { Route } from './+types/guides';
import { Link } from 'react-router';
import { seo, absoluteUrl, siteOriginFrom } from '@/lib/seo';
import { GUIDES_DATA } from '@/data/guides-data';
import { BLOG_POSTS } from '@/data/blog-data';
import { images } from '@/data/catalogue';
import { EnquiryBanner } from '@/components/enquiry-banner';
import { BookOpen, Clock, Calendar, ArrowRight, UserCheck, ChevronRight } from 'lucide-react';

export function meta({ matches, location }: Route.MetaArgs) {
  const origin = siteOriginFrom(matches);
  const canonicalUrl = absoluteUrl(origin, '/guides');

  return seo(
    { matches, location },
    {
      title: 'Hardware Sourcing & Export Guides | Arpit Impex',
      description:
        'Technical guides on importing door hardware from India, rim vs mortise locks, Euro cylinders, gate hinges, and shipping Incoterms (EXW, FOB, CIF).',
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
              name: 'Hardware Guides',
              item: canonicalUrl,
            },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Architectural Hardware Export Guides',
          url: canonicalUrl,
          description:
            'Technical guides and procurement insights for commercial hardware importers sourcing from India.',
        },
      ],
    }
  );
}

export default function GuidesIndexPage() {
  return (
    <main className="guides-page">
      <section className="section guides-hero">
        <nav className="pdp-breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={14} className="pdp-breadcrumb-sep" aria-hidden="true" />
          <span aria-current="page">Hardware Guides</span>
        </nav>

        <p className="eyebrow">KNOWLEDGE BASE &amp; SOURCING INTELLIGENCE</p>
        <h1>Architectural Hardware Sourcing &amp; Export Guides</h1>
        <p className="section-intro" style={{ maxWidth: '850px', lineHeight: '1.8' }}>
          Authoritative technical resources, engineering comparisons, and logistics advice written for commercial buyers, architectural ironmongers, building contractors, and overseas importers sourcing door hardware from India.
        </p>
      </section>

      <section className="section guides-grid-section">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px' }}>
          {BLOG_POSTS.filter((b) =>
            ['hand-forged-ironmongery-from-india', 'architectural-ironmongery-manufacturer-exporter-india'].includes(b.slug)
          ).map((post) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              className="guide-card"
              style={{
                background: '#fff',
                border: '1px solid var(--border)',
                borderRadius: 0,
                padding: '32px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: '0 4px 16px rgba(0,0,0,0.03)',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease',
                textDecoration: 'none',
                color: 'inherit',
                cursor: 'pointer',
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                  <span style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink)', background: 'rgba(23, 19, 16, 0.06)', padding: '4px 10px', borderRadius: 0 }}>
                    {post.category}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: 'var(--quiet)' }}>
                    <Clock size={13} /> {post.readTime}
                  </span>
                </div>

                <h2 style={{ fontSize: '20px', color: 'var(--navy)', lineHeight: '1.4', marginBottom: '14px' }}>
                  {post.title}
                </h2>

                <p style={{ fontSize: '14px', lineHeight: '1.65', color: 'var(--body)', marginBottom: '20px' }}>
                  {post.summary}
                </p>
              </div>

              <div style={{ borderTop: '1px solid var(--border)', paddingTop: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '12px', color: 'var(--quiet)' }}>
                  By {post.author} · {post.publishedDate}
                </span>
                <span
                  className="text-link"
                  style={{ fontWeight: 600, fontSize: '13px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                >
                  Read Guide <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          ))}
          {GUIDES_DATA.map((guide) => (
            <Link
              key={guide.slug}
              to={`/guides/${guide.slug}`}
              className="guide-card"
              style={{
                background: '#fff',
                border: '1px solid var(--border)',
                borderRadius: 0,
                padding: '32px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: '0 4px 16px rgba(0,0,0,0.03)',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease',
                textDecoration: 'none',
                color: 'inherit',
                cursor: 'pointer',
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                  <span style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink)', background: 'rgba(23, 19, 16, 0.06)', padding: '4px 10px', borderRadius: 0 }}>
                    {guide.category}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: 'var(--quiet)' }}>
                    <Clock size={13} /> {guide.readTime}
                  </span>
                </div>

                <h2 style={{ fontSize: '20px', color: 'var(--navy)', lineHeight: '1.4', marginBottom: '14px' }}>
                  {guide.title}
                </h2>

                <p style={{ fontSize: '14px', lineHeight: '1.65', color: 'var(--body)', marginBottom: '20px' }}>
                  {guide.summary}
                </p>
              </div>

              <div style={{ borderTop: '1px solid var(--border)', paddingTop: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '12px', color: 'var(--quiet)' }}>
                  By {guide.author} · {guide.publishedDate}
                </span>
                <span
                  className="text-link"
                  style={{ fontWeight: 600, fontSize: '13px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                >
                  Read Guide <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <EnquiryBanner />
    </main>
  );
}

