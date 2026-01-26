import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { TrendingUp, FlaskConical, BarChart3 } from "lucide-react";

const propositions = [
  {
    icon: TrendingUp,
    title: "Record Gold Prices + Regulatory Shift",
    description: "Unprecedented opportunity as U.S. fast-tracks mining permits for first time in decades.",
    accentColor: "text-accent",
  },
  {
    icon: FlaskConical,
    title: "20 Years of R&D",
    description: "Zero-waste, zero-toxicity technology with EPA approval and 1,000-year non-toxic certification.",
    accentColor: "text-forest",
  },
  {
    icon: BarChart3,
    title: "Proven Revenue Generation",
    description: "Operating systems with $200M+ materials under contract. First permitted toll mill in 20+ years.",
    accentColor: "text-accent",
  },
];

export function ValuePropositions() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 lg:py-28 bg-background">
      <div ref={ref} className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-sm font-semibold tracking-wider uppercase text-accent mb-4 block">
            Why Now
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            A Perfect Storm of Opportunity
          </h2>
          <p className="text-lg text-muted-foreground">
            Three converging forces create an unparalleled investment window in clean mining technology.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {propositions.map((prop, index) => (
            <motion.div
              key={prop.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="card-hover group bg-card rounded-xl p-8 border border-border"
            >
              <div className={`w-14 h-14 rounded-xl bg-primary/5 flex items-center justify-center mb-6 group-hover:bg-primary/10 transition-colors`}>
                <prop.icon className={`w-7 h-7 ${prop.accentColor}`} />
              </div>
              
              <h3 className="font-serif text-xl font-bold text-foreground mb-4">
                {prop.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed">
                {prop.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
