import type { Metadata } from 'next';
import React from 'react';
import { LegalDocumentLayout } from '@/components/LegalDocumentLayout';
import {
  legalConfig,
  privacyPolicySections,
  privacyPolicySectionsBn,
} from '@/config/legal';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Learn how TNVCore collects, uses, and safeguards business, healthcare, and operational data across our AI automation and web software services.',
  alternates: {
    canonical: '/privacy-policy',
  },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalDocumentLayout
      badge="Legal & Data Governance"
      bnBadge="আইনি ও ডেটা সুরক্ষা নীতিমালা"
      title="Privacy Policy"
      bnTitle="প্রাইভেসি পলিসি (Privacy Policy)"
      subtitle="How TNVCore handles visitor information, client operational data, Healthcare Web Suite records, and hybrid AI processors."
      bnSubtitle="TNVCore কীভাবে ভিজিটর তথ্য, ক্লায়েন্টের অপারেশনাল ডেটা, হেলথকেয়ার ওয়েব স্যুট রেকর্ড এবং হাইব্রিড AI প্রসেসর পরিচালনা করে।"
      effectiveDate={legalConfig.placeholders.effectiveDate}
      lastUpdatedDate={legalConfig.placeholders.lastUpdatedDate}
      alternateLinkHref="/terms-of-service"
      alternateLinkLabel="View Terms of Service →"
      bnAlternateLinkLabel="টার্মস অব সার্ভিস দেখুন →"
      sections={privacyPolicySections}
      bnSections={privacyPolicySectionsBn}
    />
  );
}