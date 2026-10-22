import type { Metadata } from 'next';
import React from 'react';
import { LegalDocumentLayout } from '@/components/LegalDocumentLayout';
import { legalConfig, privacyPolicySections } from '@/config/legal';

export const metadata: Metadata = {
  title: 'Privacy Policy | TNVCore',
  description:
    'Learn how TNVCore collects, uses, and safeguards business and operational data across our AI automation and managed virtual assistant services.',
};

export default function PrivacyPolicyPage() {
  return (
    <LegalDocumentLayout
      badge="Legal & Data Governance"
      title="Privacy Policy"
      subtitle="How TNVCore handles visitor information, client operational data, connected business platforms, and third-party AI processors."
      effectiveDate={legalConfig.placeholders.effectiveDate}
      lastUpdatedDate={legalConfig.placeholders.lastUpdatedDate}
      alternateLinkHref="/terms-of-service"
      alternateLinkLabel="View Terms of Service →"
      sections={privacyPolicySections}
    />
  );
}