import { motion } from "framer-motion";
import { 
  DollarSign, 
  Settings, 
  Users, 
  Cpu, 
  Megaphone, 
  Server 
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const serviceCategories = [
  {
    id: "capital",
    icon: DollarSign,
    title: "Capital & Financial Services",
    services: [
      { name: "Capital Investment", description: "Strategic funding deployment" },
      { name: "Financial Planning", description: "CFO-level financial strategy and modeling" },
      { name: "Financial Systems", description: "Accounting, reporting, and control systems" },
      { name: "Investor Relations", description: "Ongoing communication and reporting" },
    ],
  },
  {
    id: "operations",
    icon: Settings,
    title: "Operations & Management",
    services: [
      { name: "Management Services", description: "Executive-level operational oversight" },
      { name: "Systems Development and Application", description: "Proven business systems implementation" },
      { name: "Project Management", description: "Structured project delivery frameworks" },
      { name: "Process Optimization", description: "Continuous improvement methodologies" },
    ],
  },
  {
    id: "people",
    icon: Users,
    title: "People & Organization",
    services: [
      { name: "Human Resources", description: "Recruiting, compensation, benefits, and HR systems" },
      { name: "Organizational Development", description: "Structure, roles, and team building" },
      { name: "Training & Development", description: "Skill building and knowledge transfer" },
      { name: "Leadership Coaching", description: "Executive mentorship and growth" },
    ],
  },
  {
    id: "product",
    icon: Cpu,
    title: "Product & Technology",
    services: [
      { name: "Product Development", description: "Design, engineering, and production oversight" },
      { name: "Supply Chain Management", description: "Sourcing, logistics, and vendor relationships" },
      { name: "Quality Control", description: "Systems and standards implementation" },
      { name: "Technical Strategy", description: "Technology roadmaps and R&D planning" },
    ],
  },
  {
    id: "sales",
    icon: Megaphone,
    title: "Sales & Marketing",
    services: [
      { name: "Sales & Marketing Strategy", description: "Market positioning and go-to-market planning" },
      { name: "Marketing Implementation", description: "Campaign execution and brand development" },
      { name: "Channel Development", description: "Distribution network establishment" },
      { name: "Customer Acquisition", description: "Lead generation and conversion optimization" },
    ],
  },
  {
    id: "infrastructure",
    icon: Server,
    title: "Infrastructure & Technology",
    services: [
      { name: "IT Strategy", description: "Technology infrastructure and systems" },
      { name: "Social Media Strategy", description: "Digital presence and community building" },
      { name: "Data & Analytics", description: "Performance tracking and business intelligence" },
      { name: "Fulfillment Services", description: "Order processing and logistics" },
    ],
  },
];

const ServicesProvided = () => {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold tracking-wider uppercase text-accent mb-4 block">
            Value-Add Services
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Comprehensive Support. Shared Resources. Accelerated Success.
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Unlike traditional VC funds that simply provide capital, Breakthrough Management 
            offers a full suite of operational services and shared resources to every portfolio company.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {serviceCategories.map((category) => (
              <AccordionItem
                key={category.id}
                value={category.id}
                className="bg-card rounded-xl border border-border px-6"
              >
                <AccordionTrigger className="hover:no-underline py-6">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                      <category.icon className="w-5 h-5 text-accent" />
                    </div>
                    <span className="font-serif text-xl font-bold text-foreground text-left">
                      {category.title}
                    </span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pb-6">
                  <div className="grid sm:grid-cols-2 gap-4 pt-2">
                    {category.services.map((service, index) => (
                      <div key={index} className="bg-secondary/50 rounded-lg p-4">
                        <h4 className="font-semibold text-foreground mb-1">{service.name}</h4>
                        <p className="text-sm text-muted-foreground">{service.description}</p>
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesProvided;
