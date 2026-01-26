import { Layout } from "@/components/layout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  Phone, 
  Mail, 
  FileText, 
  CheckCircle2, 
  TrendingUp, 
  ShieldCheck, 
  Factory, 
  Leaf,
  ArrowRight
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const investmentHighlights = [
  {
    icon: TrendingUp,
    title: "Near-Term Cash Flow",
    description: "The Gladstone Toll Mill is fully permitted (the first of its kind in Colorado in 20 years) and partially equipped, with a projected path to $18M annual revenue upon commissioning.",
  },
  {
    icon: ShieldCheck,
    title: "Proprietary Clean Tech",
    description: "Through MineTeck the Fund controls mobile, zero-liquid-discharge (ZLD) technologies that eliminate tailings ponds and recover gold often lost by conventional milling.",
  },
  {
    icon: Factory,
    title: "Secured Offtake",
    description: "A Master Purchase Agreement is in place with Ocean Partners, a global leader in metal trading, ensuring 100% of concentrate production is sold at market rates.",
  },
  {
    icon: Leaf,
    title: "Diversified Verticals",
    description: "The portfolio includes hard rock mining, surface tailings reclamation, and an urban mining (e-waste) division, hedging against geological risk.",
  },
];

const portfolioHighlights = [
  "A Fully Permitted Toll Mill – First of Its Kind",
  "A Fully Permitted Reclamation Project – First of Its Kind",
  "Large Quantity of Above-Ground Material Reserves for Feedstock",
  "Large Number of Underground Assets for Future Development",
  "Significant Real Estate Holdings – Value on top of Precious Metals",
];

const technologyAdvantages = [
  {
    id: "methodology",
    title: "Methodology",
    content: "Gravity-based separation and proprietary technologies to recover gold without hurting the environment. The Mobile Research Unit (MRU) enables zero waste, zero toxicity, and zero liquid discharge processing.",
  },
  {
    id: "environmental",
    title: "Environmental Impact",
    content: "Processes remove toxins and create a clean silica sand byproduct usable in construction, eliminating toxic tailings liability. This transforms environmental liabilities into valuable assets.",
  },
  {
    id: "strategic",
    title: "Strategic Edge",
    content: "The 'Zero Waste' designation fast-tracks permitting, allowing operations in sensitive areas (e.g., waterways) where competitors are banned. This resolves the 'Permitting Barrier' that strands billions in assets across North America.",
  },
];

