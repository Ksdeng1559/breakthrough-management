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
import { CheckCircle2 } from "lucide-react";

const keyPoints = [
  "Fully permitted Toll Mill – first of its kind in Colorado in 20+ years",
  "Fully permitted Reclamation Project – pioneering environmental restoration",
  "Large quantity of above-ground material reserves for feedstock",
  "Significant real estate holdings – value on top of precious metals",
];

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
];

export function ElevatorPitch() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 lg:py-28 bg-secondary/30">
      <div ref={ref} className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left Column - Main Pitch */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm font-semibold tracking-wider uppercase text-accent mb-4 block">
              MineTeck Portfolio
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
              Recovery Over Discovery.{" "}
              <span className="text-accent">Reduced Risk.</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              By focusing on recovery rather than discovery, and leveraging technologies that solve 
              the regulatory bottlenecks of the past, the Fund is positioned to generate immediate 
              cash flow while restoring the environment.
            </p>

            <ul className="space-y-4 mb-8">
              {keyPoints.map((point, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-forest mt-0.5 shrink-0" />
                  <span className="text-foreground font-medium">{point}</span>
                </motion.li>
              ))}
            </ul>

            <Button asChild variant="gold" size="lg">
              <Link to="/gold-fund-i">Explore Gold Fund I</Link>
            </Button>
          </motion.div>

          {/* Right Column - Expandable Thesis */}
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
