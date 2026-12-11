import { Link, useLoaderData } from 'react-router';
import type { Route } from './+types/category';
import { products } from '@/data/catalogue';
import { CATEGORIES_DATA } from '@/data/categories-data';
import { BLOG_POSTS } from '@/data/blog-data';
import { seo, absoluteUrl, siteOriginFrom } from '@/lib/seo';
import { ProductGrid } from '@/components/product-grid';
import { EnquiryBanner } from '@/components/enquiry-banner';
import { ArrowRight, ArrowUpRight, ShieldCheck, CheckCircle2, ChevronRight, HelpCircle } from 'lucide-react';
import { NotFoundView } from '@/components/not-found-view';

export function loader({ params }: Route.LoaderArgs) {
  const categoryId = params.category;
  const categoryData = CATEGORIES_DATA[categoryId];

  if (!categoryData) {
    throw new Response('Category Not Found', { status: 404 });
  }

  const categoryProducts = products.filter((p) => p.category === categoryId);

  return { categoryData, categoryProducts };
}

export function meta({ loaderData, params, matches, location }: Route.MetaArgs) {
  const categoryData = loaderData?.categoryData ?? (params?.category ? CATEGORIES_DATA[params.category] : undefined);
  if (!categoryData) {
    return [{ title: 'Category Not Found | Arpit Impex' }];
  }

  const origin = siteOriginFrom(matches);
  const canonicalUrl = absoluteUrl(origin, `/category/${categoryData.id}`);

  return seo(
    { matches, location },
    {
      title: categoryData.metaTitle,
      description: categoryData.metaDescription,
      image: categoryData.image,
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
              name: 'Products',
              item: absoluteUrl(origin, '/products'),
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: categoryData.name,
              item: canonicalUrl,
            },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: categoryData.name,
          description: categoryData.metaDescription,
          url: canonicalUrl,
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: categoryData.faqs.map(([q, a]: [string, string]) => ({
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

export default function CategoryPage() {
  const { categoryData, categoryProducts } = useLoaderData<typeof loader>();

  return (
    <main className="category-page">
      {/* Category Hero & Breadcrumb */}
      <section className="section category-hero">
        <nav className="pdp-breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={14} className="pdp-breadcrumb-sep" aria-hidden="true" />
          <Link to="/products">Products</Link>
          <ChevronRight size={14} className="pdp-breadcrumb-sep" aria-hidden="true" />
          <span aria-current="page">{categoryData.shortName}</span>
        </nav>

        <div className="eyebrow category-eyebrow">
          <span />
          {categoryData.eyebrow}
        </div>

        <h1 className="category-h1">{categoryData.h1}</h1>

        <div className="category-intro-box">
          {categoryData.intro.split('\n\n').map((paragraph) => (
            <p key={paragraph.slice(0, 24)} className="category-intro-text">
              {paragraph}
            </p>
          ))}

          <div className="category-quick-specs">
            <div className="category-spec-pill">
              <strong>Materials:</strong> {categoryData.materials.join(', ')}
            </div>
            <div className="category-spec-pill">
              <strong>Available Finishes:</strong> {categoryData.finishes.join(', ')}
            </div>
            <div className="category-spec-pill">
              <strong>Target Buyers:</strong> {categoryData.buyerTypes.join(', ')}
            </div>
          </div>

          <div className="category-actions">
            <Link to={`/contact?product=${encodeURIComponent(categoryData.name)}`} className="button">
              Request Category Bulk Quote <ArrowUpRight size={16} />
            </Link>
            <Link to="/brochure" className="button outline">
              Download PDF Specification Sheets <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="section category-products-section">
        <div className="section-heading">
          <div>
            <div className="eyebrow">
              <span />
              VERIFIED CATALOGUE MODELS ({categoryProducts.length})
            </div>
            <h2>Export Models &amp; Specifications</h2>
            <p>
              Each model below is available for bulk wholesale orders, custom dimensional adaptation, and export consolidation.
            </p>
          </div>
          <Link to="/products" className="text-link">
            Explore All {products.length} Hardware Models <ArrowRight size={14} />
          </Link>
        </div>

        <ProductGrid category={categoryData.id} />
      </section>

      {/* Category FAQs */}
      {categoryData.faqs.length > 0 && (
        <section className="section category-faq-section" style={{ background: 'var(--paper)', borderTop: '1px solid var(--line)' }}>
          <div className="section-heading">
            <div>
              <div className="eyebrow">
                <span />
                FREQUENTLY ASKED QUESTIONS
              </div>
              <h2>{categoryData.shortName} Procurement FAQs</h2>
              <p>Common questions from international distributors, importers, and procurement contractors.</p>
            </div>
          </div>

          <div className="faq-accordion-group" style={{ maxWidth: '1000px' }}>
            {categoryData.faqs.map(([q, a], idx) => (
              <details key={idx} className="faq-accordion-item">
                <summary className="faq-accordion-summary">
                  <span className="faq-accordion-title">
                    <HelpCircle size={18} style={{ color: 'var(--bronze)', flexShrink: 0 }} />
                    {q}
                  </span>
                  <span className="faq-accordion-icon" aria-hidden="true">+</span>
                </summary>
                <div className="faq-accordion-content">
                  <p>{a}</p>
                </div>
              </details>
            ))}
          </div>
        </section>
      )}

      {/* Related Sourcing Guides */}
      <section className="section" style={{ borderTop: '1px solid var(--line)' }}>
        <div className="section-heading">
          <div>
            <p className="eyebrow">RELATED GUIDES</p>
            <h2>Sourcing &amp; Technical Guides for {categoryData.shortName}</h2>
          </div>
          <Link to="/blog" className="text-link">
            View All Sourcing Guides <ArrowRight size={14} />
          </Link>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
          {(() => {
            const targetPath = `/category/${categoryData.id}`;
            const matched = BLOG_POSTS.filter((b) =>
              b.relatedCategories?.some((rc) => rc.path === targetPath)
            );
            const fallback = BLOG_POSTS.filter(
              (b) => !b.relatedCategories?.some((rc) => rc.path === targetPath)
            );
            return [...matched, ...fallback].slice(0, 3);
          })().map((guide) => (
            <Link
              key={guide.slug}
              to={`/blog/${guide.slug}`}
              style={{
                background: '#ffffff',
                border: '1px solid var(--line)',
                padding: '20px',
                textDecoration: 'none',
                color: 'inherit',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '10px',
              }}
            >
              <div>
                <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--bronze)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  {guide.category}
                </span>
                <h3 style={{ fontSize: '17px', color: 'var(--navy)', margin: '8px 0', lineHeight: '1.4' }}>
                  {guide.title}
                </h3>
                <p style={{ fontSize: '13.5px', lineHeight: '1.6', color: 'var(--quiet)', margin: 0 }}>
                  {guide.summary}
                </p>
              </div>
              <span className="link-inline" style={{ fontSize: '13px' }}>
                Read Guide <ArrowRight size={14} aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Direct Category Bottom Banner */}
      <EnquiryBanner />
    </main>
  );
}

export function ErrorBoundary() {
  return (
    <NotFoundView
      eyebrow="CATEGORY NOT FOUND"
      title="Hardware Category Not Found"
      message="The product category you requested could not be found. Explore our 7 core hardware categories below or view the full catalogue."
    />
  );
}
