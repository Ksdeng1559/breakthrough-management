import { Layout } from "@/components/layout";
import {
  ApproachHero,
  ProblemSection,
  BreakthroughModel,
  ManagementImpact,
  InvestmentProcess,
  SelectionCriteria,
  ServicesProvided,
  OperationalExcellence,
  SystemsInfrastructure,
  CompetitiveAdvantages,
  InvestmentPhilosophy,
  ApproachCTA,
} from "@/components/approach";

const Approach = () => {
  return (
    <Layout>
      <ApproachHero />
      <ProblemSection />
      <BreakthroughModel />
      <ManagementImpact />
      <InvestmentProcess />
      <SelectionCriteria />
      <ServicesProvided />
      <OperationalExcellence />
      <SystemsInfrastructure />
      <CompetitiveAdvantages />
      <InvestmentPhilosophy />
      <ApproachCTA />
    </Layout>
  );
};

export default Approach;
