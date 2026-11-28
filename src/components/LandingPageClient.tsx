'use client';

import React, { useState } from 'react';
import { siteConfig } from '@/config/site';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { FeaturedSolutionsSection } from '@/components/FeaturedSolutionsSection';
import { ProblemSection } from '@/components/ProblemSection';
import { ServicesSection } from '@/components/ServicesSection';
import { UseCasesSection } from '@/components/UseCasesSection';
import { ProcessSection } from '@/components/ProcessSection';
import { WorkflowDemo } from '@/components/WorkflowDemo';
import { WhyTNVCoreSection } from '@/components/WhyTNVCoreSection';
import { GovernanceSection } from '@/components/GovernanceSection';
import { PricingSection } from '@/components/PricingSection';
import { FAQSection } from '@/components/FAQSection';
import { ContactSection } from '@/components/ContactSection';
import { ProductShowcaseSection } from '@/components/ProductShowcaseSection';
import type { ContactFormValues } from '@/lib/validations/contact';

export function LandingPageClient() {
  const [selectedService, setSelectedService] = useState<
    ContactFormValues['service']
  >(
    'AI Workflow Automation'
  );

  const handleBookCall = () => {
    if (siteConfig.integrations.bookingUrl) {
      window.open(siteConfig.integrations.bookingUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    setSelectedService('General Discovery Inquiry');
    const contactSection = document.getElementById('contact');
    contactSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Navbar onSelectService={setSelectedService} />
      <main id="main-content">
        <HeroSection onBookCall={handleBookCall} />
        <ProblemSection />
        <ServicesSection onSelectService={setSelectedService} />
        <div id="workflows" className="scroll-mt-20">
          <WorkflowDemo />
        </div>
        <ProductShowcaseSection />
        <FeaturedSolutionsSection onSelectService={setSelectedService} />
        <UseCasesSection />
        <ProcessSection />
        <WhyTNVCoreSection />
        <GovernanceSection />
        <PricingSection onSelectTier={setSelectedService} />
        <FAQSection />
        <ContactSection
          selectedService={selectedService}
          onSelectService={setSelectedService}
        />
      </main>
    </>
  );
}