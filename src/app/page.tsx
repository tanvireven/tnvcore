import { Footer } from '@/components/Footer';
import { LandingPageClient } from '@/components/LandingPageClient';

export default function LandingPage() {
  return (
    <div className="relative min-h-screen bg-[#F6F9FC] text-[#1F2A44]">
      <LandingPageClient />
      <Footer />
    </div>
  );
}
