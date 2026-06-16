import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { FileText, Download } from "lucide-react";
import aboutImg from "@/assets/images/about-hero.png";

const leadership = [
  {
    name: "Chidinma Makuochukwu",
    role: "Convener & Executive Director",
    initials: "CM",
    bio: "Visionary founder of HopeMakers Network, Chidinma has dedicated over a decade to building bridges between Nigerian creativity and global sustainable development.",
  },
  {
    name: "Adaeze Okonkwo",
    role: "Director of Creative Affairs",
    initials: "AO",
    bio: "A former creative director at leading Lagos fashion houses, Adaeze leads the curatorial vision for AXFW and the network's creative programming.",
  },
  {
    name: "Blessing Nwosu",
    role: "Head of Community & Membership",
    initials: "BN",
    bio: "With a background in social work and community development, Blessing ensures every HopeMakers member feels seen, supported, and empowered.",
  },
  {
    name: "Fatima Al-Hassan",
    role: "Chief Communications Officer",
    initials: "FA",
    bio: "Fatima brings 15 years of communications expertise, having shaped the narratives of several high-profile pan-African organizations and events.",
  },
];

const values = [
  {
    title: "Empowerment",
    description:
      "We champion women at every stage of their creative and professional journey, providing tools, networks, and platforms to help them thrive.",
  },
  {
    title: "Sustainability",
    description:
      "Environmental responsibility is not optional — it is the foundation of everything we build, from the fabrics on our runways to the way we run our events.",
  },
  {
    title: "Community",
    description:
      "HopeMakers is not just a network — it is a family. We grow together, celebrate together, and hold each other accountable to our shared vision.",
  },
  {
    title: "Innovation",
    description:
      "We embrace the intersection of heritage and technology, tradition and modernity, always searching for what comes next in African sustainable design.",
  },
];

export function About() {
  return (
    <div className="bg-background">
      {/* Hero */}
      <section className="relative h-72 md:h-96 flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={aboutImg}
            alt="About HopeMakers"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/50 to-primary/90" />
        </div>
        <div className="relative z-10 container mx-auto px-6 pb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-secondary text-xs tracking-[0.3em] uppercase block mb-3">The Organization</span>
            <h1 className="font-serif text-4xl md:text-6xl text-background">About HopeMakers Network</h1>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <span className="text-primary tracking-[0.2em] uppercase text-xs font-bold block">Our Story</span>
              <h2 className="font-serif text-4xl md:text-5xl text-primary leading-tight">
                Rooted in Community.<br />
                <span className="italic text-secondary">Driven by Purpose.</span>
              </h2>
              <div className="space-y-5 text-foreground/75 font-light leading-relaxed text-lg">
                <p>
                  HopeMakers Network was born from a conviction that Africa's creative economy is one of the most powerful forces for sustainable development in the world. Founded in Abuja by Chidinma Makuochukwu, the organization began as a small collective of women who believed fashion could be both beautiful and responsible.
                </p>
                <p>
                  Over the years, we have grown into a pan-African NGO dedicated to empowering women through creative enterprise, mentorship, and community. From startup support for emerging designers to wellness programs and cultural exchange, every initiative we undertake is guided by one question: does this make our community stronger?
                </p>
                <p>
                  Today, HopeMakers Network is proud to announce Abuja Xtra Fashion Week 2026 — AXFW — the culmination of years of advocacy, relationship-building, and a deep belief that Abuja is ready to become the premier hub of sustainable African fashion.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-2 gap-6">
                {[
                  { n: "500+", l: "Creatives Empowered" },
                  { n: "50+", l: "Community Programs" },
                  { n: "12", l: "African Countries Reached" },
                  { n: "6+", l: "Years of Impact" },
                ].map(({ n, l }) => (
                  <div key={l} className="bg-primary p-8 text-center">
                    <div className="font-serif text-4xl text-secondary mb-2">{n}</div>
                    <div className="text-xs uppercase tracking-widest text-background/65">{l}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Founder's Note */}
      <section className="py-24 bg-card border-y border-card-border">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <span className="text-primary tracking-[0.25em] uppercase text-xs font-bold mb-6 block">Founder's Note</span>
            <h2 className="font-serif text-3xl md:text-4xl text-primary mb-12">A Word from Our Convener</h2>
          </motion.div>

          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="aspect-video bg-primary relative overflow-hidden"
            >
              <iframe
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/9bZkp7q19f0?rel=0&modestbranding=1"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                title="Founder's Note"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <blockquote className="font-serif text-2xl md:text-3xl text-primary italic leading-relaxed border-l-4 border-secondary pl-8">
                "We are not just building a fashion week. We are building a legacy — one that proves that Africa's creativity, heritage, and ethics are the future of global fashion."
              </blockquote>
              <div className="pl-8">
                <p className="font-bold text-primary text-sm uppercase tracking-widest">Chidinma Makuochukwu</p>
                <p className="text-foreground/60 text-sm font-light">Convener & Executive Director, HopeMakers Network</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-primary tracking-[0.25em] uppercase text-xs font-bold mb-4 block">Our Leadership</span>
            <h2 className="font-serif text-4xl md:text-5xl text-primary">The Minds Behind the Movement</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {leadership.map((person, i) => (
              <motion.div
                key={person.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className="group"
              >
                <div className="aspect-square bg-primary flex items-center justify-center mb-5 relative overflow-hidden">
                  <span className="font-serif text-6xl text-secondary/30">{person.initials}</span>
                  <div className="absolute inset-0 bg-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <h3 className="font-serif text-xl text-primary mb-1">{person.name}</h3>
                <p className="text-secondary text-xs uppercase tracking-widest font-bold mb-3">{person.role}</p>
                <p className="text-foreground/65 text-sm font-light leading-relaxed">{person.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Constitution Download */}
      <section className="py-20 bg-primary text-background">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <FileText className="w-12 h-12 text-secondary mx-auto mb-6" />
              <h2 className="font-serif text-3xl md:text-4xl text-background mb-4">
                The HopeMakers Network Constitution
              </h2>
              <p className="text-background/70 font-light mb-8 max-w-xl mx-auto">
                Our governing document captures the values, structure, and mission that guide everything we do. A symbol of transparency and institutional integrity.
              </p>
              <div className="inline-flex items-center gap-3 bg-secondary/10 border border-secondary/30 px-8 py-5 text-secondary cursor-default">
                <Download className="w-5 h-5" />
                <span className="text-sm uppercase tracking-widest">Download Coming Soon</span>
              </div>
              <p className="text-background/40 text-xs mt-4 font-light">
                The official constitution document will be available for download shortly.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-primary tracking-[0.25em] uppercase text-xs font-bold mb-4 block">Our Pillars</span>
            <h2 className="font-serif text-4xl md:text-5xl text-primary">What We Stand For</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="border-l-4 border-secondary pl-8 py-4"
              >
                <h3 className="font-serif text-2xl text-primary mb-3">{v.title}</h3>
                <p className="text-foreground/70 font-light leading-relaxed">{v.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
