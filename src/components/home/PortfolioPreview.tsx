import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, MapPin } from "lucide-react";

const portfolioCompanies = [
  {
    name: "MineTeck LLC",
    location: "Colorado",
    focus: "Clean-Mining Technology",
    description: "Zero-discharge mobile research unit and toll mill operations",
    status: "Operating",
  },
  {
    name: "Urban Mining LLC",
    location: "USA",
    focus: "E-Waste Recovery",
    description: "Precious metals recovery from electronic waste with 86%+ yield",
    status: "Stage 2 Ready",
  },
  {
    name: "RAD™ Systems",
    location: "USA",
    focus: "AI Mineral Intelligence",
    description: "Data-driven exploration cutting project timelines by 6-12 months",
    status: "Development",
  },
  {
    name: "1027 Toll Plant",
    location: "Mexico / USA",
    focus: "High-Recovery Milling",
    description: "MX-70 Process delivering 200-1,000% improvement over conventional methods",
    status: "Seeking Capital",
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
              Portfolio Companies
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
              Transforming the Mining Industry
            </h2>
          </div>
          <Button asChild variant="outline" className="self-start md:self-auto">
            <Link to="/portfolio" className="flex items-center gap-2">
              View All Companies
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
              <div className="h-24 bg-gradient-to-br from-primary to-navy-light relative overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                  <div 
                    className="w-full h-full"
                    style={{
                      backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,.1) 10px, rgba(255,255,255,.1) 20px)`,
                    }}
                  />
                </div>
                <div className="absolute bottom-4 left-6">
                  <span className="inline-block px-3 py-1 text-xs font-semibold bg-accent text-accent-foreground rounded-full">
                    {company.status}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                  <MapPin className="w-3 h-3" />
                  <span>{company.location}</span>
                </div>
                
                <h3 className="font-serif text-lg font-bold text-foreground mb-1 group-hover:text-accent transition-colors">
                  {company.name}
                </h3>
                
                <p className="text-sm text-accent font-medium mb-3">
                  {company.focus}
                </p>
                
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {company.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
