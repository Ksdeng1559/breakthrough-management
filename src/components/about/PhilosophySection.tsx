import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const philosophyPoints = [
  "Values-based investing that creates genuine, lasting worth",
  "Active management that transforms portfolio companies, not just funds them",
  "Environmental stewardship as a competitive advantage, not a cost",
  "Transparency and integrity in every transaction and relationship",
  "Long-term perspective that builds sustainable, impactful businesses",
];

const PhilosophySection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm font-semibold tracking-wider uppercase text-accent mb-4 block">
              Our Philosophy
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-6">
              Honest Practices That Produce Genuine Worth
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              At Breakthrough Management, we believe that true wealth is created through values 
              that produce genuine worth. Our approach combines financial discipline with 
              environmental stewardship, proving that profitable investments can also heal the planet.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              We don't just invest in mining operations—we transform environmental liabilities 
              into valuable assets. Our proprietary zero-waste technology enables us to extract 
              precious metals while permanently remediating toxic sites, creating value for 
              investors and communities alike.
            </p>

            <div className="space-y-3">
              {philosophyPoints.map((point, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-forest shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">{point}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Company Info Card */}
            <div className="bg-gradient-to-br from-primary to-primary/80 rounded-2xl p-8 text-primary-foreground">
              <h3 className="font-serif text-xl font-bold mb-6 text-accent">Company Overview</h3>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-primary-foreground/60 text-sm mb-1">Founded</p>
                  <p className="font-serif text-2xl font-bold">2012</p>
                </div>
                <div>
                  <p className="text-primary-foreground/60 text-sm mb-1">Headquarters</p>
                  <p className="text-lg">Yakima, WA</p>
                </div>
                <div className="col-span-2">
                  <p className="text-primary-foreground/60 text-sm mb-1">Focus</p>
                  <p className="text-lg">Clean Mining Technology & Environmental Remediation</p>
                </div>
              </div>
            </div>

            {/* Quote Card */}
            <div className="bg-card rounded-2xl p-8 border border-border">
              <blockquote className="font-serif text-xl text-foreground italic leading-relaxed mb-4">
                "We don't just invest capital. We invest our values, our expertise, 
                and our commitment to building something that lasts."
              </blockquote>
              <footer className="text-muted-foreground">
                <span className="font-semibold text-foreground">Andrew Ferguson</span>
                <span className="text-muted-foreground"> — Founder & CEO</span>
              </footer>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PhilosophySection;
