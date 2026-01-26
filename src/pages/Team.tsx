import { Layout } from "@/components/layout";
import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Users } from "lucide-react";

const teamMembers = [
  {
    name: "Andrew Ferguson",
    title: "CEO & Managing Partner",
    image: null, // Placeholder
    experience: [
      "45+ years of business development and executive leadership",
      "Led multiple successful ventures across mining, technology, and real estate",
      "Deep expertise in capital formation and investor relations",
      "Track record of building and scaling portfolio companies",
    ],
    bio: "Andrew Ferguson brings over four decades of executive experience to Breakthrough Management. His expertise spans business development, strategic planning, and operational excellence. As CEO, he leads investor relations and overall fund strategy, ensuring alignment between capital deployment and portfolio company success.",
    education: [
      "Executive Education, Stanford Graduate School of Business",
      "Bachelor of Science in Business Administration",
    ],
  },
  {
    name: "Gilbert Jones",
    title: "Chief Geologist",
    image: null,
    experience: [
      "30+ years of geological exploration and assessment",
      "Expert in precious metals and mineral resource evaluation",
      "Led exploration teams across North and South America",
      "Proven track record of reserve identification and valuation",
    ],
    bio: "Gilbert Jones provides the geological expertise that underpins our investment thesis. His decades of experience in mineral exploration and resource assessment ensure that every portfolio investment is backed by sound geological analysis and realistic production projections.",
    education: [
      "Master of Science in Geology",
      "Professional Geologist Certification",
    ],
  },
  {
    name: "Brett Stokes",
    title: "Chief Operating Officer",
    image: null,
    experience: [
      "25+ years in construction and project management",
      "Expertise in mine development and processing facility construction",
      "Track record of on-time, on-budget project delivery",
      "Supply chain and logistics optimization",
    ],
    bio: "Brett Stokes oversees all operational aspects of our portfolio companies. His background in construction and project management ensures that capital deployments translate into tangible results—permitted facilities, commissioned equipment, and production milestones achieved.",
    education: [
      "Bachelor of Science in Construction Management",
      "Project Management Professional (PMP) Certification",
    ],
  },
];

const Team = () => {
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
              Our People
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
              Leadership Team
            </h1>
            <p className="text-xl text-primary-foreground/80">
              Decades of experience in business development, mining, and value creation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team Members */}
      <section className="py-20 bg-background">
        <div className="section-container">
          <div className="space-y-12">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card rounded-2xl border border-border overflow-hidden"
              >
                <div className="grid lg:grid-cols-3 gap-0">
                  {/* Left Panel - Photo & Title */}
                  <div className="bg-gradient-to-br from-primary to-navy-light p-8 text-primary-foreground flex flex-col justify-center">
                    <div className="w-24 h-24 rounded-full bg-white/10 flex items-center justify-center mb-6">
                      <Users className="w-12 h-12 text-accent" />
                    </div>
                    <h3 className="font-serif text-2xl font-bold mb-2">
                      {member.name}
                    </h3>
                    <p className="text-accent font-medium">
                      {member.title}
                    </p>
                  </div>

                  {/* Right Panel - Tabs */}
                  <div className="lg:col-span-2 p-8">
                    <Tabs defaultValue="experience" className="w-full">
                      <TabsList className="grid w-full grid-cols-3 mb-6">
                        <TabsTrigger value="experience">Experience</TabsTrigger>
                        <TabsTrigger value="bio">Bio</TabsTrigger>
                        <TabsTrigger value="education">Education</TabsTrigger>
                      </TabsList>
                      
                      <TabsContent value="experience">
                        <ul className="space-y-3">
                          {member.experience.map((item, i) => (
                            <li key={i} className="flex items-start gap-3">
                              <span className="w-2 h-2 mt-2 bg-accent rounded-full shrink-0" />
                              <span className="text-muted-foreground">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </TabsContent>
                      
                      <TabsContent value="bio">
                        <p className="text-muted-foreground leading-relaxed">
                          {member.bio}
                        </p>
                      </TabsContent>
                      
                      <TabsContent value="education">
                        <ul className="space-y-3">
                          {member.education.map((item, i) => (
                            <li key={i} className="flex items-start gap-3">
                              <span className="w-2 h-2 mt-2 bg-forest rounded-full shrink-0" />
                              <span className="text-muted-foreground">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </TabsContent>
                    </Tabs>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Advisory Note */}
      <section className="py-16 bg-secondary/30">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto"
          >
            <h3 className="font-serif text-2xl font-bold text-foreground mb-4">
              Advisory Team
            </h3>
            <p className="text-muted-foreground">
              Our leadership is supported by an advisory network of industry experts, 
              legal professionals, and financial advisors. Full details available to 
              qualified investors upon request.
            </p>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Team;
