import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const thesisDetails = [
  {
    id: "opportunity",
    title: "The Opportunity",
    content: "Breakthrough Management Gold Fund I presents a unique investment vehicle positioned at the intersection of high-margin precious metals production and environmental remediation. Unlike traditional junior miners focused solely on high-risk exploration, the Fund focuses on proven, brownfield sites with historical tailings and dump piles.",
  },
  {
    id: "technology",
    title: "The Zero Waste Solution",
    content: "The Fund's portfolio companies deploy Mobile Research Units (MRU) with Zero Waste, Zero Toxicity, Zero Liquid Discharge methodology. Gravity-based separation and proprietary technologies recover gold without hurting the environment. Processes remove toxins and create clean silica sand byproduct usable in construction.",
  },
  {
    id: "edge",
    title: "Strategic Edge",
    content: "The 'Zero Waste' designation fast-tracks permitting, allowing operations in sensitive areas (e.g., waterways) where competitors are banned. By utilizing proprietary gravity-based and chemical-free processing technologies, we unlock trapped mineral value while permanently remediating toxic sites.",
  },
  {
    id: "returns",
    title: "Investment Returns",
    content: "Target 10% annual return with equity participation. Return of capital expected in under 5 years. Year 2 projections show approximately $36M revenue and $17M net profit (EBITDA approximation).",
  },
];

export function ElevatorPitch() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 lg:py-28 bg-secondary/30">
      <div ref={ref} className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left Column - Elevator Pitch */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm font-semibold tracking-wider uppercase text-accent mb-4 block">
              Elevator Pitch
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
              Recovery Over Discovery.{" "}
              <span className="text-accent">Reduced Risk.</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              The industry's "dig-and-dump" model is obsolete. We turn environmental liabilities 
              into high-margin assets through proprietary clean mining technology. By focusing on 
              recovery rather than discovery, and leveraging technologies that solve regulatory 
              bottlenecks, the Fund generates immediate cash flow while restoring the environment.
            </p>

            <div className="p-6 bg-accent/10 rounded-xl border border-accent/20 mb-8">
              <h3 className="font-serif text-lg font-bold text-foreground mb-4">
                Investment Highlights
              </h3>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="font-serif text-2xl font-bold text-accent">10%</p>
                  <p className="text-xs text-muted-foreground">Annual Return</p>
                </div>
                <div>
                  <p className="font-serif text-2xl font-bold text-forest">+Equity</p>
                  <p className="text-xs text-muted-foreground">Participation</p>
                </div>
                <div>
                  <p className="font-serif text-2xl font-bold text-accent">&lt;5yr</p>
                  <p className="text-xs text-muted-foreground">ROC Target</p>
                </div>
              </div>
            </div>

            <Button asChild variant="gold" size="lg">
              <Link to="/gold-fund-i">Explore Gold Fund I</Link>
            </Button>
          </motion.div>

          {/* Right Column - Investment Thesis Accordion */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-card rounded-2xl p-8 border border-border shadow-card"
          >
            <h3 className="font-serif text-2xl font-bold text-foreground mb-6">
              Investment Thesis
            </h3>
            
            <Accordion type="single" collapsible className="w-full" defaultValue="opportunity">
              {thesisDetails.map((item) => (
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

            {/* Financial Snapshot */}
            <div className="mt-8 p-6 bg-primary/5 rounded-xl border border-primary/10">
              <h4 className="font-serif text-lg font-bold text-foreground mb-4">
                Financial Snapshot
              </h4>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Year 2 Revenue</p>
                  <p className="font-serif text-2xl font-bold text-accent">~$36M</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Year 2 Net Profit</p>
                  <p className="font-serif text-2xl font-bold text-forest">~$17M</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
