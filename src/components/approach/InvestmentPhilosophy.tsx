import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const principles = [
  {
    title: "Managed Funds AND Managed Companies",
    description: "We believe both the fund and every portfolio company deserve professional management.",
  },
  {
    title: "Values Create Value",
    description: "Companies built on strong values and ethical practices outperform over the long term.",
  },
  {
    title: "Leverage Multiplies Impact",
    description: "Shared expertise and resources accelerate success for all portfolio companies.",
  },
  {
    title: "Impact Drives Returns",
    description: "Meaningful positive change creates competitive advantages and superior financial performance.",
  },
  {
    title: "Active Beats Passive",
    description: "Hands-on operational support delivers better outcomes than hands-off oversight.",
  },
];

const InvestmentPhilosophy = () => {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">
            The Breakthrough Difference
          </h2>
        </motion.div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-4xl mx-auto mb-16"
        >
          <div className="bg-primary rounded-2xl p-8 md:p-12 text-primary-foreground relative">
            <Quote className="w-12 h-12 text-accent/30 absolute top-6 left-6" />
            <blockquote className="text-xl md:text-2xl font-serif leading-relaxed text-center relative z-10 pt-8">
              "We don't just invest in companies. We invest in transformation — of industries, 
              communities, environments, and lives. Our active management model ensures that 
              every dollar deployed creates maximum impact, both financially and socially."
            </blockquote>
            <footer className="mt-6 text-center">
              <cite className="not-italic">
                <span className="font-semibold text-accent">Andrew Ferguson</span>
                <span className="text-primary-foreground/70 block">Founder & CEO</span>
              </cite>
            </footer>
          </div>
        </motion.div>

        {/* Core Principles */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3 className="font-serif text-2xl font-bold text-foreground text-center mb-8">
            Core Principles
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {principles.map((principle, index) => (
              <motion.div
                key={principle.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card rounded-xl border border-border p-6"
              >
                <div className="w-8 h-8 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold text-sm mb-4">
                  {index + 1}
                </div>
                <h4 className="font-serif text-lg font-bold text-foreground mb-2">
                  {principle.title}
                </h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {principle.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default InvestmentPhilosophy;
