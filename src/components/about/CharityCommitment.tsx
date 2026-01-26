import { motion } from "framer-motion";
import { Heart, Users, Coins, HandHeart } from "lucide-react";

const impactAreas = [
  {
    icon: Coins,
    title: "10% of Profits",
    description: "Committed to charitable causes annually",
  },
  {
    icon: Users,
    title: "Team Volunteering",
    description: "Paid time for community service",
  },
  {
    icon: HandHeart,
    title: "Local Impact",
    description: "Supporting communities where we operate",
  },
];

const CharityCommitment = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-accent via-accent to-accent/80 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl mx-auto"
        >
          <div className="w-20 h-20 mx-auto rounded-full bg-white/20 flex items-center justify-center mb-8">
            <Heart className="w-10 h-10 text-accent-foreground" />
          </div>

          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-accent-foreground mb-6">
            10% of Profits to Charity
          </h2>
          
          <p className="text-xl text-accent-foreground/90 leading-relaxed mb-8">
            We believe that true success includes giving back. That's why we've committed 
            10% of our profits to charitable causes that align with our values — 
            supporting environmental restoration, community development, and education.
          </p>

          <div className="grid sm:grid-cols-3 gap-6 mb-12">
            {impactAreas.map((area, index) => (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20"
              >
                <area.icon className="w-8 h-8 text-accent-foreground mx-auto mb-3" />
                <h3 className="font-semibold text-accent-foreground mb-1">{area.title}</h3>
                <p className="text-sm text-accent-foreground/80">{area.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <p className="text-lg text-accent-foreground/90 leading-relaxed mb-4">
              Our team members also contribute their time and expertise to organizations 
              making a difference. From environmental cleanup initiatives to financial 
              literacy programs, we believe in active participation — not just writing checks.
            </p>
            <p className="text-accent-foreground font-semibold text-xl">
              Virtuous Capital isn't just a slogan — it's how we operate every day.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CharityCommitment;
