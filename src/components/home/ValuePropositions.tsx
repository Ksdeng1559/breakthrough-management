import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { TrendingUp, Beaker, DollarSign } from "lucide-react";

const propositions = [
  {
    icon: TrendingUp,
    title: "Gold Prices + Regulatory Shift",
    description: "Gold trading at historic highs combined with favorable regulatory environment creates unprecedented opportunity for clean mining investments.",
    accentColor: "text-accent",
  },
  {
    icon: Beaker,
    title: "20 Years R&D",
    description: "EPA validated, zero-toxicity technology developed over two decades. Proprietary gravity-based separation that eliminates tailings ponds.",
    accentColor: "text-forest",
  },
  {
    icon: DollarSign,
    title: "Proven Revenue",
    description: "$200M under contract with secured offtake agreements. Master Purchase Agreement with Ocean Partners ensures 100% of production is sold.",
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
            Investment Highlights
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Why Gold Fund I?
          </h2>
          <p className="text-lg text-muted-foreground">
            A de-risked entry into precious metals focused on recovery rather than discovery.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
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
