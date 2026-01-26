import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Users, Briefcase } from "lucide-react";

const AboutCTA = () => {
  return (
    <section className="py-20 bg-primary">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary-foreground mb-6">
            Ready to Learn More?
          </h2>
          <p className="text-xl text-primary-foreground/80 mb-8">
            Discover how our team's experience and our unique approach to investing 
            can generate superior returns while making a positive impact.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="gold" className="text-lg">
              <Link to="/team">
                <Users className="mr-2 w-5 h-5" />
                Meet Our Team
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-lg border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
              <Link to="/approach">
                <Briefcase className="mr-2 w-5 h-5" />
                Our Approach
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutCTA;
