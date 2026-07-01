import { lazy, Suspense, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Header from "@/components/Header";
import SEO from "@/components/SEO";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";

// Lazy-load below-fold sections
const AboutSection = lazy(() => import("@/components/AboutSection"));
const LocationSection = lazy(() => import("@/components/LocationSection"));
const ExperienceSection = lazy(() => import("@/components/ExperienceSection"));
const DiningSection = lazy(() => import("@/components/DiningSection"));
const WellnessSection = lazy(() => import("@/components/WellnessSection"));
const SuitesSection = lazy(() => import("@/components/SuitesSection"));
const TestimonialSection = lazy(() => import("@/components/TestimonialSection"));
const CorporateSection = lazy(() => import("@/components/CorporateSection"));
const ClusterSection = lazy(() => import("@/components/ClusterSection"));

const SectionFallback = () => (
  <div className="py-24 flex items-center justify-center">
    <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
  </div>
);

const Index = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth" });
        }, 400);
      }
    }
  }, [location.hash]);

  return (
    <div className="min-h-screen">
      <SEO
        title="The Vynyard, Accra — Residential Luxury"
        description="Experience residential luxury and total autonomy at The Vynyard, Accra. Fully serviced residences in Ghana's diplomatic quarter."
        path="/"
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "The Vynyard, Accra",
            url: "https://thevynyardaccra.com/",
            logo: "https://thevynyardaccra.com/icon-512.png",
          },
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "The Vynyard, Accra",
            url: "https://thevynyardaccra.com/",
          },
        ]}
      />
      <Header />
      <main>
        <Hero />
        <Suspense fallback={<SectionFallback />}>
          <AboutSection />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <LocationSection />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <ExperienceSection />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <DiningSection />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <WellnessSection />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <SuitesSection />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <TestimonialSection />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <CorporateSection />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <ClusterSection />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
};

export default Index;

