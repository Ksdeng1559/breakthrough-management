import { motion } from "framer-motion";
import { Eye, Settings, Rocket, Users } from "lucide-react";

const pillars = [
  {
    icon: Eye,
    number: "01",
    title: "Fund Oversight",
    description: "Professional management of capital allocation, ensuring resources are deployed strategically and efficiently across the portfolio.",
  },
  {
    icon: Settings,
    number: "02",
    title: "Operational Management",
    description: "Day-to-day operations oversight within each company, providing experienced guidance on critical business decisions.",
  },
  {
    icon: Rocket,
    number: "03",
    title: "Strategic Enhancement",
    description: "Providing exactly what's necessary to help businesses become successful and profitable faster - from systems to expertise to strategic direction.",
  },
  {
    icon: Users,
    number: "04",
    title: "People Development",
    description: "Building up owners and founders to reach their maximum potential through mentorship, knowledge transfer, and skill development.",
  },
];

const BreakthroughModel = () => {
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
          <span className="text-sm font-semibold tracking-wider uppercase text-accent mb-4 block">
            Our Solution
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Active Management Creates Superior Outcomes
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            We Provide What Traditional VC Funds Don't: Hands-On Operational Excellence
          </p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-lg text-muted-foreground text-center max-w-4xl mx-auto mb-12"
        >
          Breakthrough Management operates fundamentally differently. We don't just invest 
          capital and hope for success. We actively manage, support, and accelerate every 
          portfolio company toward profitability and growth.
        </motion.p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card rounded-xl p-6 border border-border hover:border-accent/50 transition-colors"
            >
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                <pillar.icon className="w-6 h-6 text-accent" />
              </div>
              <span className="font-serif text-3xl font-bold text-accent/30 block mb-2">
                {pillar.number}
              </span>
              <h3 className="font-serif text-xl font-bold text-foreground mb-3">
                {pillar.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed text-sm">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BreakthroughModel;
