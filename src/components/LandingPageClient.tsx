'use client';

import React, { useState } from 'react';
import { siteConfig } from '@/config/site';
import { InteractivePointerGlow } from '@/components/ui/AnimatedBackgrounds';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { PromoBannerSlider } from '@/components/PromoBannerSlider';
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

export function LandingPageClient() {
  const [selectedService, setSelectedService] = useState<string>(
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
      <InteractivePointerGlow />
      <Navbar onSelectService={setSelectedService} />
      <main id="main-content">
        <HeroSection onBookCall={handleBookCall} />
        <PromoBannerSlider onSelectService={setSelectedService} />
        <ProblemSection />
        <ServicesSection onSelectService={setSelectedService} />
        <div id="workflows" className="scroll-mt-20">
          <WorkflowDemo />
        </div>
        <ProductShowcaseSection />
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