import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import ServicesSection from "@/components/sections/ServicesSection";
import WhyChooseUsSection from "@/components/sections/WhyChooseUsSection";
import TeamSection from "@/components/sections/TeamSection";
import HowItWorksSection from "@/components/sections/HowItWorksSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import FaqSection from "@/components/sections/FaqSection";
import ContactSection from "@/components/sections/ContactSection";
import {
  activeTemplate,
  type AboutVariantKey,
  type ContactVariantKey,
  type FaqVariantKey,
  type HeroVariantKey,
  type HowItWorksVariantKey,
  type ServicesVariantKey,
  type TeamVariantKey,
  type TestimonialsVariantKey,
  type WhyChooseUsVariantKey,
} from "@/data/nexoraData";

export default function HomePage() {
  return (
    <>
      {activeTemplate.pages.home.components.map(({ key, component }) => {
        switch (key) {
          case "Hero":
            return (
              <HeroSection
                key={key}
                variant={component as HeroVariantKey}
              />
            );
          case "About":
            return (
              <AboutSection
                key={key}
                variant={component as AboutVariantKey}
              />
            );
          case "Services":
            return (
              <ServicesSection
                key={key}
                variant={component as ServicesVariantKey}
              />
            );
          case "WhyChooseUs":
            return (
              <WhyChooseUsSection
                key={key}
                variant={component as WhyChooseUsVariantKey}
              />
            );
          case "Team":
            return (
              <TeamSection
                key={key}
                variant={component as TeamVariantKey}
              />
            );
          case "HowItWorks":
            return (
              <HowItWorksSection
                key={key}
                variant={component as HowItWorksVariantKey}
              />
            );
          case "Testimonials":
            return (
              <TestimonialsSection
                key={key}
                variant={component as TestimonialsVariantKey}
              />
            );
          case "Faq":
            return (
              <FaqSection
                key={key}
                variant={component as FaqVariantKey}
              />
            );
          case "Contact":
            return (
              <ContactSection
                key={key}
                variant={component as ContactVariantKey}
              />
            );
          default:
            return null;
        }
      })}
    </>
  );
}
