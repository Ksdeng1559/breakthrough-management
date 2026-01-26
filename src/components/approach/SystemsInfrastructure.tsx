import { motion } from "framer-motion";
import { 
  Calculator, 
  FolderKanban, 
  Package, 
  Headphones, 
  UserCog, 
  BarChart3,
  CheckCircle2
} from "lucide-react";

const systems = [
  {
    icon: Calculator,
    title: "Financial Systems",
    items: [
      "Chart of accounts and accounting structure",
      "Cash flow management and forecasting",
      "Budgeting and variance analysis",
      "Financial reporting and KPI dashboards",
      "Audit readiness and compliance",
    ],
  },
  {
    icon: FolderKanban,
    title: "Project Management Systems",
    items: [
      "Project initiation and scoping frameworks",
      "Resource allocation and timeline management",
      "Risk identification and mitigation",
      "Progress tracking and reporting",
      "Post-project analysis and learning",
    ],
  },
  {
    icon: Package,
    title: "Inventory Control Systems",
    items: [
      "Inventory tracking and valuation",
      "Reorder point optimization",
      "Just-in-time inventory management",
      "Supplier relationship management",
      "Cost control and waste reduction",
    ],
  },
  {
    icon: Headphones,
    title: "Customer Service Systems",
    items: [
      "Customer relationship management (CRM)",
      "Service level agreements and standards",
      "Complaint resolution protocols",
      "Customer satisfaction measurement",
      "Retention and loyalty programs",
    ],
  },
  {
    icon: UserCog,
    title: "Human Resources Systems",
    items: [
      "Recruitment and onboarding processes",
      "Performance management frameworks",
      "Compensation and benefits administration",
      "Training and development programs",
      "Employee handbook and policies",
    ],
  },
  {
    icon: BarChart3,
    title: "Marketing Systems",
    items: [
      "Brand development and positioning",
      "Marketing campaign planning and execution",
      "Lead generation and qualification",
      "Content creation and distribution",
      "Performance measurement and ROI analysis",
    ],
  },
];

const implementationSteps = [
  { step: "Assess", description: "current state and identify gaps" },
  { step: "Select", description: "appropriate systems for their specific needs" },
  { step: "Customize", description: "systems to fit their unique situation" },
  { step: "Implement", description: "with hands-on training and support" },
  { step: "Optimize", description: "continuously based on performance data" },
];

const SystemsInfrastructure = () => {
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
            Systems & Infrastructure
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Proven Systems. Accelerated Implementation.
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Management and production systems are critical to each company's success. 
            Portfolio companies benefit from systems created by the Fund management team 
            through decades of experience across multiple industries and business functions.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {systems.map((system, index) => (
            <motion.div
              key={system.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card rounded-xl border border-border p-6"
            >
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                <system.icon className="w-5 h-5 text-accent" />
              </div>
              <h3 className="font-serif text-lg font-bold text-foreground mb-4">
                {system.title}
              </h3>
              <ul className="space-y-2">
                {system.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="w-1 h-1 rounded-full bg-accent shrink-0 mt-2" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Implementation Approach */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-primary rounded-2xl p-8 md:p-12 text-primary-foreground max-w-4xl mx-auto"
        >
          <h3 className="font-serif text-2xl font-bold mb-6 text-center">
            Implementation Approach
          </h3>
          <p className="text-primary-foreground/80 text-center mb-8">
            We work with each company to:
          </p>
          <div className="grid sm:grid-cols-5 gap-4 mb-8">
            {implementationSteps.map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-10 h-10 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold mx-auto mb-3">
                  {index + 1}
                </div>
                <h4 className="font-semibold text-accent mb-1">{item.step}</h4>
                <p className="text-xs text-primary-foreground/70">{item.description}</p>
              </div>
            ))}
          </div>
          <div className="bg-white/10 rounded-xl p-6 text-center">
            <CheckCircle2 className="w-8 h-8 text-accent mx-auto mb-3" />
            <p className="font-semibold text-lg">The Result</p>
            <p className="text-primary-foreground/80">
              Portfolio companies get enterprise-grade systems without enterprise-level costs, 
              accelerating their path to operational excellence and profitability.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SystemsInfrastructure;
