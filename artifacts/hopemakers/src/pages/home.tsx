import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/images/hero-1.png";
import aboutImg from "@/assets/images/about-hero.png";

export function Home() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const opacity1 = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="relative h-[100dvh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <motion.div 
          className="absolute inset-0 z-0"
          style={{ y: y1, opacity: opacity1 }}
        >
          <div className="absolute inset-0 bg-primary/40 mix-blend-multiply z-10" />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-transparent to-background z-10" />
          <img 
            src={heroImg} 
            alt="Eco Luxury Fashion Runway" 
            className="w-full h-full object-cover object-center"
          />
        </motion.div>

        <div className="relative z-20 container mx-auto px-6 text-center text-background mt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <span className="text-secondary tracking-[0.3em] uppercase text-sm font-medium mb-6 block">
              HopeMakers Network Presents
            </span>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[1.1] mb-6">
              Green Runway<br />
              <span className="text-secondary italic">Abuja</span>
            </h1>
            <p className="text-xl md:text-2xl font-light tracking-wide max-w-2xl mx-auto mb-12 text-background/90">
              The Eco Luxury Edition &mdash; March 2026
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link href="/register">
                <Button size="lg" className="rounded-none bg-secondary text-primary hover:bg-white px-8 py-6 text-sm uppercase tracking-widest min-w-[200px]">
                  Attend AXFW
                </Button>
              </Link>
              <Link href="/axfw2026">
                <Button variant="outline" size="lg" className="rounded-none border-secondary text-secondary hover:bg-secondary hover:text-primary px-8 py-6 text-sm uppercase tracking-widest min-w-[200px]">
                  Explore Program
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Intro / Mission Teaser */}
      <section className="py-32 bg-background text-foreground relative z-30">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-primary tracking-[0.2em] uppercase text-sm font-bold mb-4 block">
                Our Vision
              </span>
              <h2 className="font-serif text-4xl md:text-5xl leading-tight mb-8 text-primary">
                Where environmental consciousness meets bold, vibrant energy.
              </h2>
              <p className="text-lg leading-relaxed mb-8 text-foreground/80 font-light">
                HopeMakers Network is a Nigerian cultural powerhouse driving the creative economy forward. We believe sustainable fashion isn't just a trend—it's a return to our roots, reimagined for the global stage.
              </p>
              <Link href="/about">
                <Button variant="outline" className="rounded-none border-primary text-primary hover:bg-primary hover:text-background px-8 py-6 text-sm uppercase tracking-widest">
                  Discover Our Mission
                </Button>
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="relative aspect-[4/5] bg-card"
            >
              <img src={aboutImg} alt="HopeMakers Community" className="w-full h-full object-cover" />
              <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-secondary/20 -z-10" />
              <div className="absolute -top-8 -right-8 w-32 h-32 border border-primary/20 -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Event Highlights Marquee */}
      <section className="py-24 bg-primary text-background overflow-hidden border-y border-secondary/20">
        <div className="flex whitespace-nowrap">
          <motion.div 
            animate={{ x: [0, -1000] }}
            transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
            className="flex items-center gap-12 font-serif text-4xl md:text-6xl text-secondary opacity-80"
          >
            <span>SUSTAINABLE TEXTILES</span>
            <span className="text-background/20">&bull;</span>
            <span>AFRICAN CRAFTSMANSHIP</span>
            <span className="text-background/20">&bull;</span>
            <span>ZERO WASTE</span>
            <span className="text-background/20">&bull;</span>
            <span>ECO LUXURY</span>
            <span className="text-background/20">&bull;</span>
            <span>SUSTAINABLE TEXTILES</span>
            <span className="text-background/20">&bull;</span>
            <span>AFRICAN CRAFTSMANSHIP</span>
            <span className="text-background/20">&bull;</span>
            <span>ZERO WASTE</span>
            <span className="text-background/20">&bull;</span>
            <span>ECO LUXURY</span>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
