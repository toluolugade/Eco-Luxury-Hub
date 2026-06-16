import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Rocket, Heart, Globe, ArrowRight } from "lucide-react";

const pillars = [
  {
    icon: Rocket,
    title: "Startup Support",
    subtitle: "Launching Creative Enterprises",
    description:
      "HopeMakers Network provides direct support to community members launching fashion and creative businesses. From business model development to brand strategy and access to funding networks, we help women build ventures that last.",
    highlights: ["Business mentoring sessions", "Access to micro-grant opportunities", "Brand development workshops", "Market linkage programs"],
    stat: "50+",
    statLabel: "Businesses Supported",
  },
  {
    icon: Heart,
    title: "Mentorship Programs",
    subtitle: "One-on-One Growth Pathways",
    description:
      "Our mentorship programs connect aspiring designers and entrepreneurs with seasoned industry veterans. Each mentee is matched with a mentor based on their specific goals, creating meaningful, lasting professional relationships.",
    highlights: ["Matched mentorship pairing", "Monthly strategy sessions", "Portfolio and collection reviews", "Industry introduction events"],
    stat: "200+",
    statLabel: "Mentees Enrolled",
  },
  {
    icon: Globe,
    title: "Summer Doha Trip",
    subtitle: "August 2026 — Cultural Exchange",
    description:
      "A curated cultural and professional exchange trip to Doha, Qatar for selected HopeMakers Network members. Participants will visit leading sustainable fashion institutions, attend industry forums, and represent African creative excellence on a global stage.",
    highlights: ["Selected via competitive application", "Guided sustainability tours", "International fashion forums", "Cultural exchange program"],
    stat: "Aug 2026",
    statLabel: "Departure",
    comingSoon: true,
  },
];

const testimonials = [
  {
    quote:
      "HopeMakers Network gave me more than a grant — they gave me confidence. My brand, Aso Heritage, went from a side hustle to a full-time business because of the mentorship I received here.",
    name: "Amara Uzor",
    role: "Fashion Designer, Aso Heritage — Abuja",
  },
  {
    quote:
      "The startup support program helped me understand the business side of design. I used to think sustainability was expensive. Now I know it's an investment — and my customers love it.",
    name: "Ngozi Chukwu",
    role: "Founder, EarthWeave Collections — Lagos",
  },
];

export function Impact() {
  return (
    <div className="bg-background">
      {/* Hero */}
      <section className="bg-primary pt-36 pb-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-secondary text-xs tracking-[0.3em] uppercase block mb-4">What We Do</span>
          <h1 className="font-serif text-5xl md:text-7xl text-background mb-4">Our Impact</h1>
          <p className="text-background/65 font-light max-w-xl mx-auto text-lg">
            Three pillars of community transformation — driving economic, creative, and cultural empowerment.
          </p>
        </motion.div>
      </section>

      {/* Pillars */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 space-y-20">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7 }}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? "lg:flex-row-reverse" : ""}`}
            >
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 bg-primary flex items-center justify-center">
                    <pillar.icon className="w-7 h-7 text-secondary" />
                  </div>
                  {pillar.comingSoon && (
                    <div className="inline-flex items-center gap-2 bg-secondary/15 border border-secondary/30 px-4 py-2">
                      <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                      <span className="text-xs uppercase tracking-widest text-primary font-bold">Coming Soon</span>
                    </div>
                  )}
                </div>
                <p className="text-secondary text-xs uppercase tracking-[0.25em] mb-2 font-bold">{pillar.subtitle}</p>
                <h2 className="font-serif text-4xl text-primary mb-6">{pillar.title}</h2>
                <p className="text-foreground/75 font-light leading-relaxed text-lg mb-8">
                  {pillar.description}
                </p>
                <ul className="space-y-3">
                  {pillar.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-3 text-foreground/70 text-sm font-light">
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>

              <div className={`bg-primary p-12 text-center ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                <div className="font-serif text-7xl text-secondary mb-3">{pillar.stat}</div>
                <div className="text-xs uppercase tracking-[0.25em] text-background/60">{pillar.statLabel}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* AXFW Goals */}
      <section className="py-20 bg-primary text-background">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-secondary text-xs tracking-[0.3em] uppercase block mb-4">AXFW 2026 Goals</span>
            <h2 className="font-serif text-4xl text-background">Amplifying Impact Through Fashion</h2>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { n: "50+", l: "Female-led Brands with Market Access" },
              { n: "100+", l: "Volunteers & Models Trained" },
              { n: "4", l: "Strategic Objectives" },
              { n: "5000+", l: "Expected Attendees" },
            ].map(({ n, l }, i) => (
              <motion.div
                key={l}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center border border-background/10 p-8"
              >
                <div className="font-serif text-5xl text-secondary mb-3">{n}</div>
                <div className="text-xs uppercase tracking-widest text-background/55 leading-relaxed">{l}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-primary tracking-[0.25em] uppercase text-xs font-bold mb-4 block">Community Voices</span>
            <h2 className="font-serif text-4xl text-primary">Heard from Our Members</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="bg-card border border-card-border p-10"
              >
                <div className="font-serif text-5xl text-secondary/30 leading-none mb-4">"</div>
                <p className="text-foreground/80 font-light leading-relaxed italic text-lg mb-8">
                  {t.quote}
                </p>
                <div className="border-t border-border pt-6">
                  <p className="font-bold text-primary text-sm">{t.name}</p>
                  <p className="text-foreground/55 text-xs font-light mt-1">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-secondary/10 border-t border-secondary/20 text-center">
        <Link href="/membership">
          <Button className="rounded-none bg-primary text-background hover:bg-secondary hover:text-primary px-10 py-5 text-sm uppercase tracking-widest">
            Become Part of the Impact
          </Button>
        </Link>
      </section>
    </div>
  );
}
