import type { Metadata } from 'next';
import React from 'react';
import { LegalDocumentLayout } from '@/components/LegalDocumentLayout';
import { legalConfig, termsOfServiceSections } from '@/config/legal';

export const metadata: Metadata = {
  title: 'Terms of Service | TNVCore',
  description:
    'Terms governing TNVCore AI workflow automation, managed virtual assistance, CRM operations, reporting services, and website use.',
};

export default function TermsOfServicePage() {
  return (
    <LegalDocumentLayout
      badge="Commercial Service Terms"
      title="Terms of Service"
      subtitle="The commercial, operational, and legal terms governing TNVCore automation builds, managed virtual assistance retainers, and connected systems."
      effectiveDate={legalConfig.placeholders.effectiveDate}
      lastUpdatedDate={legalConfig.placeholders.lastUpdatedDate}
      alternateLinkHref="/privacy-policy"
      alternateLinkLabel="View Privacy Policy →"
      sections={termsOfServiceSections}
    />
  );
}