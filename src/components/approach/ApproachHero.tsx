import { motion } from "framer-motion";

const ApproachHero = () => {
  return (
    <section className="pt-32 pb-20 bg-primary">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl"
        >
          <span className="text-sm font-semibold tracking-wider uppercase text-accent mb-4 block">
            Investment Approach
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
            Active Management. Accelerated Results.
          </h1>
          <p className="text-xl text-primary-foreground/80">
            We don't just fund companies. We transform them.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ApproachHero;
