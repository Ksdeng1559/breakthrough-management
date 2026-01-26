import { Layout } from "@/components/layout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Phone, Mail, FileText } from "lucide-react";

const GoldFundI = () => {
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
              Investment Opportunity
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
              Breakthrough Management Gold Fund I
            </h1>
            <p className="text-xl text-primary-foreground/80 mb-8">
              A New Era of Mining Investment – Proven, Clean, and Profitable.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild variant="gold" size="lg">
                <Link to="/contact" className="flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  Request Investment Documents
                </Link>
              </Button>
              <Button asChild variant="outline-light" size="lg">
                <a href="tel:509-902-4623" className="flex items-center gap-2">
                  <Phone className="w-5 h-5" />
                  Schedule a Call
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
      
      <section className="py-20 bg-background">
        <div className="section-container">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-lg text-muted-foreground mb-8">
              Full investment details coming soon. Contact us directly for investment materials.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild variant="gold">
                <a href="tel:509-902-4623" className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  509-902-4623
                </a>
              </Button>
              <Button asChild variant="outline">
                <a href="mailto:andrew@breakthroughmanagementllc.com" className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  Email Andrew
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default GoldFundI;
