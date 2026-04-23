import { Navbar } from "@/components/navbar/Navbar";
import { ContactUsSection } from "@/components/sections/ContactUsSection";
import { MapLocationSection } from "@/components/sections/MapLocationSection";
import { AppPromoSection } from "@/components/sections/AppPromoSection";
import { OurRecentArticlesSection } from "@/components/sections/OurRecentArticlesSection";
import { FooterSection } from "@/components/sections/FooterSection";

export default function ContactUsPage() {
  return (
    <div className="min-h-dvh bg-white">
      <Navbar />
      <main>
        <ContactUsSection />
        <MapLocationSection />
        <AppPromoSection />
        <OurRecentArticlesSection />
        <FooterSection />
      </main>
    </div>
  );
}
