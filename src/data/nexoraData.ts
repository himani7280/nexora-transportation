import rawJson from "./nexoraContent.json";

export const nexoraContent = rawJson.Nexora;

export type TemplateId = keyof typeof nexoraContent.templateComponents;
export const ACTIVE_TEMPLATE_ID: TemplateId = "template-1";
export const activeTemplate = nexoraContent.templateComponents[ACTIVE_TEMPLATE_ID];

export const nexoraFonts = nexoraContent.fonts;

type SiteChromeVariants = typeof nexoraContent.sections.SiteChromeContent.variants;
export type SiteChromeVariantKey = keyof SiteChromeVariants;

type MediaVariants = typeof nexoraContent.sections.Media.variants;
export type MediaVariantKey = keyof MediaVariants;
export type MediaImageKey =
  keyof MediaVariants["NexoraImages1"]["images"];

type HeroVariants = typeof nexoraContent.sections.Hero.variants;
export type HeroVariantKey = keyof HeroVariants;

type AboutVariants = typeof nexoraContent.sections.About.variants;
export type AboutVariantKey = keyof AboutVariants;

type ServicesVariants = typeof nexoraContent.sections.Services.variants;
export type ServicesVariantKey = keyof ServicesVariants;

type WhyChooseUsVariants = typeof nexoraContent.sections.WhyChooseUs.variants;
export type WhyChooseUsVariantKey = keyof WhyChooseUsVariants;

type TeamVariants = typeof nexoraContent.sections.Team.variants;
export type TeamVariantKey = keyof TeamVariants;

type HowItWorksVariants = typeof nexoraContent.sections.HowItWorks.variants;
export type HowItWorksVariantKey = keyof HowItWorksVariants;

type TestimonialsVariants = typeof nexoraContent.sections.Testimonials.variants;
export type TestimonialsVariantKey = keyof TestimonialsVariants;

type FaqVariants = typeof nexoraContent.sections.Faq.variants;
export type FaqVariantKey = keyof FaqVariants;

type ContactVariants = typeof nexoraContent.sections.Contact.variants;
export type ContactVariantKey = keyof ContactVariants;

export function getSiteChrome(
  variant: SiteChromeVariantKey = activeTemplate.shared
    .Navbar as SiteChromeVariantKey
) {
  return nexoraContent.sections.SiteChromeContent.variants[variant];
}

export function getMediaImages(
  variant: MediaVariantKey = activeTemplate.shared.Media as MediaVariantKey
) {
  return nexoraContent.sections.Media.variants[variant].images;
}

export function getImageUrl(key: string): string {
  const images = getMediaImages();
  return images[key as MediaImageKey] ?? key;
}

export function getHeroVariant(variant: HeroVariantKey = "NexoraHomeHero1") {
  return nexoraContent.sections.Hero.variants[variant];
}

export function getAboutVariant(variant: AboutVariantKey = "NexoraAbout1") {
  return nexoraContent.sections.About.variants[variant];
}

export function getServicesVariant(
  variant: ServicesVariantKey = "NexoraServices1"
) {
  return nexoraContent.sections.Services.variants[variant];
}

export function getWhyChooseUsVariant(
  variant: WhyChooseUsVariantKey = "NexoraWhyChooseUs1"
) {
  return nexoraContent.sections.WhyChooseUs.variants[variant];
}

export function getTeamVariant(variant: TeamVariantKey = "NexoraTeam1") {
  return nexoraContent.sections.Team.variants[variant];
}

export function getHowItWorksVariant(
  variant: HowItWorksVariantKey = "NexoraHowItWorks1"
) {
  return nexoraContent.sections.HowItWorks.variants[variant];
}

export function getTestimonialsVariant(
  variant: TestimonialsVariantKey = "NexoraTestimonials1"
) {
  return nexoraContent.sections.Testimonials.variants[variant];
}

export function getFaqVariant(variant: FaqVariantKey = "NexoraFaq1") {
  return nexoraContent.sections.Faq.variants[variant];
}

export function getContactVariant(
  variant: ContactVariantKey = "NexoraContact1"
) {
  return nexoraContent.sections.Contact.variants[variant];
}
