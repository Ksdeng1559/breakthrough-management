import { Layout } from "@/components/layout";
import { motion } from "framer-motion";

const Team = () => {
  return (
    <Layout>
      <section className="pt-32 pb-20 bg-primary">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <span className="text-sm font-semibold tracking-wider uppercase text-accent mb-4 block">
              Our People
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
              Leadership Team
            </h1>
            <p className="text-xl text-primary-foreground/80">
              Decades of experience in business development, mining, and value creation.
            </p>
          </motion.div>
        </div>
      </section>
      
      <section className="py-20 bg-background">
        <div className="section-container">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-lg text-muted-foreground">
              This page is under construction. Check back soon for our team profiles.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Team;
