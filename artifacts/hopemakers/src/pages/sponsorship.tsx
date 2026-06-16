import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Crown, Zap, Leaf, Users, Globe, TrendingUp, ArrowRight } from "lucide-react";

const tiers = [
  {
    icon: Crown,
    name: "Green Patron",
    badge: "Platinum — Premier Partnership",
    borderColor: "border-secondary",
    iconBg: "bg-secondary/10",
    iconColor: "text-secondary",
    highlight: true,
    description:
      "The most prestigious partnership at AXFW 2026. As headline sponsor, your brand becomes synonymous with the event itself — placing you at the absolute forefront of sustainable African fashion.",
    benefits: [
      "Exclusive naming rights to a major runway event or panel",
      "Logo prominence across ALL physical and digital collateral",
      "2 reserved VIP tables (10 guests) at the Grand Runway Show",
      "10 delegates for the Hope Makers Summit",
      "Dedicated exhibition booth in prime location",
      "Speaking opportunity at the Summit",
      "Post-event lookbook feature (double-page spread)",
      "Logo on press kit and media release",
      "Social media spotlight campaign (3 posts minimum)",
    ],
    cta: "Enquire as Green Patron",
  },
  {
    icon: Zap,
    name: "Eco Champion",
    badge: "Gold — Strategic Partnership",
    borderColor: "border-foreground/20",
    iconBg: "bg-primary/8",
    iconColor: "text-primary",
    highlight: false,
    description:
      "A powerful presence at AXFW 2026 with strong brand visibility across the event, media coverage, and digital channels — ideal for organizations committed to sustainability leadership.",
    benefits: [
      "Logo on all major event materials and stage backdrops",
      "6 summit delegate passes",
      "Dedicated exhibition space with branded setup",
      "Social media mentions and story features",
      "Inclusion in official AXFW 2026 media kit",
      "VIP seating block at the Grand Runway Show",
      "Post-event newsletter feature",
    ],
    cta: "Enquire as Eco Champion",
  },
  {
    icon: Leaf,
    name: "Sustainability Partner",
    badge: "Silver — Community Partnership",
    borderColor: "border-foreground/20",
    iconBg: "bg-primary/8",
    iconColor: "text-primary",
    highlight: false,
    description:
      "The ideal entry point for purpose-driven organizations — aligning your brand with the AXFW sustainability narrative and gaining meaningful exposure to our curated audience.",
    benefits: [
      "Logo on AXFW 2026 website and event program",
      "3 summit delegate passes",
      "Recognition in HopeMakers Network newsletter",
      "Social media mention on event launch day",
      "Post-event thank-you feature across channels",
    ],
    cta: "Enquire as Sustainability Partner",
  },
];

const stats = [
  { value: "5,000+", label: "Expected Attendees" },
  { value: "150+", label: "Brands & Exhibitors" },
  { value: "100+", label: "Designers & Models" },
  { value: "10+", label: "Media Partners" },
];

