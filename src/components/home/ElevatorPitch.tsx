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
  "Asset-backed investment with tangible resource base",
  "10% annual guaranteed rate + equity upside participation",
  "Return of capital in less than 5 years",
  "Active management model with hands-on operational support",
];

const thesisDetails = [
  {
    id: "market",
    title: "Market Opportunity",
    content: "Gold prices are at all-time highs while the new administration fast-tracks mining permits for the first time in decades. This regulatory shift, combined with our proprietary zero-waste technology, creates a once-in-a-generation investment opportunity.",
  },
  {
    id: "technology",
    title: "Technology Advantage",
    content: "Our 20+ years of R&D has produced the only EPA-validated zero-liquid-discharge mining technology. We've achieved 1,000-year non-toxic certification, making us the first truly clean mining operation in the industry.",
  },
  {
    id: "track-record",
    title: "Proven Track Record",
    content: "With $200M+ in materials already under contract and operating systems generating revenue, Gold Fund I offers de-risked exposure to high-margin, environmentally restorative assets.",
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
              The Investment
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
              A Professionally Managed Fund Focused on{" "}
              <span className="text-accent">Transformative Technology</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Breakthrough Management Gold Fund I represents a unique opportunity to invest in 
              proven clean mining technology with established revenue streams, asset-backed 
              security, and significant upside potential.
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
              The Opportunity
            </h3>
            
            <Accordion type="single" collapsible className="w-full">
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
          </motion.div>
        </div>
      </div>
    </section>
  );
}
