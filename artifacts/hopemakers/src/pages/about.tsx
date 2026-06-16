import { motion } from "framer-motion";
import aboutImg from "@/assets/images/about-hero.png";

export function About() {
  return (
    <div className="bg-background pt-32 pb-24">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center mb-24"
        >
          <span className="text-primary tracking-[0.2em] uppercase text-sm font-bold mb-6 block">
            About HopeMakers
          </span>
          <h1 className="font-serif text-5xl md:text-7xl text-primary mb-8 leading-tight">
            Rooted in <span className="italic text-secondary">Community</span>.<br />
            Driven by <span className="italic text-secondary">Culture</span>.
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-32 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="aspect-[4/3]"
          >
            <img src={aboutImg} alt="HopeMakers Community" className="w-full h-full object-cover shadow-2xl" />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <h2 className="font-serif text-3xl text-primary">Our History</h2>
            <div className="space-y-6 text-foreground/80 font-light leading-relaxed text-lg">
              <p>
                Founded in 2020, HopeMakers Network began as a small collective of artists and organizers in Abuja, united by a single belief: that Nigeria's creative economy holds the key to sustainable development and social impact.
              </p>
              <p>
                We saw incredible talent overlooked, and traditional crafts dying out in the face of fast fashion. HopeMakers was created to bridge the gap between grassroots creativity and global luxury, proving that ethical practices and high-end design are not mutually exclusive.
              </p>
              <p>
                Today, we are a pan-African NGO empowering hundreds of creators, hosting exhibitions, and leading the conversation on sustainable practices across the continent.
              </p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-primary text-background p-16 md:p-24 text-center mb-32"
        >
          <h2 className="font-serif text-4xl mb-16 text-secondary">Our Impact</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <div className="text-5xl font-serif mb-4">500+</div>
              <div className="text-sm tracking-widest uppercase text-background/80">Creatives Empowered</div>
            </div>
            <div>
              <div className="text-5xl font-serif mb-4">50+</div>
              <div className="text-sm tracking-widest uppercase text-background/80">Community Programs</div>
            </div>
            <div>
              <div className="text-5xl font-serif mb-4">12</div>
              <div className="text-sm tracking-widest uppercase text-background/80">African Countries Reached</div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
