import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, MapPin, CheckCircle } from "lucide-react";

const portfolioCompanies = [
  {
    name: "Gladstone Toll Mill",
    location: "Colorado",
    focus: "Precious Metals Processing",
    description: "Fully permitted toll mill – first of its kind in Colorado in 20+ years. Projected $18M annual revenue.",
    status: "Permitted",
    highlights: ["First in 20+ Years", "Fully Equipped"],
  },
  {
    name: "Reclamation Projects",
    location: "Colorado",
    focus: "Tailings Recovery",
    description: "Large quantity of above-ground material reserves with historical tailings and dump piles ready for processing.",
    status: "Active",
    highlights: ["Above-Ground Reserves", "Low Risk"],
  },
  {
    name: "Mobile Research Unit",
    location: "USA",
    focus: "Zero-Waste Technology",
    description: "Proprietary zero-liquid-discharge technology that eliminates tailings ponds and recovers gold lost by conventional milling.",
    status: "Deployed",
    highlights: ["ZLD Technology", "Gravity-Based"],
  },
  {
    name: "Real Estate Holdings",
    location: "Colorado",
    focus: "Strategic Assets",
    description: "Significant real estate holdings providing additional value on top of precious metals operations.",
    status: "Owned",
    highlights: ["Land Value", "Strategic Location"],
  },
];

export function PortfolioPreview() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 lg:py-28 bg-background">
      <div ref={ref} className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <span className="text-sm font-semibold tracking-wider uppercase text-accent mb-4 block">
              MineTeck Portfolio
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
              Integrated Mining Assets
            </h2>
          </div>
          <Button asChild variant="outline" className="self-start md:self-auto">
            <Link to="/portfolio" className="flex items-center gap-2">
              View Full Portfolio
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {portfolioCompanies.map((company, index) => (
            <motion.div
              key={company.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              className="card-hover group bg-card rounded-xl overflow-hidden border border-border"
            >
              {/* Card Header with gradient */}
              <div className="h-28 bg-gradient-to-br from-primary to-navy-light relative overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                  <div 
                    className="w-full h-full"
                    style={{
                      backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,.1) 10px, rgba(255,255,255,.1) 20px)`,
                    }}
                  />
                </div>
                <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between">
                  <span className="inline-block px-3 py-1 text-xs font-semibold bg-accent text-accent-foreground rounded-full">
                    {company.status}
                  </span>
                  <div className="flex items-center gap-1 text-xs text-white/70">
                    <MapPin className="w-3 h-3" />
                    <span>{company.location}</span>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="font-serif text-lg font-bold text-foreground mb-1 group-hover:text-accent transition-colors">
                  {company.name}
                </h3>
                
                <p className="text-sm text-accent font-medium mb-3">
                  {company.focus}
                </p>
                
                <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                  {company.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {company.highlights.map((highlight) => (
                    <span 
                      key={highlight}
                      className="inline-flex items-center gap-1 px-2 py-1 text-xs bg-secondary rounded-md text-muted-foreground"
                    >
                      <CheckCircle className="w-3 h-3 text-forest" />
                      {highlight}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
