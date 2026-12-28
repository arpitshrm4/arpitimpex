import type { Route } from './+types/home';
import { seo } from '@/lib/seo';
import { images, companyInfo } from '@/data/catalogue';
import { Hero } from '@/components/home/hero';
import { TrustStrip } from '@/components/home/trust-strip';
import { Categories } from '@/components/home/categories';
import { WhyUs } from '@/components/home/why-us';
import { Featured } from '@/components/home/featured';
import { ExportFaqs, HOME_EXPORT_FAQS } from '@/components/home/export-faqs';
import { EnquiryBanner } from '@/components/enquiry-banner';
export const links: Route.LinksFunction = () => [
  {
    rel: 'preload',
    as: 'image',
    href: '/images/hero-penta-bolt-rim-lock-mobile.webp',
    type: 'image/webp',
    media: '(max-width: 640px)',
    fetchPriority: 'high',
  },
  {
    rel: 'preload',
    as: 'image',
    href: images.hero,
    type: 'image/webp',
    media: '(min-width: 641px)',
    fetchPriority: 'high',
  },
];

export function meta({ matches, location }: Route.MetaArgs) {
  return seo(
    { matches, location },
    {
      title: 'Ironmongery & Door Hardware Exporter India | Arpit Impex',
      description:
        'Arpit Impex exports ironmongery, door locks, cylinders, handles, hinges and gate hardware from Aligarh, India. Request a bulk quote.',
      image: images.hero,
      alternates: [
        { hreflang: 'en', path: '/' },
        { hreflang: 'fr', path: '/fr' },
        { hreflang: 'x-default', path: '/' },
      ],
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: 'Arpit Impex',
          url: 'https://arpitimpex.com',
          logo: 'https://arpitimpex.com/images/logo.webp',
          telephone: companyInfo.phone,
          email: companyInfo.email,
          vatID: companyInfo.gstNumber,
          taxID: companyInfo.gstNumber,
          foundingDate: '2017',
          founder: {
            '@type': 'Person',
            name: 'Arpit Sharma',
          },
          address: {
            '@type': 'PostalAddress',
            streetAddress: companyInfo.address,
            addressLocality: companyInfo.city,
            addressRegion: companyInfo.state,
            postalCode: companyInfo.pincode,
            addressCountry: 'IN',
          },
          // TODO: Add verified IndiaMART profile URL to sameAs when confirmed
          sameAs: [companyInfo.googleBusinessUrl],
          description:
            'Architectural door hardware supplier and manufacturer based in Aligarh, India, providing door locks, mortise lock bodies, cylinders, handles, and export coordination for bulk B2B orders.',
        },
        {
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: 'Arpit Impex',
          url: 'https://arpitimpex.com',
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: HOME_EXPORT_FAQS.map(([q, a]) => ({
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
export default function HomePage() {
  return (
    <main>
      <Hero />
      <TrustStrip />
      <Categories />
      <Featured />
      <WhyUs />
      <ExportFaqs />
      <EnquiryBanner />
    </main>
  );
}
