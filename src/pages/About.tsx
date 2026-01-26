import { Layout } from "@/components/layout";
import {
  AboutHero,
  PhilosophySection,
  MissionVisionValues,
  CoreValues,
  CharityCommitment,
  AboutCTA,
} from "@/components/about";

const About = () => {
  return (
    <Layout>
      <AboutHero />
      <PhilosophySection />
      <MissionVisionValues />
      <CoreValues />
      <CharityCommitment />
      <AboutCTA />
    </Layout>
  );
};

export default About;
