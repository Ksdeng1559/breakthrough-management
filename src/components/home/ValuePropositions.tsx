import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { DollarSign, ShieldCheck, FileCheck, Layers } from "lucide-react";

const propositions = [
  {
    icon: DollarSign,
    title: "Near-Term Cash Flow",
    description: "The Gladstone Toll Mill is fully permitted (first of its kind in Colorado in 20 years) with a projected path to $18M annual revenue upon commissioning.",
    accentColor: "text-accent",
  },
  {
    icon: ShieldCheck,
    title: "Proprietary Clean Tech",
    description: "Zero-liquid-discharge (ZLD) technologies that eliminate tailings ponds and recover gold often lost by conventional milling with environmentally safe methodology.",
    accentColor: "text-forest",
  },
  {
    icon: FileCheck,
    title: "Secured Offtake Agreement",
    description: "Master Purchase Agreement in place with Ocean Partners, a global leader in metal trading, ensuring 100% of concentrate production is sold at market rates.",
    accentColor: "text-accent",
  },
  {
    icon: Layers,
    title: "Diversified Verticals",
    description: "Portfolio includes hard rock mining, surface tailings reclamation, and urban mining (e-waste) division, hedging against geological risk.",
    accentColor: "text-forest",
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
            Investment Highlights
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Why Gold Fund I?
          </h2>
          <p className="text-lg text-muted-foreground">
            A de-risked entry into precious metals focused on recovery rather than discovery.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {propositions.map((prop, index) => (
            <motion.div
              key={prop.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="card-hover group bg-card rounded-xl p-6 border border-border"
            >
              <div className={`w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center mb-5 group-hover:bg-primary/10 transition-colors`}>
                <prop.icon className={`w-6 h-6 ${prop.accentColor}`} />
              </div>
              
              <h3 className="font-serif text-lg font-bold text-foreground mb-3">
                {prop.title}
              </h3>
              
              <p className="text-sm text-muted-foreground leading-relaxed">
                {prop.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
