import { Layout } from "@/components/layout";
import { motion } from "framer-motion";
import { CheckCircle2, X } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const comparisonData = [
  {
    category: "Risk Profile",
    traditional: "High-risk exploration focus",
    breakthrough: "De-risked recovery focus",
  },
  {
    category: "Asset Type",
    traditional: "Unproven greenfield sites",
    breakthrough: "Proven brownfield sites",
  },
  {
    category: "Cash Flow",
    traditional: "Years to production",
    breakthrough: "Near-term revenue path",
  },
  {
    category: "Permitting",
    traditional: "Lengthy regulatory battles",
    breakthrough: "Fast-tracked via 'Zero Waste'",
  },
  {
    category: "Environmental",
    traditional: "Creates liabilities",
    breakthrough: "Remediates liabilities",
  },
  {
    category: "Management",
    traditional: "Passive capital",
    breakthrough: "Hands-on operational support",
  },
];

const selectionCriteria = [
  {
    number: "01",
    title: "Near-Production Assets",
    description: "Focus on assets with short time to revenue, reducing exploration risk.",
  },
  {
    number: "02",
    title: "Proven Resource Base",
    description: "Historical tailings and dump piles with known mineral content.",
  },
  {
    number: "03",
    title: "Regulatory Pathway",
    description: "Sites where our zero-waste technology provides permitting advantages.",
  },
  {
    number: "04",
    title: "Strategic Location",
    description: "Access to infrastructure, feedstock, and processing facilities.",
  },
  {
    number: "05",
    title: "Management Alignment",
    description: "Operators committed to our values and operational standards.",
  },
];

const servicesProvided = [
  {
    id: "capital",
    title: "Capital Deployment",
    content: "Strategic capital allocation for equipment, permitting, and operations. Staged investment approach aligned with milestones and performance.",
  },
  {
    id: "operations",
    title: "Operational Support",
    content: "Hands-on management support including construction oversight, supply chain optimization, and production scaling. Our team works directly with portfolio companies.",
  },
  {
    id: "technology",
    title: "Technology Integration",
    content: "Access to proprietary zero-waste processing technology, Mobile Research Units (MRU), and gravity-based separation systems.",
  },
  {
    id: "compliance",
    title: "Regulatory & Compliance",
    content: "Navigating EPA requirements, permitting processes, and environmental compliance. Our zero-waste designation accelerates approvals.",
  },
  {
    id: "offtake",
    title: "Offtake & Distribution",
    content: "Leveraging our Master Purchase Agreement with Ocean Partners to ensure 100% of production is sold at market rates.",
  },
];

const timeline = [
  { period: "30-60-90 Days", milestone: "Due diligence, permitting confirmation, capital deployment" },
  { period: "Year 1", milestone: "Commissioning, initial production, revenue generation" },
  { period: "Year 3", milestone: "Full capacity operations, expansion planning" },
  { period: "Year 10", milestone: "Portfolio optimization, exit strategies, reinvestment" },
];

const Approach = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-primary">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <span className="text-sm font-semibold tracking-wider uppercase text-accent mb-4 block">
              How We Invest
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
              Active Management Creates Superior Outcomes
            </h1>
            <p className="text-xl text-primary-foreground/80">
              Unlike passive VC funds, we provide hands-on operational support.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-20 bg-background">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Traditional VC vs. Breakthrough Model
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A side-by-side comparison of our differentiated approach.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-card rounded-2xl border border-border overflow-hidden">
              <div className="grid grid-cols-3 bg-primary text-primary-foreground p-4 font-semibold">
                <div>Category</div>
                <div className="text-center">Traditional VC</div>
                <div className="text-center">Breakthrough</div>
              </div>
              {comparisonData.map((row, index) => (
                <div 
                  key={row.category}
                  className={`grid grid-cols-3 p-4 ${index % 2 === 0 ? 'bg-secondary/20' : ''}`}
                >
                  <div className="font-medium text-foreground">{row.category}</div>
                  <div className="text-center text-muted-foreground flex items-center justify-center gap-2">
                    <X className="w-4 h-4 text-destructive" />
                    <span className="text-sm">{row.traditional}</span>
                  </div>
                  <div className="text-center text-foreground flex items-center justify-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-forest" />
                    <span className="text-sm">{row.breakthrough}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Selection Criteria */}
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
              Selection Criteria
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Five key factors we evaluate for every investment opportunity.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {selectionCriteria.map((criteria, index) => (
              <motion.div
                key={criteria.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card rounded-xl p-6 border border-border"
              >
                <span className="font-serif text-4xl font-bold text-accent/30 mb-4 block">
                  {criteria.number}
                </span>
                <h3 className="font-serif text-xl font-bold text-foreground mb-3">
                  {criteria.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {criteria.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Provided */}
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
                Value-Add
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-6">
                Services Provided
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                We don't just provide capital—we provide the operational expertise and 
                infrastructure to ensure portfolio company success. Our hands-on approach 
                differentiates us from passive investment funds.
              </p>

              <Accordion type="single" collapsible className="w-full">
                {servicesProvided.map((service) => (
                  <AccordionItem key={service.id} value={service.id}>
                    <AccordionTrigger className="text-left font-semibold text-foreground hover:text-accent">
                      {service.title}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed">
                      {service.content}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </motion.div>

            {/* Timeline */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-primary rounded-2xl p-8 text-primary-foreground"
            >
              <h3 className="font-serif text-2xl font-bold mb-8">
                Implementation Timeline
              </h3>
              <div className="space-y-8">
                {timeline.map((item, index) => (
                  <div key={item.period} className="relative pl-8">
                    {index < timeline.length - 1 && (
                      <div className="absolute left-[11px] top-8 w-0.5 h-full bg-accent/30" />
                    )}
                    <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-accent flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-accent-foreground" />
                    </div>
                    <h4 className="font-serif text-lg font-bold text-accent mb-2">
                      {item.period}
                    </h4>
                    <p className="text-primary-foreground/80">
                      {item.milestone}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Approach;
