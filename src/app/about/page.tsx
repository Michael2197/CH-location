import { Navbar } from "@/components/navbar/Navbar";
import { AboutSection } from "@/components/sections/AboutSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { AppPromoSection } from "@/components/sections/AppPromoSection";
import { OurRecentArticlesSection } from "@/components/sections/OurRecentArticlesSection";
import { FooterSection } from "@/components/sections/FooterSection";

export default function AboutPage() {
  return (
    <div className="min-h-dvh bg-white">
      <Navbar />
      <main>
        <AboutSection />
        <HowItWorksSection />
        <AppPromoSection />
        <OurRecentArticlesSection />
        <FooterSection />
      </main>
    </div>
  );
}
