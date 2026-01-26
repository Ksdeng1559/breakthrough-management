import { motion } from "framer-motion";
import { Zap, Target, ShieldCheck, TrendingUp, Heart } from "lucide-react";

const criteria = [
  {
    icon: Zap,
    number: "01",
    title: "Disruptive Innovation",
    whatWeLookFor: "The technology, product, or business process represents a disruptive, game-changing solution to a market or industry need.",
    whyItMatters: "Incremental improvements don't create exceptional returns. We seek companies that fundamentally transform how industries operate, creating new markets and rendering old approaches obsolete.",
    example: "Zero-waste mining technology that eliminates toxic tailings while recovering 200-1,000% more value than conventional methods - transforming an entire industry's environmental and economic model.",
  },
  {
    icon: Target,
    number: "02",
    title: "Significant Impact Potential",
    whatWeLookFor: "The technology, product, or business process has the ability to make significant impact in its market or industry AND create transformation in society or the environment.",
    whyItMatters: "We seek companies that deliver both financial returns and meaningful positive change. Impact isn't just a nice-to-have - it's a competitive advantage and market differentiator.",
    example: "Mining technology that remediates environmental contamination while generating revenue - turning environmental liabilities into profitable assets while creating jobs and restoring ecosystems.",
  },
  {
    icon: ShieldCheck,
    number: "03",
    title: "Verified Viability",
    whatWeLookFor: "The technology, product, or business process has been vetted as being real - scientifically and commercially viable.",
    whyItMatters: "We don't invest in concepts or ideas. We invest in proven technologies with validated science, demonstrated performance, and clear paths to commercialization.",
    example: "EPA-certified technology with third-party assays confirming performance, existing offtake agreements with major buyers, and operational systems already generating revenue.",
  },
  {
    icon: TrendingUp,
    number: "04",
    title: "Strong ROI Potential",
    whatWeLookFor: "The technology, product, or business process represents significant return on investment both monetarily and socially.",
    whyItMatters: "Our investors deserve superior financial returns. Period. But we also measure ROI in terms of lives improved, environments restored, and industries transformed.",
    example: "10% guaranteed annual returns with asset-backed security PLUS long-term equity upside in companies positioned for acquisition by major industry players - delivering both predictable income and exponential growth potential.",
  },
  {
    icon: Heart,
    number: "05",
    title: "Values Alignment",
    whatWeLookFor: "The owners and founders are in alignment with our values and committed to personally living them out.",
    whyItMatters: "Skills can be taught. Systems can be implemented. But values and integrity cannot be retrofitted. We partner only with founders who share our commitment to virtuous capital and positive transformation.",
    example: "Founders committed to environmental restoration, community benefit, transparency, ethical business practices, and contributing a portion of profits to charitable causes.",
  },
];

const SelectionCriteria = () => {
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
            Selection Criteria
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Five Non-Negotiable Criteria for Portfolio Selection
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Every company in our portfolio meets all five of these strict criteria. We don't compromise.
          </p>
        </motion.div>

        <div className="space-y-6 max-w-5xl mx-auto">
          {criteria.map((item, index) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card rounded-2xl border border-border overflow-hidden"
            >
              <div className="p-6 md:p-8">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                    <item.icon className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <span className="text-sm font-semibold text-accent">Criterion {item.number}</span>
                    <h3 className="font-serif text-2xl font-bold text-foreground">
                      {item.title}
                    </h3>
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-secondary/30 rounded-lg p-4">
                    <h4 className="font-semibold text-foreground text-sm mb-2">What We Look For</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {item.whatWeLookFor}
                    </p>
                  </div>
                  <div className="bg-secondary/30 rounded-lg p-4">
                    <h4 className="font-semibold text-foreground text-sm mb-2">Why It Matters</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {item.whyItMatters}
                    </p>
                  </div>
                  <div className="bg-accent/10 rounded-lg p-4">
                    <h4 className="font-semibold text-accent text-sm mb-2">Example</h4>
                    <p className="text-foreground/80 text-sm leading-relaxed">
                      {item.example}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SelectionCriteria;
