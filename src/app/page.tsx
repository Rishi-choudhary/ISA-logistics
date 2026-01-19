import { Container } from "@/components/ui/Container";
import { Hero } from "@/components/sections/Hero";
import { GridSection } from "@/components/sections/GridSection";
import { GroupCompanies } from "@/components/sections/GroupCompanies";
import { TrustedSection } from "@/components/sections/TrustedSection";
import { Testimonials } from "@/components/sections/Testimonials";
import { TransportationCapabilities } from "@/components/sections/TransportationCapabilities";
import { LogisticsSection } from "@/components/sections/LogisticsSection";
import { Certifications } from "@/components/sections/Certifications";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Hero />
      <GridSection />
      <TransportationCapabilities />
      <TrustedSection />
      <Testimonials />
      <Certifications />
      <LogisticsSection />
      <GroupCompanies />

    </main>
  );
}
