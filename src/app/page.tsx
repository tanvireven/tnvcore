import { Footer } from '@/components/Footer';
import { LandingPageClient } from '@/components/LandingPageClient';

export default function LandingPage() {
  return (
    <div className="relative min-h-screen bg-[#080B1A] text-[#F8FAFC]">
      <LandingPageClient />
      <Footer />
    </div>
  );
}