const GoldFundI = () => {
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
              Investment Opportunity
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
              Breakthrough Management Gold Fund I
            </h1>
            <p className="text-xl text-primary-foreground/80 mb-4">
              MineTeck Executive Summary & Investment Overview
            </p>
            <p className="text-lg text-primary-foreground/70 mb-8 max-w-3xl">
              A unique investment vehicle positioned at the intersection of high-margin precious metals 
              production and environmental remediation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild variant="gold" size="lg">
                <Link to="/contact" className="flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  Request Investment Documents
                </Link>
              </Button>
              <Button asChild variant="outline-light" size="lg">
                <a href="tel:509-902-4623" className="flex items-center gap-2">
                  <Phone className="w-5 h-5" />
                  Schedule a Call
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* The Opportunity */}
      <section className="py-20 bg-background">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center mb-16"
          >
            <span className="text-sm font-semibold tracking-wider uppercase text-accent mb-4 block">
              Section 1
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-6">
              The Opportunity: Turning Environmental Liability into Asset Value
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              The Fund aggregates a portfolio of near-production mining assets – assuring short time to revenue – 
              along with proprietary "clean mining" technologies, and strategic e-waste recovery operations.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-secondary/30 rounded-2xl p-8 max-w-4xl mx-auto"
          >
            <p className="text-muted-foreground leading-relaxed">
              Unlike traditional junior miners focused solely on high-risk exploration, the Fund focuses on 
              <strong className="text-foreground"> proven, brownfield sites</strong> – reducing risk - with historical 
              tailings and dump piles. By utilizing proprietary gravity-based and chemical-free processing technologies, 
              we unlock trapped mineral value while permanently remediating toxic sites—resolving the 
              <strong className="text-foreground"> "Permitting Barrier"</strong> that strands billions in assets across North America.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Investment Highlights */}
      <section className="py-20 bg-secondary/20">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-sm font-semibold tracking-wider uppercase text-accent mb-4 block">
              Section 2
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
              Investment Highlights
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {investmentHighlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card-hover bg-card rounded-xl p-6 border border-border"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-serif text-xl font-bold text-foreground mb-3">
                  {item.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Advantage */}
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
                Section 3
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-6">
                The Technology Advantage: The "Zero Waste" Solution
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                The industry's "dig-and-dump" model is obsolete. The Fund's portfolio companies deploy the 
                Mobile Research Unit (MRU) with Zero Waste, Zero Toxicity, Zero Liquid Discharge methodology.
              </p>

              <Accordion type="single" collapsible className="w-full" defaultValue="methodology">
                {technologyAdvantages.map((item) => (
                  <AccordionItem key={item.id} value={item.id}>
                    <AccordionTrigger className="text-left font-semibold text-foreground hover:text-accent">
                      {item.title}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed">
                      {item.content}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-primary rounded-2xl p-8 text-primary-foreground"
            >
              <h3 className="font-serif text-2xl font-bold mb-6">
                MineTeck Portfolio Highlights
              </h3>
              <ul className="space-y-4">
                {portfolioHighlights.map((highlight, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                    <span className="text-primary-foreground/90">{highlight}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Financial Snapshot */}
      <section className="py-20 bg-secondary/20">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <span className="text-sm font-semibold tracking-wider uppercase text-accent mb-4 block">
              Section 5
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-12">
              Financial Snapshot
            </h2>

            <div className="grid sm:grid-cols-2 gap-8">
              <div className="bg-card rounded-2xl p-8 border border-border">
                <p className="text-sm text-muted-foreground mb-2 uppercase tracking-wide">Year 2 Revenue</p>
                <p className="font-serif text-5xl font-bold text-accent">~$36M</p>
              </div>
              <div className="bg-card rounded-2xl p-8 border border-border">
                <p className="text-sm text-muted-foreground mb-2 uppercase tracking-wide">Year 2 Net Profit</p>
                <p className="font-serif text-5xl font-bold text-forest">~$17M</p>
                <p className="text-xs text-muted-foreground mt-2">(EBITDA approximation)</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Conclusion / CTA */}
      <section className="py-20 bg-gradient-to-br from-accent via-gold to-gold-dark">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-accent-foreground mb-6">
              A De-Risked Entry Into Precious Metals
            </h2>
            <p className="text-lg text-accent-foreground/80 mb-10 leading-relaxed">
              By focusing on recovery rather than discovery, and leveraging technologies that solve the 
              regulatory bottlenecks of the past, the Fund is positioned to generate immediate cash flow 
              while restoring the environment.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
              <Button asChild variant="navy" size="xl">
                <a href="tel:509-902-4623" className="flex items-center gap-2">
                  <Phone className="w-5 h-5" />
                  Call Now
                </a>
              </Button>
              <Button asChild variant="navy" size="xl">
                <a href="mailto:andrew@breakthroughmanagementllc.com" className="flex items-center gap-2">
                  <Mail className="w-5 h-5" />
                  Send Email
                </a>
              </Button>
              <Button asChild variant="outline" size="xl" className="border-accent-foreground/30 text-accent-foreground hover:bg-accent-foreground/10">
                <Link to="/contact" className="flex items-center gap-2">
                  Request Documents
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
            </div>

            <p className="text-accent-foreground/70">
              Management team bios available to investors upon request.
            </p>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default GoldFundI;
