import type { Metadata } from 'next';
import React from 'react';
import { LegalDocumentLayout } from '@/components/LegalDocumentLayout';
import {
  legalConfig,
  termsOfServiceSections,
  termsOfServiceSectionsBn,
} from '@/config/legal';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description:
    'Terms governing TNVCore AI workflow automation, Healthcare Web Suite, custom SaaS, KPI dashboards, and website use.',
  alternates: {
    canonical: '/terms-of-service',
  },
};

export default function TermsOfServicePage() {
  return (
    <LegalDocumentLayout
      badge="Commercial Service Terms"
      bnBadge="বাণিজ্যিক ও সেবা শর্তাবলি"
      title="Terms of Service"
      bnTitle="টার্মস অব সার্ভিস (Terms of Service)"
      subtitle="The commercial, operational, and legal terms governing TNVCore AI automation builds, Healthcare Web Suite subscriptions, and connected systems."
      bnSubtitle="TNVCore-এর AI অটোমেশন, হেলথকেয়ার ওয়েব স্যুট সাবস্ক্রিপশন এবং কাস্টম সফটওয়্যার সেবার বাণিজ্যিক ও আইনি শর্তাবলি।"
      effectiveDate={legalConfig.placeholders.effectiveDate}
      lastUpdatedDate={legalConfig.placeholders.lastUpdatedDate}
      alternateLinkHref="/privacy-policy"
      alternateLinkLabel="View Privacy Policy →"
      bnAlternateLinkLabel="প্রাইভেসি পলিসি দেখুন →"
      sections={termsOfServiceSections}
      bnSections={termsOfServiceSectionsBn}
    />
  );
}