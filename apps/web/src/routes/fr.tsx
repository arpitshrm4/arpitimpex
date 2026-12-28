import type { Route } from './+types/fr';
import { seo } from '@/lib/seo';
import { images, companyInfo } from '@/data/catalogue';
import { Hero } from '@/components/home/hero';
import { TrustStrip } from '@/components/home/trust-strip';
import { Categories } from '@/components/home/categories';
import { Featured } from '@/components/home/featured';
import { WhyUs } from '@/components/home/why-us';
import { ExportFaqs, FR_HOME_EXPORT_FAQS } from '@/components/home/export-faqs';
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
      title: 'Exportateur Quincaillerie & Serrures Inde | Arpit Impex',
      description:
        'Arpit Impex exporte des serrures de porte, cylindres européens, poignées, pentures de portail et verrous depuis Aligarh, Inde. Demandez un devis B2B.',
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
          sameAs: [companyInfo.googleBusinessUrl],
          description:
            'Fabricant et exportateur de quincaillerie architecturale basé à Aligarh, Inde : serrures, boîtiers à mortaiser, cylindres, poignées et pentures pour commandes B2B.',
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
          mainEntity: FR_HOME_EXPORT_FAQS.map(([q, a]) => ({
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

export default function FrenchHomePage() {
  return (
    <main>
      <Hero lang="fr" />
      <TrustStrip lang="fr" />
      <Categories lang="fr" />
      <Featured lang="fr" />
      <WhyUs lang="fr" />
      <ExportFaqs lang="fr" />
      <EnquiryBanner lang="fr" />
    </main>
  );
}
