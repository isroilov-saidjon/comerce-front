import { MarketingFooter, MarketingHeader } from '@/widgets/marketing-shell';
import { FaqSection } from './FaqSection';
import { FeaturesSection } from './FeaturesSection';
import { HeroSection } from './HeroSection';
import { HowItWorksSection } from './HowItWorksSection';
import { TariffsSection } from './TariffsSection';

/**
 * Guest bosh sahifasi.
 *
 * Dizayndagi 5 ta guest ekrani (landing, qanday ishlaydi, narxlar, FAQ) shu
 * yerda bo'limlar sifatida yig'ilgan — navigatsiya langarlar orqali.
 */
export function LandingPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <MarketingHeader />
      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
        <TariffsSection />
        <FaqSection />
      </main>
      <MarketingFooter />
    </div>
  );
}
