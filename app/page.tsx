import { Navbar } from '@/components/navbar';
import { PremiumHero } from '@/components/premium-hero';
import { FeaturedProjects } from '@/components/featured-projects';
import { PremiumAbout } from '@/components/premium-about';
import { Experience } from '@/components/experience';
import { TechStack } from '@/components/tech-stack';
import { AIExpertise } from '@/components/ai-expertise';
import { ProcessStats } from '@/components/process-stats';
import { CTA, Footer } from '@/components/cta-footer';

export default function Page() {
  return (
    <main className="bg-[#09090B] text-[#FAFAFA]">
      <Navbar />
      <div className="pt-20">
        <PremiumHero />
        <FeaturedProjects />
        <PremiumAbout />
        <Experience />
        <TechStack />
        <AIExpertise />
        <ProcessStats />
        <CTA />
        <Footer />
      </div>
    </main>
  );
}
