import { Layout } from "@/components/layout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Phone, Mail, MapPin, Linkedin, Building } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast.success("Thank you for your message. We'll be in touch soon.");
    setIsSubmitting(false);
    (e.target as HTMLFormElement).reset();
  };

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
              Get in Touch
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
              Let's Start a Conversation
            </h1>
            <p className="text-xl text-primary-foreground/80">
              Reach out to discuss investment opportunities in Gold Fund I.
            </p>
          </motion.div>
        </div>
      </section>
      
      {/* Contact Form Section */}
      <section className="py-20 bg-background">
        <div className="section-container">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Info - Left Column */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-1"
            >
              <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
                Contact Information
              </h2>
              
              <div className="space-y-6">
                <div>
                  <p className="font-semibold text-foreground mb-1">Andrew Ferguson, CEO</p>
                  <p className="text-muted-foreground">Breakthrough Management, LLC</p>
                </div>
                
                <div className="space-y-3">
                  <a
                    href="tel:509-902-4623"
                    className="flex items-center gap-3 text-muted-foreground hover:text-accent transition-colors"
                  >
                    <Phone className="w-5 h-5 text-accent" />
                    <span>509-902-4623</span>
                  </a>
                  <a
                    href="mailto:andrew@breakthroughmanagementllc.com"
                    className="flex items-center gap-3 text-muted-foreground hover:text-accent transition-colors"
                  >
                    <Mail className="w-5 h-5 text-accent" />
                    <span>andrew@breakthroughmanagementllc.com</span>
                  </a>
                </div>
                
                <div className="pt-4">
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors"
                  >
                    <Linkedin className="w-5 h-5" />
                    <span>Connect on LinkedIn</span>
                  </a>
                </div>
              </div>
              
              {/* Office Info */}
              <div className="mt-10 p-6 bg-secondary/50 rounded-xl">
                <div className="flex items-start gap-3 mb-4">
                  <Building className="w-5 h-5 text-accent mt-1" />
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-foreground mb-1">
                      Yakima, WA Office
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Headquarters & Management
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-accent mt-1" />
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Breakthrough Management operates with a distributed model. 
                    Our management team works from Yakima, WA headquarters and 
                    on-site with portfolio companies in Colorado.
                  </p>
                </div>
              </div>
            </motion.div>
            
            {/* Contact Form - Right Column */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-2"
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name *</Label>
                    <Input id="name" name="name" required placeholder="Your full name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input id="email" name="email" type="email" required placeholder="you@example.com" />
                  </div>
                </div>
                
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input id="phone" name="phone" type="tel" placeholder="(555) 123-4567" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="company">Company/Organization</Label>
                    <Input id="company" name="company" placeholder="Your company name" />
                  </div>
                </div>
                
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="investor-type">Investor Type</Label>
                    <Select name="investor-type">
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="individual">Individual</SelectItem>
                        <SelectItem value="family-office">Family Office</SelectItem>
                        <SelectItem value="institution">Institution</SelectItem>
                        <SelectItem value="strategic">Strategic Partner</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="interest">Interest Area</Label>
                    <Select name="interest">
                      <SelectTrigger>
                        <SelectValue placeholder="Select interest" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="gold-fund">Gold Fund I</SelectItem>
                        <SelectItem value="portfolio">Portfolio Companies</SelectItem>
                        <SelectItem value="general">General Inquiry</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="message">Message *</Label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    placeholder="Tell us about your investment interests..."
                    rows={5}
                  />
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="accredited" name="accredited" />
                    <Label htmlFor="accredited" className="text-sm font-normal">
                      I am an accredited investor
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="updates" name="updates" />
                    <Label htmlFor="updates" className="text-sm font-normal">
                      I would like to receive updates about Breakthrough Management
                    </Label>
                  </div>
                </div>
                
                <div className="pt-4">
                  <Button type="submit" variant="gold" size="lg" disabled={isSubmitting}>
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </Button>
                  <p className="mt-4 text-sm text-muted-foreground">
                    We respect your privacy. Your information will never be shared.
                  </p>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
