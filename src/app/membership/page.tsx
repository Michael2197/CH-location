import { Navbar } from "@/components/navbar/Navbar";
import { PricingIntroSection } from "@/components/sections/PricingIntroSection";
import { PricingPlansSection } from "@/components/sections/PricingPlansSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactUsSection } from "@/components/sections/ContactUsSection";
import { NewsletterSection } from "@/components/sections/NewsletterSection";
import { FooterSection } from "@/components/sections/FooterSection";

export default function MembershipPage() {
  return (
    <div className="min-h-dvh bg-white">
      <Navbar />
      <main>
        <PricingIntroSection />
        <PricingPlansSection />
        <HowItWorksSection />
        <AboutSection />
        <ContactUsSection />
        <NewsletterSection />
        <FooterSection />
      </main>
    </div>
  );
}
