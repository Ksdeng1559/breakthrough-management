import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone, Mail } from "lucide-react";

const ApproachCTA = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-accent to-accent/80">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-accent-foreground mb-4">
            Ready to Invest in Active Management?
          </h2>
          <p className="text-lg text-accent-foreground/90 mb-8">
            Join investors who value both financial returns and meaningful transformation.
            Breakthrough Management Gold Fund I represents a unique opportunity to participate 
            in the transformation of the mining industry while generating superior returns 
            through proven active management.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button asChild size="lg" variant="secondary" className="text-lg">
              <Link to="/gold-fund-i">
                Request Investment Information
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-lg border-accent-foreground/30 text-accent-foreground hover:bg-accent-foreground/10">
              <Link to="/contact">
                Schedule a Conversation
              </Link>
            </Button>
          </div>

          <div className="border-t border-accent-foreground/20 pt-8">
            <p className="font-semibold text-accent-foreground mb-4">Andrew Ferguson, CEO</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a 
                href="tel:509-902-4623" 
                className="flex items-center gap-2 text-accent-foreground/90 hover:text-accent-foreground transition-colors"
              >
                <Phone className="w-4 h-4" />
                509-902-4623
              </a>
              <a 
                href="mailto:Andrew@breakthroughmanagementllc.com" 
                className="flex items-center gap-2 text-accent-foreground/90 hover:text-accent-foreground transition-colors"
              >
                <Mail className="w-4 h-4" />
                Andrew@breakthroughmanagementllc.com
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ApproachCTA;
