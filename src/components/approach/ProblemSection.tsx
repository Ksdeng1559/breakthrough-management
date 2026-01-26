import { motion } from "framer-motion";
import { X, AlertTriangle } from "lucide-react";

const problems = [
  "Companies become just numbers in a portfolio",
  "No real regard for the individuals building the business",
  "Little effort given to enhancing lives or accelerating success",
  "Each company independently funds expensive expertise (HR, finance, marketing, operations)",
  "Without needed expertise, they risk failure",
  "Passive oversight with hope for positive outcomes",
];

const ProblemSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">
            The Managed Fund Difference
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Why Most Venture Capital Fails to Deliver Maximum Returns
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Most venture capital funds have a fund manager that simply controls investments 
              by disbursing money and overseeing investments. The fundamental problem:{" "}
              <span className="font-semibold text-foreground">
                while funds are managed, companies may not be well-managed
              </span>
              , and success or failure often becomes a matter of chance.
            </p>
            
            <div className="bg-destructive/5 border border-destructive/20 rounded-xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <AlertTriangle className="w-5 h-5 text-destructive" />
                <h3 className="font-semibold text-foreground">The Result</h3>
              </div>
              <p className="text-muted-foreground">
                Uncertain returns. Wasted potential. Companies struggling independently 
                without the support they need to thrive.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-card rounded-2xl border border-border p-8"
          >
            <h3 className="font-serif text-xl font-bold text-foreground mb-6">
              What Typically Happens with Traditional VC
            </h3>
            <ul className="space-y-4">
              {problems.map((problem, index) => (
                <li key={index} className="flex items-start gap-3">
                  <X className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">{problem}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
