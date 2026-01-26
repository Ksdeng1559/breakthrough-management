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
  ArrowRight,
  Calendar
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const statCards = [
  {
    icon: TrendingUp,
    title: "Gold Prices",
    description: "Trading at historic highs with continued upward momentum",
  },
  {
    icon: ShieldCheck,
    title: "Regulation",
    description: "Favorable regulatory shift enabling clean mining operations",
  },
  {
    icon: Factory,
    title: "Tech",
    description: "20 years R&D, EPA validated, zero-toxicity proven",
  },
  {
    icon: Leaf,
    title: "Revenue",
    description: "$200M materials under contract, secured offtake",
  },
];

const expandables = [
  {
    id: "tech",
    title: "Technology",
    content: "The Fund's portfolio companies deploy Mobile Research Units (MRU) with Zero Waste, Zero Toxicity, Zero Liquid Discharge methodology. Gravity-based separation and proprietary technologies recover gold without hurting the environment. Processes remove toxins and create clean silica sand byproduct usable in construction.",
  },
  {
    id: "resource",
    title: "Resource Base",
    content: "Unlike traditional junior miners focused on high-risk exploration, the Fund focuses on proven, brownfield sites with historical tailings and dump piles. Large quantity of above-ground material reserves for feedstock, plus significant underground assets for future development.",
  },
  {
    id: "track-record",
    title: "Track Record",
    content: "The Gladstone Toll Mill is fully permitted (first of its kind in Colorado in 20 years) and partially equipped. Master Purchase Agreement in place with Ocean Partners, a global leader in metal trading, ensuring 100% of concentrate production is sold at market rates.",
  },
  {
    id: "terms",
    title: "Financial Terms",
    content: "Target 10% annual return with equity participation. Return of capital expected in under 5 years. Year 2 projections: approximately $36M revenue and $17M net profit (EBITDA approximation).",
  },
];

const whyNowTimeline = [
  {
    event: "Gold Highs",
    description: "Precious metals trading at historic price levels",
  },
  {
    event: "Admin Change",
    description: "Favorable regulatory environment for clean mining",
  },
  {
    event: "Tech Verified",
    description: "20 years R&D completed, EPA validation secured",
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
            <p className="text-xl text-primary-foreground/80 mb-8">
              A new era of clean mining investment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild variant="gold" size="lg">
                <Link to="/contact" className="flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  Request Investment Docs
                </Link>
              </Button>
              <Button asChild variant="outline-light" size="lg">
                <a href="tel:509-902-4623" className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  Schedule a Call
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4 Stat Cards */}
      <section className="py-16 bg-secondary/30">
        <div className="section-container">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {statCards.map((card, index) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card rounded-xl p-6 border border-border"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                  <card.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-serif text-lg font-bold text-foreground mb-2">
                  {card.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {card.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Expandables */}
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
                Fund Details
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-6">
                Investment Overview
              </h2>

              <Accordion type="single" collapsible className="w-full" defaultValue="tech">
                {expandables.map((item) => (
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

            {/* Highlight Box */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="bg-gradient-to-br from-accent via-gold to-gold-dark rounded-2xl p-8 text-accent-foreground mb-8">
                <h3 className="font-serif text-2xl font-bold mb-6 text-center">
                  Investment Highlights
                </h3>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="font-serif text-3xl font-bold">10%</p>
                    <p className="text-sm opacity-80">Annual Return</p>
                  </div>
                  <div>
                    <p className="font-serif text-3xl font-bold">+Equity</p>
                    <p className="text-sm opacity-80">Participation</p>
                  </div>
                  <div>
                    <p className="font-serif text-3xl font-bold">&lt;5yr</p>
                    <p className="text-sm opacity-80">ROC Target</p>
                  </div>
                </div>
              </div>

              <div className="bg-primary rounded-2xl p-8 text-primary-foreground">
                <h3 className="font-serif text-xl font-bold mb-6">
                  MineTeck Portfolio Highlights
                </h3>
                <ul className="space-y-4">
                  {[
                    "Fully Permitted Toll Mill – First in Colorado in 20+ Years",
                    "Fully Permitted Reclamation Project",
                    "Large Above-Ground Material Reserves",
                    "Secured Offtake with Ocean Partners",
                    "Significant Real Estate Holdings",
                  ].map((highlight, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                      <span className="text-primary-foreground/90">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Now Timeline */}
      <section className="py-20 bg-secondary/30">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Why Now?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A unique convergence of market conditions creates an unprecedented opportunity.
            </p>
          </motion.div>

          <div className="flex flex-col md:flex-row items-center justify-center gap-8 max-w-4xl mx-auto">
            {whyNowTimeline.map((item, index) => (
              <motion.div
                key={item.event}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="flex-1 text-center"
              >
                <div className="relative">
                  <div className="w-16 h-16 mx-auto rounded-full bg-accent flex items-center justify-center mb-4">
                    <span className="font-serif text-2xl font-bold text-accent-foreground">
                      {index + 1}
                    </span>
                  </div>
                  {index < whyNowTimeline.length - 1 && (
                    <div className="hidden md:block absolute top-8 left-[calc(50%+32px)] w-[calc(100%-32px)] h-0.5 bg-accent/30" />
                  )}
                </div>
                <h3 className="font-serif text-xl font-bold text-foreground mb-2">
                  {item.event}
                </h3>
                <p className="text-muted-foreground">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-accent/90 via-gold to-gold-dark">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-accent-foreground mb-6">
              Ready to Invest?
            </h2>
            <p className="text-lg text-accent-foreground/80 mb-10 leading-relaxed">
              Connect with Andrew Ferguson, CEO, to discuss how Gold Fund I 
              aligns with your investment goals and request detailed documentation.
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
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default GoldFundI;
