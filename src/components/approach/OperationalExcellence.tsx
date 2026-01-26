import { motion } from "framer-motion";

const planningHorizons = [
  {
    term: "Short-Term",
    period: "Rolling 30-60-90 Day Plans",
    purpose: "Immediate execution and momentum",
    focus: "Tactical objectives, resource allocation, problem-solving",
    cadence: "Weekly reviews and adjustments",
    color: "bg-accent",
  },
  {
    term: "Mid-Term",
    period: "1-Year Strategic Planning",
    purpose: "Annual goals and quarterly milestones",
    focus: "Revenue targets, market expansion, team development",
    cadence: "Quarterly reviews and refinements",
    color: "bg-forest",
  },
  {
    term: "Long-Term",
    period: "3-Year Strategic Planning",
    purpose: "Market position and competitive advantage",
    focus: "Product roadmaps, geographic expansion, strategic partnerships",
    cadence: "Semi-annual reviews",
    color: "bg-primary",
  },
  {
    term: "Vision",
    period: "5-Year Strategic Planning",
    purpose: "Industry transformation and exit positioning",
    focus: "Exit strategy, acquisition positioning, market leadership",
    cadence: "Annual reviews",
    color: "bg-primary",
  },
  {
    term: "Legacy",
    period: "10-Year Strategic Planning",
    purpose: "Lasting impact and transformational change",
    focus: "Industry evolution, social impact, environmental restoration",
    cadence: "Bi-annual visioning",
    color: "bg-primary",
  },
];

const OperationalExcellence = () => {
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
            Operational Excellence
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Strategic Planning at Every Horizon
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            The Fund is managed by Breakthrough Management LLC. Our management team consistently 
            works with individual company owners and managers to create comprehensive strategic 
            plans at multiple time horizons.
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:-translate-x-0.5" />

            <div className="space-y-8">
              {planningHorizons.map((horizon, index) => (
                <motion.div
                  key={horizon.term}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`relative flex flex-col md:flex-row gap-8 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-accent border-4 border-background -translate-x-1/2 mt-6 md:mt-0 md:top-1/2 md:-translate-y-1/2 z-10" />

                  {/* Content */}
                  <div className={`flex-1 pl-12 md:pl-0 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                    <div className={`bg-card rounded-2xl border border-border p-6 ${index % 2 === 0 ? 'md:text-right' : ''}`}>
                      <div className={`inline-block px-3 py-1 rounded-full text-xs font-semibold text-white mb-3 ${horizon.color}`}>
                        {horizon.term}
                      </div>
                      <h3 className="font-serif text-xl font-bold text-foreground mb-2">
                        {horizon.period}
                      </h3>
                      <div className="space-y-2 text-sm">
                        <p className="text-muted-foreground">
                          <span className="font-medium text-foreground">Purpose:</span> {horizon.purpose}
                        </p>
                        <p className="text-muted-foreground">
                          <span className="font-medium text-foreground">Focus:</span> {horizon.focus}
                        </p>
                        <p className="text-muted-foreground">
                          <span className="font-medium text-foreground">Cadence:</span> {horizon.cadence}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="hidden md:block flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OperationalExcellence;
