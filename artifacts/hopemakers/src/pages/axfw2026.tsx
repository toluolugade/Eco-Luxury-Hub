import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Leaf, TrendingUp, BookOpen, Users } from "lucide-react";
import axfwImg from "@/assets/images/axfw-hero.png";
import heroImg from "@/assets/images/hero-1.png";

const objectives = [
  {
    icon: Leaf,
    title: "Eco-Innovation",
    description:
      "Spotlight designers pioneering the use of recycled, organic, or ethically sourced materials across textiles, footwear, and cosmetics — proving that luxury and responsibility are not opposites.",
  },
  {
    icon: TrendingUp,
    title: "Economic Empowerment",
    description:
      "Facilitate market access for 50+ female-led fashion and beauty brands, creating commercial pathways that sustain communities long after the runway goes dark.",
  },
  {
    icon: BookOpen,
    title: "Education & Advocacy",
    description:
      "Host the HopeMakers Network Annual Summit: Sustainable Success — bridging the gap between traditional craftsmanship, modern business, and global sustainability standards.",
  },
  {
    icon: Users,
    title: "Community Integration",
    description:
      "Recruit and professionally develop 100+ volunteers and models, embedding lasting skills and networks within the HopeMakers community.",
  },
];

export function Axfw2026() {
  return (
    <div className="bg-background">
      {/* Hero */}
      <section className="relative h-[85vh] min-h-[580px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImg} alt="AXFW 2026" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-primary/65" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary/90" />
        </div>

        <div className="relative z-10 container mx-auto px-6 text-center mt-16">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <div className="inline-flex items-center gap-2 bg-secondary/15 border border-secondary/40 px-5 py-2 mb-8">
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
              <span className="text-secondary text-xs uppercase tracking-[0.3em] font-bold">AXFW 2026 — Coming Soon</span>
            </div>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-background leading-[1.05] mb-6">
              Verdant Threads
            </h1>
            <p className="font-serif text-2xl md:text-3xl text-secondary italic mb-6">
              The Future of Conscious Couture
            </p>
            <p className="text-background/70 text-sm tracking-[0.2em] uppercase">
              Abuja Xtra Fashion Week &mdash; Abuja, Nigeria &mdash; November 2026
            </p>
          </motion.div>
        </div>
      </section>

      {/* Slogan & Tagline */}
      <section className="py-20 bg-primary border-b border-secondary/15">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-secondary/15">
            <div className="text-center py-10 md:py-0 md:pr-12">
              <p className="text-secondary text-xs tracking-[0.3em] uppercase mb-4 font-bold">Our Slogan</p>
              <p className="font-serif text-3xl md:text-4xl text-background">Style with Substance.</p>
            </div>
            <div className="text-center py-10 md:py-0 md:pl-12">
              <p className="text-secondary text-xs tracking-[0.3em] uppercase mb-4 font-bold">Our Tagline</p>
              <p className="font-serif text-3xl md:text-4xl text-background italic">Redefining Glamour<br />through Sustainability.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Block */}
      <section className="py-24 bg-primary text-background">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-secondary text-xs tracking-[0.3em] uppercase block mb-6 font-bold">Vision</span>
            <p className="font-serif text-2xl md:text-3xl text-background/90 leading-relaxed">
              To establish Abuja as the premier hub for sustainable African fashion, where ethics and elegance intersect to empower the next generation of female creators.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Block */}
      <section className="py-24 bg-secondary/8 border-y border-secondary/20">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-primary text-xs tracking-[0.3em] uppercase block mb-6 font-bold">Mission</span>
            <p className="font-serif text-2xl md:text-3xl text-primary leading-relaxed">
              To provide a world-class stage for designers, artisans, and innovators to showcase eco-friendly collections that celebrate Nigerian heritage while protecting our global future.
            </p>
          </motion.div>
        </div>
      </section>

      {/* The Concept */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-primary tracking-[0.25em] uppercase text-xs font-bold mb-4 block">The Concept</span>
              <h2 className="font-serif text-4xl md:text-5xl text-primary leading-tight mb-8">
                What Makes AXFW<br />
                <span className="italic text-secondary">Truly Different</span>
              </h2>
              <div className="space-y-5 text-foreground/75 font-light leading-relaxed text-lg">
                <p>
                  "Verdant Threads" is not a theme — it is a declaration. AXFW 2026 is built on the belief that the most beautiful fashion is fashion that does not harm the world that inspires it. Every designer, every collection, every thread on our runway will tell a story of environmental responsibility and cultural pride.
                </p>
                <p>
                  We celebrate Nigerian heritage — Aso-Oke weaving, natural Adire dyeing, Kente-inspired geometry, and handcrafted beadwork — not as nostalgia, but as the sophisticated, living tradition it is. The future of luxury is rooted in what our ancestors already knew.
                </p>
                <p>
                  AXFW is where eco-innovation meets elegance. Where zero-waste cutting becomes art. Where recycled fabric becomes couture. And where Abuja becomes the city that changed what African fashion means to the world.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="aspect-[3/4] overflow-hidden"
            >
              <img
                src={axfwImg}
                alt="AXFW 2026 Concept"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Green Badge */}
      <section className="py-24 bg-card border-y border-card-border">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="flex justify-center"
            >
              <div className="relative">
                <div
                  className="w-64 h-64 rounded-full border-4 border-secondary flex flex-col items-center justify-center text-center p-8"
                  style={{ background: "radial-gradient(circle, hsl(142 40% 20%) 0%, hsl(142 50% 12%) 100%)" }}
                >
                  <div className="w-10 h-10 mb-3 flex items-center justify-center">
                    <Leaf className="w-8 h-8 text-secondary" />
                  </div>
                  <p className="font-serif text-secondary text-sm leading-tight mb-1">AXFW</p>
                  <p className="font-bold text-secondary text-xs tracking-widest uppercase">Sustainable</p>
                  <p className="font-bold text-secondary text-xs tracking-widest uppercase">Partner</p>
                  <p className="text-secondary/60 text-xs mt-2 tracking-wider">2026</p>
                </div>
                <div className="absolute inset-0 rounded-full border border-secondary/20 scale-110" />
                <div className="absolute inset-0 rounded-full border border-secondary/10 scale-125" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-primary tracking-[0.25em] uppercase text-xs font-bold mb-4 block">The Green Badge Program</span>
              <h2 className="font-serif text-4xl text-primary mb-6">
                The AXFW Sustainable Partner Badge
              </h2>
              <p className="text-foreground/75 font-light leading-relaxed mb-6 text-lg">
                Accepted designers and brands receive the official "AXFW Sustainable Partner" digital badge — a mark of verified eco-integrity that can be displayed proudly on social media, websites, and marketing materials.
              </p>
              <div className="space-y-4 mb-8">
                <h3 className="font-serif text-lg text-primary">Sustainability Criteria</h3>
                <p className="text-foreground/70 font-light text-sm leading-relaxed">
                  To qualify for the Green Badge, every designer must submit a "Sustainability Statement" explaining why their collection is green. Examples include:
                </p>
                <ul className="space-y-2">
                  {[
                    "Use of upcycled or deadstock fabrics",
                    "Zero-waste cutting and pattern making",
                    "Natural or low-impact dyeing processes",
                    "Ethically sourced materials with supplier transparency",
                    "Biodegradable or compostable packaging",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-foreground/70 text-sm font-light">
                      <Leaf className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <Link href="/register">
                <Button className="rounded-none bg-primary text-background hover:bg-secondary hover:text-primary px-8 py-5 text-sm uppercase tracking-widest">
                  Apply for the Green Badge
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Strategic Objectives */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-primary tracking-[0.25em] uppercase text-xs font-bold mb-4 block">Strategy</span>
            <h2 className="font-serif text-4xl md:text-5xl text-primary">Four Pillars of AXFW 2026</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {objectives.map((obj, i) => (
              <motion.div
                key={obj.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="flex gap-6 p-8 border border-border group hover:border-secondary/30 transition-colors"
              >
                <div className="w-12 h-12 bg-primary/8 flex items-center justify-center shrink-0 group-hover:bg-secondary/10 transition-colors">
                  <obj.icon className="w-6 h-6 text-primary group-hover:text-secondary transition-colors" />
                </div>
                <div>
                  <h3 className="font-serif text-xl text-primary mb-3">{obj.title}</h3>
                  <p className="text-foreground/70 font-light text-sm leading-relaxed">{obj.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTAs */}
      <section className="py-20 bg-primary text-center">
        <div className="container mx-auto px-6">
          <h2 className="font-serif text-3xl md:text-4xl text-background mb-8">
            Ready to be Part of the Movement?
          </h2>
          <div className="flex flex-col sm:flex-row gap-5 justify-center">
            <Link href="/register">
              <Button className="rounded-none bg-secondary text-primary hover:bg-white px-10 py-6 text-sm uppercase tracking-widest">
                Register for AXFW 2026
              </Button>
            </Link>
            <Link href="/sponsorship">
              <Button variant="outline" className="rounded-none border-background/40 text-background hover:bg-background hover:text-primary px-10 py-6 text-sm uppercase tracking-widest">
                Become a Sponsor
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
