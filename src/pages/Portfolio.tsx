import { Layout } from "@/components/layout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  MapPin, 
  CheckCircle2, 
  Factory, 
  Mountain, 
  Cpu, 
  Building,
  ArrowRight
} from "lucide-react";

const portfolioStats = [
  { label: "Year 2 Revenue", value: "~$36M" },
  { label: "Year 2 Net Profit", value: "~$17M" },
  { label: "Active Projects", value: "4+" },
  { label: "First Permitted Mill", value: "20+ Years" },
];

const portfolioCompanies = [
  {
    name: "Gladstone Toll Mill",
    icon: Factory,
    location: "Colorado",
    focus: "Precious Metals Processing",
    status: "Fully Permitted",
    description: "The Gladstone Toll Mill is fully permitted (the first of its kind in Colorado in 20 years) and partially equipped, with a projected path to $18M annual revenue upon commissioning later this year.",
    highlights: [
      "First permitted toll mill in Colorado in 20+ years",
      "Projected $18M annual revenue",
      "Partially equipped and ready for commissioning",
      "Master Purchase Agreement with Ocean Partners",
    ],
    capitalRequired: "Commissioning Capital",
  },
  {
    name: "Reclamation Projects",
    icon: Mountain,
    location: "Colorado",
    focus: "Tailings & Surface Recovery",
    status: "Fully Permitted",
    description: "Large quantity of above-ground material reserves for feedstock from historical tailings and dump piles. Fully permitted reclamation project – first of its kind.",
    highlights: [
      "Fully permitted reclamation project",
      "Above-ground material reserves",
      "Historical tailings ready for processing",
      "Reduced exploration risk",
    ],
    capitalRequired: "Processing Capital",
  },
  {
    name: "Mobile Research Unit (MRU)",
    icon: Cpu,
    location: "USA",
    focus: "Zero-Waste Technology",
    status: "Deployed",
    description: "Proprietary mobile, zero-liquid-discharge (ZLD) technology that eliminates tailings ponds and recovers gold often lost by conventional milling with environmentally safe methodology.",
    highlights: [
      "Zero liquid discharge technology",
      "Gravity-based separation",
      "Chemical-free processing",
      "Fast-tracks permitting in sensitive areas",
    ],
    capitalRequired: "Expansion Capital",
  },
  {
    name: "Real Estate Holdings",
    icon: Building,
    location: "Colorado",
    focus: "Strategic Land Assets",
    status: "Owned",
    description: "Significant real estate holdings providing additional value on top of precious metals operations. Underground assets available for future development.",
    highlights: [
      "Strategic land positions",
      "Value beyond precious metals",
      "Underground assets for future",
      "Long-term appreciation potential",
    ],
    capitalRequired: "Development Ready",
  },
];

const Portfolio = () => {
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
              MineTeck Portfolio
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
              Portfolio Companies
            </h1>
            <p className="text-xl text-primary-foreground/80">
              Near-production mining assets with proprietary clean mining technologies.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Overview */}
      <section className="py-12 bg-secondary/30">
        <div className="section-container">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {portfolioStats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-foreground">{stat.value}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Companies */}
      <section className="py-20 bg-background">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Integrated Mining Assets
            </h2>
            <p className="text-lg text-muted-foreground">
              The Fund aggregates a portfolio of near-production mining assets – assuring short time to revenue – 
              along with proprietary "clean mining" technologies.
            </p>
          </motion.div>

          <div className="space-y-8">
            {portfolioCompanies.map((company, index) => (
              <motion.div
                key={company.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card rounded-2xl border border-border overflow-hidden"
              >
                <div className="grid lg:grid-cols-3 gap-0">
                  {/* Left Panel - Header */}
                  <div className="bg-gradient-to-br from-primary to-navy-light p-8 text-primary-foreground">
                    <div className="flex items-start justify-between mb-6">
                      <div className="w-14 h-14 rounded-xl bg-white/10 flex items-center justify-center">
                        <company.icon className="w-7 h-7 text-accent" />
                      </div>
                      <span className="inline-block px-3 py-1 text-xs font-semibold bg-accent text-accent-foreground rounded-full">
                        {company.status}
                      </span>
                    </div>
                    
                    <h3 className="font-serif text-2xl font-bold mb-2">
                      {company.name}
                    </h3>
                    <p className="text-accent font-medium mb-3">{company.focus}</p>
                    <div className="flex items-center gap-2 text-sm text-primary-foreground/70">
                      <MapPin className="w-4 h-4" />
                      <span>{company.location}</span>
                    </div>
                  </div>

                  {/* Right Panel - Details */}
                  <div className="lg:col-span-2 p-8">
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {company.description}
                    </p>

                    <div className="grid sm:grid-cols-2 gap-3">
                      {company.highlights.map((highlight, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-forest mt-0.5 shrink-0" />
                          <span className="text-sm text-foreground">{highlight}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 pt-6 border-t border-border flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        Capital Stage: <strong className="text-foreground">{company.capitalRequired}</strong>
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Investment CTA */}
      <section className="py-20 bg-secondary/30">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto"
          >
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-6">
              Interested in Our Portfolio?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Contact us to learn more about investment opportunities in Gold Fund I 
              and our diversified portfolio of clean mining assets.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild variant="gold" size="lg">
                <Link to="/gold-fund-i" className="flex items-center gap-2">
                  Learn About Gold Fund I
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Portfolio;
