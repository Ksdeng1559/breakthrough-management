import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Phone, Mail, Calendar } from "lucide-react";

export function CTASection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 lg:py-28 relative overflow-hidden">
      {/* Gold gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent via-gold to-gold-dark" />
      
      {/* Pattern overlay */}
      <div className="absolute inset-0 opacity-10">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M50 50c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10c0 5.523-4.477 10-10 10s-10-4.477-10-10 4.477-10 10-10zM10 10c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10c0 5.523-4.477 10-10 10S0 25.523 0 20s4.477-10 10-10zm10 8c4.418 0 8-3.582 8-8s-3.582-8-8-8-8 3.582-8 8 3.582 8 8 8zm40 40c4.418 0 8-3.582 8-8s-3.582-8-8-8-8 3.582-8 8 3.582 8 8 8z' /%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div ref={ref} className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-accent-foreground mb-6">
            Ready to Make a Difference?
          </h2>
          <p className="text-xl text-accent-foreground/80 mb-10">
            Connect with Andrew Ferguson, CEO, to discuss how Gold Fund I 
            aligns with your investment goals.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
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
                <Calendar className="w-5 h-5" />
                Schedule Call
              </Link>
            </Button>
          </div>

          <div className="inline-flex flex-col sm:flex-row items-center gap-2 text-accent-foreground/70">
            <span className="font-medium">Andrew Ferguson, CEO</span>
            <span className="hidden sm:inline">•</span>
            <a href="tel:509-902-4623" className="hover:text-accent-foreground transition-colors">
              509-902-4623
            </a>
            <span className="hidden sm:inline">•</span>
            <a href="mailto:andrew@breakthroughmanagementllc.com" className="hover:text-accent-foreground transition-colors">
              andrew@breakthroughmanagementllc.com
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