export function Sponsorship() {
  return (
    <div className="bg-background">
      {/* Hero */}
      <section className="bg-primary pt-36 pb-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-secondary text-xs tracking-[0.3em] uppercase block mb-4">Partner With Us</span>
          <h1 className="font-serif text-5xl md:text-7xl text-background mb-4">
            Sponsor AXFW 2026
          </h1>
          <p className="text-background/65 font-light max-w-2xl mx-auto text-lg">
            Be part of the most significant sustainable fashion moment in Nigerian history. Partner with AXFW 2026 and position your brand at the intersection of ethics, elegance, and African excellence.
          </p>
        </motion.div>
      </section>

      {/* Stats */}
      <section className="py-14 bg-secondary/8 border-b border-secondary/15">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="font-serif text-4xl text-primary mb-2">{s.value}</div>
                <div className="text-xs uppercase tracking-widest text-foreground/50">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sponsorship Tiers */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-primary tracking-[0.25em] uppercase text-xs font-bold mb-4 block">Partnership Tiers</span>
            <h2 className="font-serif text-4xl md:text-5xl text-primary">Choose Your Partnership Level</h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {tiers.map((tier, i) => (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className={`border-2 ${tier.borderColor} p-8 md:p-10 relative ${tier.highlight ? "bg-primary text-background" : "bg-card"}`}
              >
                {tier.highlight && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-secondary text-primary text-xs uppercase tracking-widest font-bold px-4 py-1.5">
                    Recommended
                  </div>
                )}
                <div className={`w-12 h-12 ${tier.highlight ? "bg-secondary/20" : tier.iconBg} flex items-center justify-center mb-6`}>
                  <tier.icon className={`w-6 h-6 ${tier.highlight ? "text-secondary" : tier.iconColor}`} />
                </div>
                <p className={`text-xs uppercase tracking-widest font-bold mb-2 ${tier.highlight ? "text-secondary/70" : "text-foreground/50"}`}>
                  {tier.badge}
                </p>
                <h3 className={`font-serif text-3xl mb-4 ${tier.highlight ? "text-background" : "text-primary"}`}>
                  {tier.name}
                </h3>
                <p className={`text-sm font-light leading-relaxed mb-8 ${tier.highlight ? "text-background/70" : "text-foreground/65"}`}>
                  {tier.description}
                </p>
                <ul className={`space-y-3 mb-10 text-sm ${tier.highlight ? "text-background/80" : "text-foreground/70"}`}>
                  {tier.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-3 font-light">
                      <span className={`w-1.5 h-1.5 rounded-full shrink-0 mt-1.5 ${tier.highlight ? "bg-secondary" : "bg-primary"}`} />
                      {b}
                    </li>
                  ))}
                </ul>
                <a href={`mailto:partnerships@hopemakers.org.ng?subject=${encodeURIComponent(tier.name + " Enquiry — AXFW 2026")}`}>
                  <Button
                    className={`w-full rounded-none py-6 uppercase tracking-widest text-sm ${
                      tier.highlight
                        ? "bg-secondary text-primary hover:bg-white"
                        : "bg-primary text-background hover:bg-secondary hover:text-primary"
                    }`}
                    data-testid={`sponsor-cta-${tier.name.toLowerCase().replace(/\s/g, "-")}`}
                  >
                    {tier.cta}
                  </Button>
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Sponsor */}
      <section className="py-24 bg-primary text-background">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-secondary text-xs tracking-[0.3em] uppercase block mb-4">Why Partner With Us</span>
            <h2 className="font-serif text-4xl text-background">Be on the Right Side of Fashion's Future</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { icon: Globe, t: "National & Global Reach", d: "AXFW 2026 will be covered by Nigerian and international fashion media, giving your brand visibility far beyond Abuja." },
              { icon: Users, t: "Curated Audience", d: "Our guests are designers, investors, government officials, and tastemakers — exactly the audience that drives sustainable market decisions." },
              { icon: TrendingUp, t: "Brand Alignment", d: "Associating with AXFW signals to your customers that sustainability is not a marketing strategy — it is a core value." },
            ].map(({ icon: Icon, t, d }, i) => (
              <motion.div
                key={t}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="text-center"
              >
                <Icon className="w-8 h-8 text-secondary mx-auto mb-4" />
                <h3 className="font-serif text-xl text-background mb-3">{t}</h3>
                <p className="text-background/60 text-sm font-light leading-relaxed">{d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Media Partnership */}
      <section className="py-20 bg-card border-y border-card-border">
        <div className="container mx-auto px-6 max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-3xl text-primary mb-4">Are You a Media House?</h2>
            <p className="text-foreground/65 font-light mb-8">
              AXFW 2026 offers dedicated press accreditation and media partnership packages for journalists, bloggers, photographers, and TV crews covering sustainable fashion.
            </p>
            <Link href="/press">
              <Button className="rounded-none bg-primary text-background hover:bg-secondary hover:text-primary px-10 py-5 text-sm uppercase tracking-widest inline-flex items-center gap-3">
                Apply for Press Accreditation <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Custom packages */}
      <section className="py-16 bg-background text-center">
        <div className="container mx-auto px-6">
          <p className="text-foreground/60 font-light mb-4 text-sm">
            Need a custom partnership package? We'd love to work with you.
          </p>
          <a href="mailto:partnerships@hopemakers.org.ng?subject=Custom%20Sponsorship%20Enquiry%20—%20AXFW%202026">
            <Button variant="outline" className="rounded-none border-primary text-primary hover:bg-primary hover:text-background px-10 py-4 text-sm uppercase tracking-widest">
              Discuss Custom Packages
            </Button>
          </a>
        </div>
      </section>
    </div>
  );
}
