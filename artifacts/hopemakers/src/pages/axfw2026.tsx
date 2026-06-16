import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import axfwImg from "@/assets/images/axfw-hero.png";

export function Axfw2026() {
  return (
    <div className="bg-background pt-32 pb-24">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h1 className="font-serif text-5xl md:text-7xl text-primary mb-6">
            AXFW <span className="italic text-secondary">2026</span>
          </h1>
          <p className="text-xl md:text-2xl text-foreground/80 font-light max-w-3xl mx-auto">
            Abuja Xtra Fashion Week: The Eco Luxury Edition
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full aspect-[21/9] mb-32 relative overflow-hidden"
        >
          <img src={axfwImg} alt="AXFW 2026 Event Venue" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-primary/20 mix-blend-multiply" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <span className="text-primary tracking-[0.2em] uppercase text-sm font-bold">The Theme</span>
            <h2 className="font-serif text-4xl md:text-5xl text-primary leading-tight">
              Green Runway Abuja
            </h2>
            <div className="space-y-6 text-foreground/80 font-light text-lg">
              <p>
                The maiden 2026 edition of AXFW celebrates sustainable fashion under the concept of "Eco Luxury." We are redefining what it means to be high-end.
              </p>
              <p>
                Expect collections crafted from organic textiles, zero-waste patterns, upcycled vintage pieces, and traditional Nigerian dyeing techniques brought into the modern era.
              </p>
            </div>
            <Link href="/register">
              <Button className="rounded-none bg-primary text-background hover:bg-secondary hover:text-primary px-8 py-6 uppercase tracking-widest">
                Reserve Your Seat
              </Button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card p-12 border border-card-border"
          >
            <h3 className="font-serif text-3xl text-primary mb-8">Event Details</h3>
            <ul className="space-y-6">
              <li className="flex gap-4 border-b border-border pb-6">
                <span className="w-24 text-sm font-bold tracking-widest text-primary/60 uppercase">When</span>
                <span className="text-lg text-foreground">March 12 - 15, 2026</span>
              </li>
              <li className="flex gap-4 border-b border-border pb-6">
                <span className="w-24 text-sm font-bold tracking-widest text-primary/60 uppercase">Where</span>
                <span className="text-lg text-foreground">The Green Atrium, Central Business District, Abuja, Nigeria</span>
              </li>
              <li className="flex gap-4 border-b border-border pb-6">
                <span className="w-24 text-sm font-bold tracking-widest text-primary/60 uppercase">What</span>
                <span className="text-lg text-foreground">Runway Shows, Sustainability Panels, Artisan Exhibitions, Networking Mixers</span>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
