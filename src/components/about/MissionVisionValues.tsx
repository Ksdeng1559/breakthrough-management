import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Target, Eye, Heart } from "lucide-react";

const MissionVisionValues = () => {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">
            What Drives Us
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our mission, vision, and values form the foundation of every decision we make.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-4xl mx-auto"
        >
          <Tabs defaultValue="mission" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8 h-auto p-1">
              <TabsTrigger value="mission" className="py-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <Target className="w-4 h-4 mr-2" />
                Mission
              </TabsTrigger>
              <TabsTrigger value="vision" className="py-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <Eye className="w-4 h-4 mr-2" />
                Vision
              </TabsTrigger>
              <TabsTrigger value="values" className="py-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <Heart className="w-4 h-4 mr-2" />
                Values
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="mission" className="bg-card rounded-xl p-8 border border-border">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                  <Target className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-bold text-foreground mb-2">Our Mission</h3>
                  <p className="text-accent font-medium">What we do every day</p>
                </div>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                To generate superior returns for investors while permanently remediating 
                environmental contamination through innovative clean mining technologies.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We prove that financial success and environmental stewardship are not 
                mutually exclusive—they are mutually reinforcing. Every investment we make 
                must deliver both exceptional returns AND meaningful positive impact.
              </p>
            </TabsContent>
            
            <TabsContent value="vision" className="bg-card rounded-xl p-8 border border-border">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                  <Eye className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-bold text-foreground mb-2">Our Vision</h3>
                  <p className="text-accent font-medium">Where we're headed</p>
                </div>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                To be the leading venture capital firm in clean mining, demonstrating that 
                the industry's future lies in <span className="font-semibold text-foreground">recovery rather than discovery</span>.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We envision a world where mining operations heal rather than harm the environment, 
                where regulatory barriers become competitive advantages for responsible operators, 
                and where investors can achieve exceptional returns while contributing to 
                environmental restoration.
              </p>
            </TabsContent>
            
            <TabsContent value="values" className="bg-card rounded-xl p-8 border border-border">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                  <Heart className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-bold text-foreground mb-2">Our Values</h3>
                  <p className="text-accent font-medium">How we operate</p>
                </div>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Integrity in every transaction. Transparency with our investors. 
                Stewardship of the environment. Innovation that solves real problems. 
                Partnership with communities where we operate.
              </p>
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="bg-secondary/50 rounded-lg p-4 text-center">
                  <p className="font-semibold text-foreground">Zero Waste</p>
                  <p className="text-sm text-muted-foreground">Zero Toxicity</p>
                </div>
                <div className="bg-secondary/50 rounded-lg p-4 text-center">
                  <p className="font-semibold text-foreground">Recovery</p>
                  <p className="text-sm text-muted-foreground">Over Discovery</p>
                </div>
                <div className="bg-secondary/50 rounded-lg p-4 text-center">
                  <p className="font-semibold text-foreground">Virtuous Capital</p>
                  <p className="text-sm text-muted-foreground">Genuine Worth</p>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </section>
  );
};

export default MissionVisionValues;
