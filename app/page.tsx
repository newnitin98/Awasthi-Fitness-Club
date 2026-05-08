import HeroSection         from "@/components/sections/HeroSection";
import TrustStrip          from "@/components/sections/TrustStrip";
import AboutSection        from "@/components/sections/AboutSection";
import ProgramsSection     from "@/components/sections/ProgramsSection";
import FacilitiesSection   from "@/components/sections/FacilitiesSection";
import WhyUsSection        from "@/components/sections/WhyUsSection";
import MembershipCTA       from "@/components/sections/MembershipCTA";
import GalleryPreview      from "@/components/sections/GalleryPreview";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import InstagramSection    from "@/components/sections/InstagramSection";
import ContactSection      from "@/components/sections/ContactSection";
import FinalCTA            from "@/components/sections/FinalCTA";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustStrip />
      <AboutSection />
      <ProgramsSection />
      <FacilitiesSection />
      <WhyUsSection />
      <MembershipCTA />
      <GalleryPreview />
      <TestimonialsSection />
      <InstagramSection />
      <ContactSection />
      <FinalCTA />
    </>
  );
}
