import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ScrollRevealInit } from '@/components/ScrollRevealInit';
import { SupportWidget } from '@/components/SupportWidget';
import { JsonLd } from '@/components/JsonLd';

const siteUrl = 'https://profuturetechnologies.in';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Profuture Technologies | Global Custom Software, AI, SaaS & Cloud Engineering',
    template: '%s',
  },
  description:
    'Profuture Technologies builds scalable custom software, web & mobile applications, enterprise ERP/CRM platforms, cloud solutions, and AI-powered systems for global enterprises and startups across USA, UK, Europe, UAE, Singapore, Australia, Canada & India.',
  keywords: [
    'global software development company',
    'custom software development worldwide',
    'enterprise SaaS engineering',
    'AI & machine learning development',
    'ERP CRM software solutions',
    'web and mobile app development agency',
    'cloud DevOps services',
    'cyber security services',
    'online tech internship program',
    'Profuture Technologies',
  ],
  authors: [{ name: 'Profuture Technologies' }],
  other: {
    distribution: 'global',
    coverage: 'Worldwide',
    rating: 'General',
    language: 'English',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    siteName: 'Profuture Technologies',
    locale: 'en_US',
    alternateLocale: ['en_GB', 'en_IN', 'en_CA', 'en_AU', 'en_AE'],
    images: [{ url: '/images/hero-enterprise.jpg' }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ProfutureTech',
    creator: '@ProfutureTech',
    images: ['/images/hero-enterprise.jpg'],
  },
  manifest: '/manifest.json',
  icons: {
    apple: '/images/logo.png',
  },
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: 'Profuture Technologies',
      slogan: 'Innovate | Educate | Elevate',
      url: siteUrl,
      email: 'info@profuturetechnologies.in',
      areaServed: 'Worldwide',
      knowsAbout: [
        'Custom Software Development',
        'Enterprise SaaS Engineering',
        'Artificial Intelligence and Machine Learning',
        'ERP and CRM Solutions',
        'Cloud Computing and DevOps',
        'Cyber Security Services',
        'Mobile Application Development',
        'Software Engineering Internships',
      ],
      logo: {
        '@type': 'ImageObject',
        '@id': `${siteUrl}/#logo`,
        url: `${siteUrl}/images/logo.png`,
        caption: 'Profuture Technologies Logo',
      },
      sameAs: [
        'https://www.linkedin.com/company/profuturetechnologies',
        'https://twitter.com/ProfutureTech',
        'https://www.instagram.com/profuturetechnologies',
        'https://www.facebook.com/profuturetechnologies',
      ],
      contactPoint: [
        {
          '@type': 'ContactPoint',
          telephone: '+91-62000-86078',
          contactType: 'sales',
          areaServed: ['US', 'GB', 'CA', 'AU', 'AE', 'SG', 'IN', 'EU'],
          availableLanguage: ['English', 'Hindi'],
        },
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: 'Profuture Technologies',
      publisher: { '@id': `${siteUrl}/#organization` },
      inLanguage: 'en',
      potentialAction: {
        '@type': 'SearchAction',
        target: `${siteUrl}/services?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    },
  ],
};

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      '@id': `${siteUrl}/#local-in`,
      name: 'Profuture Technologies - Global Engineering HQ',
      url: siteUrl,
      telephone: '+91 62000 86078',
      email: 'info@profuturetechnologies.in',
      areaServed: 'Worldwide',
      priceRange: '$$$',
      image: `${siteUrl}/images/hero-enterprise.jpg`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Rasoolpur Nawada, Industrial Area, Sector 62',
        addressLocality: 'Noida',
        addressRegion: 'Uttar Pradesh',
        postalCode: '201301',
        addressCountry: 'IN',
      },
      geo: { '@type': 'GeoCoordinates', latitude: 28.6273, longitude: 77.3725 },
    },
    {
      '@type': 'ProfessionalService',
      '@id': `${siteUrl}/#global-us`,
      name: 'Profuture Technologies - North America Delivery Desk',
      url: `${siteUrl}/?loc=us`,
      areaServed: ['US', 'CA'],
      address: { '@type': 'PostalAddress', addressLocality: 'Austin', addressRegion: 'TX', addressCountry: 'US' },
    },
    {
      '@type': 'ProfessionalService',
      '@id': `${siteUrl}/#global-uk`,
      name: 'Profuture Technologies - UK & Europe Delivery Desk',
      url: `${siteUrl}/?loc=uk`,
      areaServed: ['GB', 'EU', 'DE', 'NL'],
      address: { '@type': 'PostalAddress', addressLocality: 'London', addressCountry: 'GB' },
    },
    {
      '@type': 'ProfessionalService',
      '@id': `${siteUrl}/#global-ae`,
      name: 'Profuture Technologies - Middle East Delivery Desk',
      url: `${siteUrl}/?loc=ae`,
      areaServed: ['AE', 'SA'],
      address: { '@type': 'PostalAddress', addressLocality: 'Dubai', addressCountry: 'AE' },
    },
    {
      '@type': 'ProfessionalService',
      '@id': `${siteUrl}/#global-au`,
      name: 'Profuture Technologies - APAC & Australia Delivery Desk',
      url: `${siteUrl}/?loc=au`,
      areaServed: ['AU', 'SG', 'NZ'],
      address: { '@type': 'PostalAddress', addressLocality: 'Sydney', addressRegion: 'NSW', addressCountry: 'AU' },
    },
  ],
};

const themeInitScript = `(function(){try{var s=localStorage.getItem('profuture_theme');var t=s?s:'light';if(t==='dark'){document.documentElement.classList.add('dark');}else{document.documentElement.classList.remove('dark');}}catch(e){document.documentElement.classList.remove('dark');}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Nunito:wght@300;400;500;600;700;800;900&family=Poppins:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-white text-[#212529] dark:bg-[#070d1b] dark:text-[#e6eefb] font-sans antialiased overflow-x-hidden transition-colors duration-300">
        <JsonLd data={organizationSchema} />
        <JsonLd data={localBusinessSchema} />
        <ScrollRevealInit />
        <Header />
        {children}
        <Footer />
        <SupportWidget />
      </body>
    </html>
  );
}
