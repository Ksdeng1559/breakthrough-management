import { motion } from "framer-motion";
import { X, CheckCircle2 } from "lucide-react";

const differentiators = [
  {
    title: "Active vs. Passive Management",
    traditional: "Write checks and hope for the best",
    breakthrough: "Roll up sleeves and build success together",
  },
  {
    title: "Shared Resources & Expertise",
    traditional: "Each company funds expensive expertise independently",
    breakthrough: "Leverage shared world-class resources across portfolio",
  },
  {
    title: "Values-Driven Selection",
    traditional: "Focus primarily on financial metrics",
    breakthrough: "Require both financial potential AND positive impact",
  },
  {
    title: "Operational Excellence",
    traditional: "Board meetings and quarterly reviews",
    breakthrough: "Daily engagement and hands-on implementation",
  },
  {
    title: "Long-Term Perspective",
    traditional: "Quick exits and fast returns",
    breakthrough: "Sustainable growth and lasting transformation",
  },
];

const CompetitiveAdvantages = () => {
  return (
    <section className="py-20 bg-background">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold tracking-wider uppercase text-accent mb-4 block">
            Competitive Advantages
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Why Breakthrough Management Delivers Superior Returns
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-5xl mx-auto"
        >
          <div className="bg-card rounded-2xl border border-border overflow-hidden">
            {/* Header */}
            <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr] bg-primary text-primary-foreground">
              <div className="p-4 font-semibold">Differentiator</div>
              <div className="p-4 font-semibold text-center hidden md:block">Traditional VC</div>
              <div className="p-4 font-semibold text-center hidden md:block">Breakthrough</div>
            </div>

            {/* Rows */}
            {differentiators.map((item, index) => (
              <div 
                key={item.title}
                className={`grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr] ${
                  index % 2 === 0 ? 'bg-secondary/20' : ''
                }`}
              >
                <div className="p-4 md:p-6">
                  <h3 className="font-semibold text-foreground">{item.title}</h3>
                </div>
                <div className="p-4 md:p-6">
                  <div className="md:hidden text-xs font-semibold text-muted-foreground mb-1">Traditional VC:</div>
                  <div className="flex items-start gap-2">
                    <X className="w-5 h-5 text-destructive shrink-0" />
                    <span className="text-sm text-muted-foreground">{item.traditional}</span>
                  </div>
                </div>
                <div className="p-4 md:p-6">
                  <div className="md:hidden text-xs font-semibold text-muted-foreground mb-1">Breakthrough:</div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-forest shrink-0" />
                    <span className="text-sm text-foreground">{item.breakthrough}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CompetitiveAdvantages;
