import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  {
    value: "20 Years",
    label: "R&D",
  },
  {
    value: "$200M",
    label: "Materials",
  },
  {
    value: "EPA",
    label: "Validated",
  },
  {
    value: "Zero",
    label: "Waste Tech",
  },
];

export function StatsBar() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="bg-primary py-8 relative overflow-hidden">
      <div ref={ref} className="section-container relative z-10">
        <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8 lg:gap-12">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="flex items-center gap-2 text-center"
            >
              <span className="font-mono text-lg sm:text-xl font-bold text-accent">
                {stat.value}
              </span>
              <span className="text-sm text-primary-foreground/70 font-medium">
                {stat.label}
              </span>
              {index < stats.length - 1 && (
                <span className="hidden md:inline text-primary-foreground/30 ml-4 md:ml-8 lg:ml-12">|</span>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
