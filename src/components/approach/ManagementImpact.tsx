import { motion } from "framer-motion";
import { CheckCircle2, Award, Heart, BookOpen } from "lucide-react";

const benefits = [
  "Higher level of success - Proven expertise eliminates common pitfalls",
  "Faster time to profitability - Efficient systems and processes from day one",
  "More efficient operations - Shared resources and infrastructure reduce costs",
  "Accelerated growth trajectory - Strategic guidance based on decades of experience",
  "Superior competitive positioning - Professional management creates market advantages",
];

const attributes = [
  {
    icon: Award,
    title: "Gifted in Their Specialized Fields",
    description: "Finance, operations, marketing, product development, supply chain, and more",
  },
  {
    icon: Heart,
    title: "Aligned with Our Values",
    description: "The key component to changing business practices for the better",
  },
  {
    icon: BookOpen,
    title: "Committed to Knowledge Transfer",
    description: "Accelerating company success through hands-on teaching and implementation",
  },
];

const ManagementImpact = () => {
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
            Experience That Drives Results
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Our key to success is not just an excellent portfolio generating large dividends — 
            it's the <span className="font-semibold text-foreground">management team chosen 
            for their skills and expertise</span>, bringing decades of experience, wisdom, 
            and know-how to every portfolio company.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-serif text-2xl font-bold text-foreground mb-6">
              Team Attributes
            </h3>
            <div className="space-y-6">
              {attributes.map((attr, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                    <attr.icon className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">{attr.title}</h4>
                    <p className="text-muted-foreground text-sm">{attr.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-primary rounded-2xl p-8 text-primary-foreground"
          >
            <h3 className="font-serif text-2xl font-bold mb-6">
              Benefits Through Leverage
            </h3>
            <p className="text-primary-foreground/80 mb-6">
              By leveraging the skills and experience of the Fund management team, 
              each portfolio company achieves:
            </p>
            <ul className="space-y-4">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <span className="text-primary-foreground/90">{benefit}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ManagementImpact;
