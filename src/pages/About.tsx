import { Layout } from "@/components/layout";
import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RefreshCw, Leaf, Target, Heart } from "lucide-react";

const coreValues = [
  {
    icon: RefreshCw,
    title: "Transformation",
    description: "Turning environmental liabilities into valuable assets through innovative technology and responsible practices.",
  },
  {
    icon: Leaf,
    title: "Environment",
    description: "Zero waste, zero toxicity, zero liquid discharge. Our technology restores the environment while generating returns.",
  },
  {
    icon: Target,
    title: "Mission-Driven",
    description: "Every investment decision aligns with our core mission of creating genuine worth through honest practices.",
  },
  {
    icon: Heart,
    title: "Contribution",
    description: "10% of profits directed to charitable causes, with team members contributing their time and resources.",
  },
];

const About = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-primary">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <span className="text-sm font-semibold tracking-wider uppercase text-accent mb-4 block">
              About Us
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
              Virtuous Capital
            </h1>
            <p className="text-xl text-primary-foreground/80">
              Building wealth through mission-aligned investments.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-20 bg-background">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-sm font-semibold tracking-wider uppercase text-accent mb-4 block">
                Our Philosophy
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-6">
                Honest Practices That Produce Genuine Worth
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                At Breakthrough Management, we believe that true wealth is created through values 
                that produce genuine worth. Our approach combines financial discipline with 
                environmental stewardship, proving that profitable investments can also heal the planet.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We don't just invest in mining operations—we transform environmental liabilities 
                into valuable assets. Our proprietary zero-waste technology enables us to extract 
                precious metals while permanently remediating toxic sites, creating value for 
                investors and communities alike.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-gradient-to-br from-primary to-navy-light rounded-2xl p-8 text-primary-foreground"
            >
              <div className="space-y-6">
                <div>
                  <p className="text-accent font-semibold mb-2">Founded</p>
                  <p className="font-serif text-3xl font-bold">2012</p>
                </div>
                <div>
                  <p className="text-accent font-semibold mb-2">Headquarters</p>
                  <p className="text-xl">Yakima, Washington</p>
                </div>
                <div>
                  <p className="text-accent font-semibold mb-2">Focus</p>
                  <p className="text-xl">Clean Mining Technology & Environmental Remediation</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission / Vision / Values Tabs */}
      <section className="py-20 bg-secondary/30">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <Tabs defaultValue="mission" className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-8">
                <TabsTrigger value="mission">Mission</TabsTrigger>
                <TabsTrigger value="vision">Vision</TabsTrigger>
                <TabsTrigger value="values">Values</TabsTrigger>
              </TabsList>
              
              <TabsContent value="mission" className="bg-card rounded-xl p-8 border border-border">
                <h3 className="font-serif text-2xl font-bold text-foreground mb-4">Our Mission</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  To generate superior returns for investors while permanently remediating 
                  environmental contamination through innovative clean mining technologies. 
                  We prove that financial success and environmental stewardship are not 
                  mutually exclusive—they are mutually reinforcing.
                </p>
              </TabsContent>
              
              <TabsContent value="vision" className="bg-card rounded-xl p-8 border border-border">
                <h3 className="font-serif text-2xl font-bold text-foreground mb-4">Our Vision</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  To be the leading venture capital firm in clean mining, demonstrating that 
                  the industry's future lies in recovery rather than discovery. We envision 
                  a world where mining operations heal rather than harm the environment, 
                  where regulatory barriers become competitive advantages for responsible operators.
                </p>
              </TabsContent>
              
              <TabsContent value="values" className="bg-card rounded-xl p-8 border border-border">
                <h3 className="font-serif text-2xl font-bold text-foreground mb-4">Our Values</h3>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  Integrity in every transaction. Transparency with our investors. 
                  Stewardship of the environment. Innovation that solves real problems. 
                  Partnership with communities where we operate.
                </p>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-accent rounded-full" />
                    Zero Waste, Zero Toxicity, Zero Compromise
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-accent rounded-full" />
                    Recovery Over Discovery
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-accent rounded-full" />
                    Virtuous Capital That Creates Genuine Worth
                  </li>
                </ul>
              </TabsContent>
            </Tabs>
          </motion.div>
        </div>
      </section>

      {/* Core Values */}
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
              Core Values
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The principles that guide every investment decision and operation.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card rounded-xl p-6 border border-border text-center"
              >
                <div className="w-14 h-14 mx-auto rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                  <value.icon className="w-7 h-7 text-accent" />
                </div>
                <h3 className="font-serif text-lg font-bold text-foreground mb-3">
                  {value.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Callout */}
      <section className="py-20 bg-gradient-to-br from-accent via-gold to-gold-dark">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-accent-foreground mb-6">
              10% of Profits to Charity
            </h2>
            <p className="text-xl text-accent-foreground/80 mb-8 leading-relaxed">
              We believe in giving back. 10% of our profits are directed to charitable causes, 
              and our team members contribute their time and resources to organizations 
              making a difference in their communities.
            </p>
            <p className="text-lg text-accent-foreground/70">
              Virtuous Capital isn't just a slogan—it's how we operate every day.
            </p>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
