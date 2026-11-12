import { Nav } from "@/components/marketing/Nav";
import { Hero } from "@/components/marketing/Hero";
import { FeatureStrip } from "@/components/marketing/FeatureStrip";
import { PricingStrip } from "@/components/marketing/PricingStrip";
import { Footer } from "@/components/marketing/Footer";

export default function HomePage() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />
        <FeatureStrip />
        <PricingStrip />
      </main>
      <Footer />
    </>
  );
}
