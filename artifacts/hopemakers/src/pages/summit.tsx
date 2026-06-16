import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Mic, Users, Lightbulb, Award, ArrowRight } from "lucide-react";

const highlights = [
  {
    icon: Mic,
    title: "Keynote Speeches",
    description:
      "Commanding addresses from leaders at the forefront of sustainable fashion, creative industry policy, and African economic development — setting the intellectual tone for AXFW 2026.",
  },
  {
    icon: Users,
    title: "Panel Discussions with Government Officials",
    description:
      "High-level conversations between industry innovators and government representatives exploring how policy can accelerate ethical fashion and empower female-led businesses.",
  },
  {
    icon: Lightbulb,
    title: "Pitch to the Network",
    description:
      "Young designers and entrepreneurs present their sustainable concepts to a panel of investors, buyers, and seasoned mentors — with grants and mentorship packages up for grabs.",
  },
  {
    icon: Award,
    title: "Awards to Sustainable Leaders",
    description:
      "Recognition of outstanding brands, organizations, and individuals whose work is actively advancing eco-friendly fashion across Nigeria and Africa.",
  },
];

const audiences = [
  "Fashion Designers & Brands",
  "Investors & Buyers",
  "Government Officials",
  "Media & Journalists",
  "NGOs & Development Organizations",
  "Academics & Researchers",
];

export function Summit() {
  return (
    <div className="bg-background">
      {/* Hero */}
      <section className="bg-primary pt-36 pb-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 bg-secondary/15 border border-secondary/40 px-5 py-2 mb-8">
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
            <span className="text-secondary text-xs uppercase tracking-[0.3em] font-bold">Coming Soon</span>
          </div>
          <span className="text-secondary text-xs tracking-[0.3em] uppercase block mb-4">Day One of AXFW 2026</span>
          <h1 className="font-serif text-4xl md:text-6xl text-background mb-4 max-w-3xl mx-auto leading-tight">
            The Hope Makers Summit:<br />
            <span className="italic">Sustainable Success</span>
          </h1>
        </motion.div>
      </section>

      {/* Focus Statement */}
      <section className="py-20 bg-secondary/8 border-b border-secondary/15">
        <div className="container mx-auto px-6 max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-primary text-xs tracking-[0.25em] uppercase font-bold block mb-6">Summit Focus</span>
            <p className="font-serif text-2xl md:text-3xl text-primary leading-relaxed">
              Bridging the gap between <span className="italic text-secondary">"Green Design"</span> and <span className="italic text-secondary">"Profitability"</span> — proving that what is good for the earth is also good for business.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-primary tracking-[0.25em] uppercase text-xs font-bold mb-4 block">Programme Highlights</span>
            <h2 className="font-serif text-4xl md:text-5xl text-primary">What to Expect</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {highlights.map((h, i) => (
              <motion.div
                key={h.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="flex gap-6 p-8 border border-border group hover:border-secondary/30 transition-colors"
              >
                <div className="w-14 h-14 bg-primary flex items-center justify-center shrink-0 group-hover:bg-secondary/10 transition-colors">
                  <h.icon className="w-7 h-7 text-secondary" />
                </div>
                <div>
                  <h3 className="font-serif text-xl text-primary mb-3">{h.title}</h3>
                  <p className="text-foreground/70 font-light text-sm leading-relaxed">{h.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Who Should Attend */}
      <section className="py-20 bg-primary text-background">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-4xl text-background mb-4">Who Should Attend</h2>
            <p className="text-background/60 font-light max-w-xl mx-auto">
              The Summit is an invitation-open forum for all stakeholders in the sustainable fashion ecosystem.
            </p>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
            {audiences.map((a, i) => (
              <motion.div
                key={a}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="border border-background/15 p-5 text-center"
              >
                <span className="text-sm text-background/75 font-light">{a}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Apply to Speak */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-primary tracking-[0.25em] uppercase text-xs font-bold mb-4 block">Speaking Opportunities</span>
            <h2 className="font-serif text-4xl text-primary mb-4">Apply to Speak at the Summit</h2>
            <p className="text-foreground/65 font-light max-w-lg mx-auto">
              Do you have a compelling story or expertise to share about sustainable fashion, green design, or the creative economy? We want to hear from you.
            </p>
          </motion.div>

          <div className="bg-card border border-card-border p-8 md:p-12 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-primary/60">Full Name</label>
                <input
                  type="text"
                  className="w-full border-t-0 border-x-0 border-b border-primary/25 bg-transparent px-0 py-2 text-sm focus:outline-none focus:border-primary"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-primary/60">Organization</label>
                <input
                  type="text"
                  className="w-full border-t-0 border-x-0 border-b border-primary/25 bg-transparent px-0 py-2 text-sm focus:outline-none focus:border-primary"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-primary/60">Proposed Topic</label>
              <input
                type="text"
                className="w-full border-t-0 border-x-0 border-b border-primary/25 bg-transparent px-0 py-2 text-sm focus:outline-none focus:border-primary"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-primary/60">Your Website or Portfolio Link</label>
              <input
                type="url"
                placeholder="https://..."
                className="w-full border-t-0 border-x-0 border-b border-primary/25 bg-transparent px-0 py-2 text-sm focus:outline-none focus:border-primary"
              />
            </div>
            <Button className="w-full rounded-none bg-primary text-background hover:bg-secondary hover:text-primary py-6 uppercase tracking-widest text-sm" data-testid="summit-speak-submit">
              Submit Speaking Application
            </Button>
          </div>
        </div>
      </section>

      {/* CTAs */}
      <section className="py-16 bg-secondary/8 border-t border-secondary/15 text-center">
        <div className="container mx-auto px-6 flex flex-col sm:flex-row gap-5 justify-center">
          <Link href="/register">
            <Button className="rounded-none bg-primary text-background hover:bg-secondary hover:text-primary px-10 py-5 text-sm uppercase tracking-widest inline-flex items-center gap-3">
              Register to Attend <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
          <Link href="/sponsorship">
            <Button variant="outline" className="rounded-none border-primary text-primary hover:bg-primary hover:text-background px-10 py-5 text-sm uppercase tracking-widest">
              Sponsor the Summit
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
