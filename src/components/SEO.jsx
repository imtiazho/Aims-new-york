import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';

const pages = {
  '/': {
    title: 'AIMS & Associates | Financial & Corporate Advisory in Bangladesh',
    description: 'AIMS & Associates provides professional financial reporting, taxation, valuation, fundraising and corporate advisory services for businesses in Bangladesh.',
  },
  '/about': {
    title: 'About AIMS & Associates | Financial Consultancy in Bangladesh',
    description: 'Learn about AIMS & Associates, a Bangladesh-based consultancy supporting businesses with accounting, taxation, valuation and corporate financial advisory.',
  },
  '/services': {
    title: 'Financial & Corporate Advisory Services | AIMS & Associates',
    description: 'Explore AIMS services in accounting and financial reporting, taxation and compliance, corporate advisory, valuation, fundraising and transactions.',
  },
  '/why-aims': {
    title: 'Why AIMS & Associates | Our Advisory Approach',
    description: 'See how AIMS & Associates approaches professional excellence, integrity, client-focused solutions and practical financial advisory.',
  },
  '/contact': {
    title: 'Contact AIMS & Associates | Financial Advisory in Bangladesh',
    description: 'Contact AIMS & Associates to discuss financial reporting, taxation, valuation, fundraising or corporate advisory requirements.',
  },
};

export function SEO() {
  const { pathname } = useLocation();
  const page = pages[pathname] || {
    title: 'Page Not Found | AIMS & Associates',
    description: 'The requested page could not be found. Visit AIMS & Associates for financial and corporate advisory services.',
  };
  const origin = typeof window === 'undefined' ? '' : window.location.origin;
  const canonical = `${origin}${pathname}`;
  const ogImage = `${origin}/images/og-preview.png`;
  const isKnownPage = Object.hasOwn(pages, pathname);
  const organization = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'AIMS & Associates',
    url: origin,
    image: ogImage,
    logo: `${origin}/images/icon.png`,
    description: 'A Bangladesh-based professional financial and corporate consultancy firm.',
    email: 'info@aimsasso.com',
    areaServed: { '@type': 'Country', name: 'Bangladesh' },
    knowsAbout: [
      'Accounting and financial reporting',
      'Taxation and regulatory compliance',
      'Corporate financial advisory',
      'Business and asset valuation',
      'Fundraising and transaction advisory',
    ],
  };

  return <Helmet>
    <title>{page.title}</title>
    <meta name="description" content={page.description}/>
    <meta name="robots" content={isKnownPage ? 'index, follow, max-image-preview:large' : 'noindex, follow'}/>
    <link rel="canonical" href={canonical}/>
    <meta property="og:type" content="website"/>
    <meta property="og:site_name" content="AIMS & Associates"/>
    <meta property="og:title" content={page.title}/>
    <meta property="og:description" content={page.description}/>
    <meta property="og:url" content={canonical}/>
    <meta property="og:image" content={ogImage}/>
    <meta property="og:image:alt" content="AIMS & Associates — financial and corporate advisory"/>
    <meta property="og:image:type" content="image/png"/>
    <meta property="og:locale" content="en_BD"/>
    <meta name="twitter:card" content="summary_large_image"/>
    <meta name="twitter:title" content={page.title}/>
    <meta name="twitter:description" content={page.description}/>
    <meta name="twitter:image" content={ogImage}/>
    <script type="application/ld+json">{JSON.stringify(organization)}</script>
  </Helmet>;
}
