import { Navbar } from "@/components/landing/navbar";
import { Hero } from "@/components/landing/hero";
import { TrustedBy } from "@/components/landing/trusted-by";
import { QuickFeatures } from "@/components/landing/quick-features";
import { ValuePillars } from "@/components/landing/value-pillars";
import { OutletTypes } from "@/components/landing/outlet-types";
import { SolutionsCards } from "@/components/landing/solutions-cards";
import { FeaturesSection } from "@/components/landing/features-section";
import { DashboardShowcase } from "@/components/landing/dashboard-showcase";
import { AnalyticsSection } from "@/components/landing/analytics-section";
import { WorkflowSection } from "@/components/landing/workflow-section";
import { SpecializedSolutions } from "@/components/landing/specialized-solutions";
import { Integrations } from "@/components/landing/integrations";
import { HardwareSection } from "@/components/landing/hardware-section";
import { FeaturedTestimonial } from "@/components/landing/featured-testimonial";
import { Testimonials } from "@/components/landing/testimonials";
import { ResourcesSection } from "@/components/landing/resources-section";
import { Pricing } from "@/components/landing/pricing";
import { FAQ } from "@/components/landing/faq";
import { FinalCTA } from "@/components/landing/final-cta";
import { Footer } from "@/components/landing/footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <TrustedBy />
      <QuickFeatures />
      <ValuePillars />
      <OutletTypes />
      <SolutionsCards />
      <FeaturesSection />
      <DashboardShowcase />
      <AnalyticsSection />
      <WorkflowSection />
      <SpecializedSolutions />
      <Integrations />
      <HardwareSection />
      <FeaturedTestimonial />
      <Testimonials />
      <ResourcesSection />
      <Pricing />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  );
}
