import { motion } from "framer-motion";
import { Search, DollarSign, Settings, Rocket, TrendingUp } from "lucide-react";

const steps = [
  {
    icon: Search,
    number: "01",
    title: "IDENTIFY",
    subtitle: "Rigorous Selection & Due Diligence",
    description: "We evaluate opportunities against our five strict criteria, conducting thorough technical, commercial, and financial due diligence. Only companies with genuine disruptive potential and values alignment make it through.",
    activities: [
      "Market analysis and competitive positioning",
      "Technology verification and patent review",
      "Financial modeling and ROI projections",
      "Founder/team assessment",
      "Values and mission alignment evaluation",
    ],
  },
  {
    icon: DollarSign,
    number: "02",
    title: "INVEST",
    subtitle: "Strategic Capital Deployment",
    description: "We invest strategically, providing not just capital but also clear roadmaps for deployment. Every dollar has a purpose, tied to specific milestones and growth objectives.",
    activities: [
      "Structured capital deployment schedules",
      "Milestone-based funding tranches",
      "Clear accountability and reporting frameworks",
      "Immediate operational planning",
    ],
  },
  {
    icon: Settings,
    number: "03",
    title: "MANAGE",
    subtitle: "Hands-On Operational Support",
    description: "This is where we differentiate from traditional VC. Our team works directly with portfolio companies, providing ongoing operational management, strategic guidance, and problem-solving support.",
    activities: [
      "Regular executive meetings and planning sessions",
      "Implementation of proven business systems",
      "Real-time troubleshooting and course correction",
      "Performance monitoring and optimization",
      "Resource allocation and prioritization",
    ],
  },
  {
    icon: Rocket,
    number: "04",
    title: "ACCELERATE",
    subtitle: "Systems & Expertise Leverage",
    description: "We accelerate growth by implementing proven systems, providing shared resources, and leveraging our extensive network of industry relationships and partnerships.",
    activities: [
      "Systems implementation (financial, operational, marketing)",
      "Shared infrastructure and services",
      "Strategic partnerships and introductions",
      "Market expansion strategies",
      "Product development optimization",
    ],
  },
  {
    icon: TrendingUp,
    number: "05",
    title: "HARVEST",
    subtitle: "Exit Events & Value Realization",
    description: "Our active management approach positions portfolio companies for successful exits through acquisition or public offering, maximizing returns for all stakeholders.",
    activities: [
      "Exit strategy development",
      "Positioning for acquisition or IPO",
      "Buyer/investor relationship cultivation",
      "Deal structuring and negotiation",
      "Distribution to fund members",
    ],
  },
];

const InvestmentProcess = () => {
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
            Our Process
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">
            From Discovery to Distribution: Our Proven Process
          </h2>
        </motion.div>

        <div className="space-y-8 max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card rounded-2xl border border-border overflow-hidden"
            >
              <div className="grid md:grid-cols-[auto_1fr] gap-6 p-6 md:p-8">
                <div className="flex md:flex-col items-center md:items-start gap-4">
                  <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center">
                    <step.icon className="w-7 h-7 text-accent" />
                  </div>
                  <span className="font-serif text-4xl font-bold text-accent/20">
                    {step.number}
                  </span>
                </div>
                <div>
                  <div className="mb-4">
                    <h3 className="font-serif text-2xl font-bold text-foreground mb-1">
                      {step.title}
                    </h3>
                    <p className="text-accent font-medium">{step.subtitle}</p>
                  </div>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {step.description}
                  </p>
                  <div className="bg-secondary/50 rounded-lg p-4">
                    <h4 className="font-semibold text-foreground text-sm mb-3">Key Activities:</h4>
                    <ul className="grid sm:grid-cols-2 gap-2">
                      {step.activities.map((activity, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 mt-1.5" />
                          {activity}
                        </li>
                      ))}
                    </ul>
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

export default InvestmentProcess;
