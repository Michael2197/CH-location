import { Navbar } from '@/components/navbar/Navbar';
import { Hero } from '@/components/hero/Hero';
import { AboutSection } from '@/components/sections/AboutSection';
import { LatestListingsSection } from '@/components/listings/LatestListingsSection';
import { SharedAreaSection } from '@/components/listings/SharedAreaSection';
import { MeetingRoomSection } from '@/components/listings/MeetingRoomSection';
import { PrivateOfficeSection } from '@/components/listings/PrivateOfficeSection';
import { DedicatedDeskSection } from '@/components/listings/DedicatedDeskSection';
import { FeaturedListingSection } from '@/components/featured/FeaturedListingSection';
import { HowItWorksSection } from '@/components/sections/HowItWorksSection';
import { AppPromoSection } from '@/components/sections/AppPromoSection';
import { PricingIntroSection } from '@/components/sections/PricingIntroSection';
import { PricingPlansSection } from '@/components/sections/PricingPlansSection';
import { OurRecentArticlesSection } from '@/components/sections/OurRecentArticlesSection';
import { ContactUsSection } from '@/components/sections/ContactUsSection';
import { NewsletterSection } from '@/components/sections/NewsletterSection';
import { FooterSection } from '@/components/sections/FooterSection';

export default function HomePage() {
  return (
    <div className="min-h-dvh bg-white">
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <LatestListingsSection />
        <SharedAreaSection />
        <MeetingRoomSection />
        <PrivateOfficeSection />
        <DedicatedDeskSection />
        <FeaturedListingSection />
        <HowItWorksSection />
        <AppPromoSection />
        <PricingIntroSection />
        <PricingPlansSection />
        <OurRecentArticlesSection />
        <ContactUsSection />
        <NewsletterSection />
        <FooterSection />
      </main>
    </div>
  );
}
