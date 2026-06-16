import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Users, Calendar, Award, BookOpen, Heart, Star, ExternalLink } from "lucide-react";

const benefits = [
  {
    icon: Users,
    title: "Network Access",
    description:
      "Connect with hundreds of women across Nigeria and Africa who are shaping the future of sustainable fashion and creative enterprise.",
  },
  {
    icon: Calendar,
    title: "Event Invitations",
    description:
      "Receive priority invitations to HopeMakers events, galas, summits, and exclusive pre-event gatherings including AXFW 2026.",
  },
  {
    icon: Heart,
    title: "Mentorship",
    description:
      "Get matched with experienced mentors in fashion, business, and the creative industries to help you reach your professional goals.",
  },
  {
    icon: BookOpen,
    title: "Resources & Training",
    description:
      "Access a curated library of workshops, toolkits, and training materials focused on sustainable business and creative entrepreneurship.",
  },
  {
    icon: Award,
    title: "Community Recognition",
    description:
      "Be recognized and celebrated by the HopeMakers community through our annual awards and member spotlights.",
  },
  {
    icon: Star,
    title: "AXFW Insider Access",
    description:
      "Members get first access to AXFW 2026 registration, special member pricing on summit tickets, and behind-the-scenes invitations.",
  },
];

const steps = [
  {
    number: "01",
    title: "Fill the Form",
    description:
      "Complete the free registration form with your details and areas of interest. The whole process takes less than 5 minutes.",
  },
  {
    number: "02",
    title: "Get Verified",
    description:
      "Our team reviews your application and sends you a welcome email within 48 hours confirming your membership.",
  },
  {
    number: "03",
    title: "Join the Community",
    description:
      "Gain access to the HopeMakers Network member portal, WhatsApp community, and your first event invitations.",
  },
];

const faqs = [
  {
    q: "Is membership really free?",
    a: "Yes — HopeMakers Network membership is completely free. We believe no woman should be priced out of a community that is built to lift her up.",
  },
  {
    q: "Who can join HopeMakers Network?",
    a: "Our membership is open to women who are passionate about fashion, sustainability, creative entrepreneurship, or community development. You do not need to be a fashion professional — all are welcome.",
  },
  {
    q: "Will I get access to AXFW 2026?",
    a: "Members receive priority access to AXFW 2026 registration before the general public, along with exclusive member-only activities during the event.",
  },
  {
    q: "What happens after I fill the registration form?",
    a: "You will receive a welcome email within 48 hours confirming your membership, followed by an onboarding guide with details about your benefits and upcoming events.",
  },
  {
    q: "Can I cancel or pause my membership?",
    a: "Membership is fully voluntary. You may step back at any time by contacting our membership team at info@hopemakers.org.ng.",
  },
];

export function Membership() {
  return (
    <div className="bg-background">
      {/* Hero */}
      <section className="bg-primary pt-36 pb-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 bg-secondary/15 border border-secondary/30 px-5 py-2 mb-8">
            <span className="text-secondary text-xs uppercase tracking-[0.25em] font-bold">100% Free</span>
          </div>
          <h1 className="font-serif text-5xl md:text-7xl text-background mb-6">
            Join HopeMakers<br />
            <span className="italic text-secondary">Network</span>
          </h1>
          <p className="text-background/70 font-light max-w-xl mx-auto text-lg mb-12">
            Become part of a growing movement of women redefining fashion, community, and sustainable leadership across Africa.
          </p>
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSf_placeholder/viewform"
            target="_blank"
            rel="noopener noreferrer"
            data-testid="membership-register-cta"
          >
            <Button className="rounded-none bg-secondary text-primary hover:bg-white px-12 py-7 text-sm uppercase tracking-widest inline-flex items-center gap-3">
              Register Now — It's Free
              <ExternalLink className="w-4 h-4" />
            </Button>
          </a>
          <p className="text-background/35 text-xs mt-4 font-light">
            Opens external registration form in a new tab
          </p>
        </motion.div>
      </section>

      {/* Benefits */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-primary tracking-[0.25em] uppercase text-xs font-bold mb-4 block">Member Benefits</span>
            <h2 className="font-serif text-4xl md:text-5xl text-primary">What You Gain</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card border border-card-border p-8 group hover:border-secondary/30 transition-colors"
              >
                <div className="w-12 h-12 bg-primary/8 flex items-center justify-center mb-6 group-hover:bg-secondary/10 transition-colors">
                  <b.icon className="w-6 h-6 text-primary group-hover:text-secondary transition-colors" />
                </div>
                <h3 className="font-serif text-xl text-primary mb-3">{b.title}</h3>
                <p className="text-foreground/65 text-sm font-light leading-relaxed">{b.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How to Join */}
      <section className="py-24 bg-primary text-background">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-secondary text-xs tracking-[0.3em] uppercase block mb-4">Getting Started</span>
            <h2 className="font-serif text-4xl text-background">Three Simple Steps</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="text-center"
              >
                <div className="font-serif text-7xl text-secondary/25 mb-4">{step.number}</div>
                <h3 className="font-serif text-xl text-background mb-4">{step.title}</h3>
                <p className="text-background/60 font-light text-sm leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-16">
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSf_placeholder/viewform"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="rounded-none bg-secondary text-primary hover:bg-white px-12 py-6 text-sm uppercase tracking-widest inline-flex items-center gap-3">
                Start Here — Register for Free
                <ExternalLink className="w-4 h-4" />
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-primary tracking-[0.25em] uppercase text-xs font-bold mb-4 block">Questions</span>
            <h2 className="font-serif text-4xl text-primary">Frequently Asked</h2>
          </motion.div>

          <Accordion type="single" collapsible className="space-y-2">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border border-border px-6">
                <AccordionTrigger className="font-serif text-lg text-primary py-5 hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-foreground/70 font-light leading-relaxed pb-6">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </div>
  );
}
