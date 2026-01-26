import { Layout } from "@/components/layout";
import {
  HeroSection,
  StatsBar,
  ValuePropositions,
  ElevatorPitch,
  PortfolioPreview,
  CTASection,
} from "@/components/home";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <StatsBar />
      <ValuePropositions />
      <ElevatorPitch />
      <PortfolioPreview />
      <CTASection />
    </Layout>
  );
};

export default Index;
