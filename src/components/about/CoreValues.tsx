import { motion } from "framer-motion";
import { RefreshCw, Leaf, Target, Heart } from "lucide-react";

const coreValues = [
  {
    icon: RefreshCw,
    title: "Transformation",
    tagline: "Liability to Asset",
    description: "We see opportunity where others see problems. Environmental liabilities become valuable assets through innovative technology and responsible practices.",
    examples: [
      "Toxic tailings → Precious metals",
      "Abandoned mines → Revenue-generating operations",
      "Environmental damage → Restored ecosystems",
    ],
  },
  {
    icon: Leaf,
    title: "Environment",
    tagline: "Zero Waste Technology",
    description: "Our proprietary technology enables zero waste, zero toxicity, and zero liquid discharge. We restore the environment while generating returns.",
    examples: [
      "EPA-certified clean processing",
      "Permanent remediation of contamination",
      "No new environmental liabilities",
    ],
  },
  {
    icon: Target,
    title: "Mission-Driven",
    tagline: "Purpose Over Profit",
    description: "Every investment decision aligns with our core mission of creating genuine worth through honest practices. We measure success beyond just returns.",
    examples: [
      "Values-aligned founder partnerships",
      "Long-term sustainable growth focus",
      "Community benefit requirements",
    ],
  },
  {
    icon: Heart,
    title: "Contribution",
    tagline: "Giving Back",
    description: "10% of profits directed to charitable causes. Our team members contribute their time and resources to organizations making a difference.",
    examples: [
      "10% profit commitment to charity",
      "Team volunteer programs",
      "Community investment initiatives",
    ],
  },
];

const CoreValues = () => {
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
            What We Stand For
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Core Values
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            The principles that guide every investment decision, every operation, 
            and every relationship we build.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {coreValues.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card rounded-2xl p-8 border border-border hover:border-accent/50 transition-colors"
            >
              <div className="flex items-start gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                  <value.icon className="w-7 h-7 text-accent" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-bold text-foreground">
                    {value.title}
                  </h3>
                  <p className="text-accent font-medium">{value.tagline}</p>
                </div>
              </div>
              
              <p className="text-muted-foreground leading-relaxed mb-6">
                {value.description}
              </p>

              <div className="bg-secondary/30 rounded-lg p-4">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                  In Practice
                </p>
                <ul className="space-y-2">
                  {value.examples.map((example, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                      {example}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoreValues;
