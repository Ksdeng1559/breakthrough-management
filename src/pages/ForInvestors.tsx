import { Layout } from "@/components/layout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  CheckCircle2, 
  Building2, 
  Users, 
  Calendar,
  ArrowRight,
  FileText,
  Phone
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const companySnapshot = [
  { label: "Legal Structure", value: "Limited Partnership (NJ)" },
  { label: "Manager", value: "Breakthrough Management, LLC" },
  { label: "Industry", value: "Venture Capital / Mining Technology" },
  { label: "Founded", value: "2012" },
];

const investorCriteria = [
  "Accredited investors seeking both financial returns and environmental impact",
  "Long-term oriented investors (5+ year horizon)",
  "Values-aligned partners interested in clean technology",
  "Strategic relationship seekers in mining/resources sector",
  "Family offices and institutions focused on ESG investments",
];

const availableDocuments = [
  "MineTeck Executive Summary & Investment Overview",
  "Detailed Financial Models & Projections",
  "Permitting Documents & Approvals",
  "Third-Party Assays & Technical Reports",
  "Off-Take Agreements (Ocean Partners)",
  "Individual Company Business Plans",
];

const faqs = [
  {
    id: "structure",
    question: "What is the fund structure?",
    answer: "Breakthrough Management Gold Fund I is structured as a Limited Partnership (NJ) with Breakthrough Management, LLC as the managing partner. This structure provides investors with pass-through tax treatment while limiting liability.",
  },
  {
    id: "minimum",
    question: "What is the minimum investment?",
    answer: "Investment minimums are discussed on an individual basis. Contact Andrew Ferguson directly to discuss investment thresholds and structures that align with your portfolio goals.",
  },
  {
    id: "timeline",
    question: "What is the investment timeline?",
    answer: "The Fund is designed with a 5+ year horizon. Near-term cash flow is expected from the Gladstone Toll Mill upon commissioning, with projected $18M annual revenue. Year 2 projections show ~$36M revenue and ~$17M net profit.",
  },
  {
    id: "risk",
    question: "How does the Fund reduce risk?",
    answer: "Unlike traditional junior miners focused on high-risk exploration, the Fund focuses on proven, brownfield sites with historical tailings. The portfolio is diversified across hard rock mining, tailings reclamation, and e-waste recovery. A Master Purchase Agreement with Ocean Partners secures 100% offtake.",
  },
  {
    id: "technology",
    question: "What makes the technology unique?",
    answer: "The Fund's portfolio companies deploy proprietary zero-liquid-discharge (ZLD) technologies that eliminate tailings ponds, recover gold lost by conventional milling, and create clean silica sand byproduct. The 'Zero Waste' designation fast-tracks permitting in sensitive areas.",
  },
  {
    id: "management",
    question: "Who manages the investments?",
    answer: "The Fund is led by industry veterans with deep expertise in geology, construction, corporate finance, and decades of experience. Full management bios are available to qualified investors upon request.",
  },
];

const ForInvestors = () => {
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
              Investor Resources
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
              For Qualified Investors
            </h1>
            <p className="text-xl text-primary-foreground/80">
              Comprehensive information for investment consideration in Gold Fund I.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Snapshot */}
      <section className="py-16 bg-secondary/30">
        <div className="section-container">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {companySnapshot.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card rounded-xl p-6 border border-border"
              >
                <p className="text-sm text-muted-foreground mb-1">{item.label}</p>
                <p className="font-serif text-lg font-bold text-foreground">{item.value}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="py-20 bg-background">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Investment Criteria */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Users className="w-5 h-5 text-accent" />
                </div>
                <h2 className="font-serif text-2xl font-bold text-foreground">
                  Who Should Invest
                </h2>
              </div>

              <ul className="space-y-4">
                {investorCriteria.map((criteria, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-forest mt-0.5 shrink-0" />
                    <span className="text-muted-foreground">{criteria}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 p-6 bg-primary/5 rounded-xl border border-primary/10">
                <h3 className="font-serif text-lg font-bold text-foreground mb-3">
                  Current Status
                </h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-accent" />
                    Gladstone Toll Mill fully permitted & partially equipped
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-accent" />
                    Master Purchase Agreement secured with Ocean Partners
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-accent" />
                    Projected $18M annual revenue upon commissioning
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-accent" />
                    Year 2 projections: ~$36M revenue, ~$17M net profit
                  </li>
                </ul>
              </div>
            </motion.div>

            {/* Available Documentation */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-accent" />
                </div>
                <h2 className="font-serif text-2xl font-bold text-foreground">
                  Available Documentation
                </h2>
              </div>

              <p className="text-muted-foreground mb-6">
                The following materials are available to qualified investors upon request:
              </p>

              <ul className="space-y-3 mb-8">
                {availableDocuments.map((doc, index) => (
                  <li key={index} className="flex items-center gap-3 p-3 bg-secondary/50 rounded-lg">
                    <FileText className="w-4 h-4 text-accent shrink-0" />
                    <span className="text-foreground text-sm">{doc}</span>
                  </li>
                ))}
              </ul>

              <Button asChild variant="gold" size="lg" className="w-full">
                <Link to="/contact" className="flex items-center justify-center gap-2">
                  Request Investment Documents
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 bg-secondary/30" id="faq">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Common questions from investors about Gold Fund I.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="max-w-3xl mx-auto"
          >
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq) => (
                <AccordionItem key={faq.id} value={faq.id} className="bg-card rounded-lg mb-3 border border-border px-6">
                  <AccordionTrigger className="text-left font-semibold text-foreground hover:text-accent py-5">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-primary">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto"
          >
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary-foreground mb-6">
              Ready to Learn More?
            </h2>
            <p className="text-lg text-primary-foreground/80 mb-8">
              Contact Andrew Ferguson, CEO, to discuss investment opportunities 
              and request detailed documentation.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild variant="gold" size="lg">
                <a href="tel:509-902-4623" className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  509-902-4623
                </a>
              </Button>
              <Button asChild variant="outline-light" size="lg">
                <Link to="/contact">Send a Message</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default ForInvestors;
