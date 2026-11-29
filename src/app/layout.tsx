import type { Metadata, Viewport } from 'next';
import { cookies, headers } from 'next/headers';
import { Plus_Jakarta_Sans } from 'next/font/google';
import localFont from 'next/font/local';
import './globals.css';
import { LanguageProvider } from '@/components/LanguageProvider';
import { contactEmail } from '@/config/contact';
import { LANGUAGE_COOKIE, type Lang } from '@/config/translations';

export const instant = false;

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const solaimanLipi = localFont({
  src: [
    {
      path: '../../public/fonts/SolaimanLipi.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../../public/fonts/SolaimanLipi-Bold.woff2',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-solaiman-lipi',
  display: 'swap',
});

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.tnvcore.com'
).replace(/\/$/, '');

export const viewport: Viewport = {
  themeColor: '#F6F9FC',
  colorScheme: 'light',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'TNVCore — AI Workflow Automation, Healthcare Web Suite & KPI Dashboards',
    template: '%s | TNVCore',
  },
  description:
    'TNVCore builds 24/7 Bangla, English & Banglish AI agents, Healthcare Web Suites with automated WhatsApp PDF lab reports, and real-time B2B financial KPI dashboards.',
  applicationName: 'TNVCore',
  authors: [{ name: 'Md Tanvir Hossain', url: siteUrl }],
  creator: 'Md Tanvir Hossain',
  publisher: 'TNVCore',
  keywords: [
    'TNVCore',
    'AI Workflow Automation Bangladesh',
    'Bangla AI Chatbot',
    'Banglish AI Agent',
    'Healthcare Web Suite Bangladesh',
    'Diagnostic Center Lab Report Software',
    'WhatsApp PDF Lab Report Automation',
    'Real-Time KPI Dashboard',
    'B2B Automation & BI',
    'Custom SaaS Next.js Bangladesh',
  ],
  alternates: {
    canonical: './',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    alternateLocale: ['bn_BD'],
    url: siteUrl,
    siteName: 'TNVCore',
    title: 'TNVCore — AI Workflow Automation, Healthcare Web Suite & KPI Dashboards',
    description:
      'Production-grade AI agents, clinic & diagnostic management software with automated WhatsApp PDF reports, and real-time financial KPI dashboards.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TNVCore — AI Automation, Healthcare Web Suite & KPI Dashboards',
    description:
      '24/7 multilingual AI agents, automated WhatsApp PDF lab reports for clinics, and real-time B2B KPI dashboards.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  category: 'Technology',
};

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: 'TNVCore',
      url: siteUrl,
      email: contactEmail,
      description:
        'Software engineering and AI automation company specializing in multilingual AI agents, Healthcare Web Suites, custom SaaS portals, and real-time KPI dashboards.',
      founder: {
        '@type': 'Person',
        name: 'Md Tanvir Hossain',
        jobTitle: 'Founder & Principal Engineer',
      },
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Chowdala',
        addressLocality: 'Gomastapur, Chapainawabganj',
        addressRegion: 'Rajshahi Division',
        addressCountry: 'BD',
      },
      areaServed: ['BD', 'US', 'GB', 'CA', 'AU'],
      knowsAbout: [
        'AI Workflow Automation',
        'Multilingual Natural Language Processing (Bangla, English, Banglish)',
        'Healthcare Clinic & Diagnostic Management Software',
        'Real-Time Business Intelligence & Financial KPI Dashboards',
        'Full-Stack Next.js & Python Web Applications',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: 'TNVCore',
      publisher: {
        '@id': `${siteUrl}/#organization`,
      },
      inLanguage: ['en', 'bn'],
    },
  ],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [cookieStore, requestHeaders] = await Promise.all([cookies(), headers()]);
  const savedLanguage = cookieStore.get(LANGUAGE_COOKIE)?.value;
  const acceptedLanguages = requestHeaders.get('accept-language')?.toLowerCase() ?? '';
  const isBengaliRequest =
    requestHeaders.get('x-vercel-ip-country') === 'BD' ||
    acceptedLanguages
      .split(',')
      .some((language) => /^bn(?:-|;|$)/.test(language.trim()));
  const initialLang: Lang =
    savedLanguage === 'bn' || savedLanguage === 'en'
      ? savedLanguage
      : isBengaliRequest
        ? 'bn'
        : 'en';

  return (
    <html
      lang={initialLang}
      className={`${plusJakarta.variable} ${solaimanLipi.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#F6F9FC] font-sans text-[#1F2A44] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
          }}
        />
        <LanguageProvider initialLang={initialLang}>{children}</LanguageProvider>
      </body>
    </html>
  );
}