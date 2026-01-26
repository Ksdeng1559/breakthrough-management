import { Layout } from "@/components/layout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  MapPin, 
  CheckCircle2, 
  Factory, 
  Recycle, 
  Cpu, 
  Building,
  ArrowRight,
  DollarSign
} from "lucide-react";

const portfolioStats = [
  { label: "Total Capital", value: "$14–16M" },
  { label: "Active Projects", value: "4" },
  { label: "Staged Deployment", value: "Yes" },
  { label: "First Mill in 20+ Years", value: "Permitted" },
];

const portfolioCompanies = [
  {
    name: "MineTeck LLC",
    icon: Factory,
    location: "Colorado",
    focus: "Toll Mill Operations",
    status: "Fully Permitted",
    description: "The Gladstone Toll Mill is fully permitted (the first of its kind in Colorado in 20 years) and partially equipped, with a projected path to $18M annual revenue upon commissioning.",
    keyAssets: [
      "First permitted toll mill in Colorado in 20+ years",
      "Partially equipped and ready for commissioning",
      "Master Purchase Agreement with Ocean Partners",
      "Large underground assets for future development",
    ],
    capitalNeeded: "$8-10M",
    capitalUse: "Commissioning & Equipment",
  },
  {
    name: "Urban Mining LLC",
    icon: Recycle,
    location: "USA",
    focus: "E-Waste Recovery",
    status: "Active",
    description: "Proprietary e-waste processing technology extracting precious metals from electronic waste streams. Urban sourcing model reduces feedstock costs and environmental impact.",
    keyAssets: [
      "Proprietary e-waste processing technology",
      "Urban sourcing partnerships established",
      "Precious metals recovery from electronics",
      "Hedging against geological risk",
    ],
    capitalNeeded: "$2-3M",
    capitalUse: "Scaling Operations",
  },
  {
    name: "RAD™ Systems",
    icon: Cpu,
    location: "USA",
    focus: "Zero-Waste Technology",
    status: "Deployed",
    description: "Mobile Research Unit with zero-liquid-discharge (ZLD) technology that eliminates tailings ponds and recovers gold often lost by conventional milling with environmentally safe methodology.",
    keyAssets: [
      "Zero liquid discharge technology",
      "Gravity-based separation systems",
      "Chemical-free processing",
      "Fast-tracks permitting in sensitive areas",
    ],
    capitalNeeded: "$2-3M",
    capitalUse: "Expansion & Deployment",
  },
  {
    name: "1027 Toll Plant",
    icon: Building,
    location: "Colorado",
    focus: "Processing Facility",
    status: "Development",
    description: "Strategic processing facility for regional feedstock from historical tailings and dump piles. Significant real estate holdings providing additional value on top of precious metals.",
    keyAssets: [
      "Strategic regional location",
      "Access to historical tailings",
      "Real estate value appreciation",
      "Infrastructure ready for development",
    ],
    capitalNeeded: "$2M",
    capitalUse: "Development & Permitting",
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
              Our Investments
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
              The Fund aggregates a portfolio of near-production mining assets with 
              staged capital deployment for maximum efficiency.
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

                    <h4 className="font-semibold text-foreground mb-4">Key Assets</h4>
                    <div className="grid sm:grid-cols-2 gap-3 mb-6">
                      {company.keyAssets.map((asset, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-forest mt-0.5 shrink-0" />
                          <span className="text-sm text-foreground">{asset}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-6 border-t border-border flex flex-wrap items-center gap-6">
                      <div className="flex items-center gap-2">
                        <DollarSign className="w-4 h-4 text-accent" />
                        <span className="text-sm text-muted-foreground">
                          Capital Needed: <strong className="text-foreground">{company.capitalNeeded}</strong>
                        </span>
                      </div>
                      <span className="text-sm text-muted-foreground">
                        Use: <strong className="text-foreground">{company.capitalUse}</strong>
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
