import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Factory, TrendingUp, ShieldCheck, Leaf } from "lucide-react";

const stats = [
  {
    icon: TrendingUp,
    value: 18,
    prefix: "$",
    suffix: "M",
    label: "Projected Annual Revenue",
  },
  {
    icon: Factory,
    value: 20,
    suffix: "+",
    label: "Years - First Permitted Mill",
  },
  {
    icon: ShieldCheck,
    value: 100,
    suffix: "%",
    label: "Offtake Secured",
  },
  {
    icon: Leaf,
    value: 0,
    suffix: "",
    displayValue: "Zero",
    label: "Liquid Discharge Tech",
  },
];

function AnimatedNumber({ 
  value, 
  prefix = "", 
  suffix = "",
  displayValue,
  inView 
}: { 
  value: number; 
  prefix?: string; 
  suffix?: string;
  displayValue?: string;
  inView: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (inView && !displayValue) {
      const duration = 2000;
      const steps = 60;
      const increment = value / steps;
      let current = 0;
      
      const timer = setInterval(() => {
        current += increment;
        if (current >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);

      return () => clearInterval(timer);
    }
  }, [inView, value, displayValue]);

  if (displayValue) {
    return <span>{displayValue}</span>;
  }

  return (
    <span>
      {prefix}{count}{suffix}
    </span>
  );
}

export function StatsBar() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="bg-primary py-16 relative overflow-hidden">
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div ref={ref} className="section-container relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="stat-card text-center p-6 rounded-lg bg-white/5 border border-white/10"
            >
              <stat.icon className="w-8 h-8 mx-auto mb-4 text-accent" />
              <div className="font-serif text-3xl sm:text-4xl font-bold text-primary-foreground mb-2">
                <AnimatedNumber
                  value={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  displayValue={stat.displayValue}
                  inView={isInView}
                />
              </div>
              <p className="text-sm text-primary-foreground/70 font-medium">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
