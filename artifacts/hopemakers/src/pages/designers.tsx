import { motion } from "framer-motion";
import designer1 from "@/assets/images/designer-1.png";
import designer2 from "@/assets/images/designer-2.png";
import designer3 from "@/assets/images/designer-3.png";
import designer4 from "@/assets/images/designer-4.png";
import designer5 from "@/assets/images/designer-5.png";
import designer6 from "@/assets/images/designer-6.png";
import { Leaf } from "lucide-react";

const designers = [
  {
    id: "chioma-adebayo",
    name: "Chioma Adebayo",
    brand: "Osun Threads",
    location: "Osogbo, Osun State",
    collection: "Earthen Rivers",
    image: designer1,
    bio: "Pioneering the use of organic cotton and natural dyes sourced from the Osun river region, Chioma's avant-garde silhouettes challenge every assumption about eco-fashion. Her work is meditative, rooted, and unmistakably Nigerian.",
    ethos: "Zero Waste & Natural Dyes",
    statement: "Every piece is dyed with plants harvested within 10km of my studio. Zero chemical waste enters the Osun river from my process.",
  },
  {
    id: "adaeze-nwachukwu",
    name: "Adaeze Nwachukwu",
    brand: "Verdant Grace",
    location: "Lagos, Lagos State",
    collection: "Silk of the Earth",
    image: designer2,
    bio: "Adaeze constructs fluid, feminine luxury womenswear using GOTS-certified organic silk and deadstock fabrics from Lagos markets. Her collections are whisper-soft and environmentally fierce.",
    ethos: "Certified Organic & Deadstock",
    statement: "My fabrics are either GOTS-certified or rescued from the waste stream. Beauty should never cost the earth.",
  },
  {
    id: "zainab-okoro",
    name: "Zainab Okoro",
    brand: "Zai Earth",
    location: "Kano, Kano State",
    collection: "Woven Futures",
    image: designer3,
    bio: "Fusing traditional Aso-Oke weaving techniques with modern minimalist cuts, Zainab empowers local artisans in Kano while producing breathtaking eco-couture for the international stage.",
    ethos: "Heritage Craft Preservation",
    statement: "When I employ an Aso-Oke weaver, I preserve a tradition and sustain a family. That is sustainability in its truest form.",
  },
  {
    id: "fatima-ibrahim",
    name: "Fatima Ibrahim",
    brand: "Sahel Stitch",
    location: "Maiduguri, Borno State",
    collection: "Desert Bloom",
    image: designer4,
    bio: "Drawing from the Sahelian landscape, Fatima creates structured, architectural pieces from hand-loomed fabrics and repurposed leather offcuts. Her work tells the story of resilience and beauty in arid lands.",
    ethos: "Upcycled & Hand-loomed",
    statement: "My community taught me that nothing is waste. Every offcut is an opportunity. Every imperfection is a signature.",
  },
  {
    id: "amaka-nwosu",
    name: "Amaka Nwosu",
    brand: "Ancestral Green",
    location: "Enugu, Enugu State",
    collection: "Verdant Lineage",
    image: designer5,
    bio: "Amaka's label is a love letter to Igbo textile traditions. Using handmade Akwete cloth and plant-based dyes passed down through her grandmother's lineage, she creates heirloom pieces built to outlast trends.",
    ethos: "Heritage Materials & Heirloom Design",
    statement: "My grandmother's loom never produced waste. I have followed her example. Every Akwete thread is hand-spun and every dye is harvested at dawn.",
  },
  {
    id: "blessing-okafor",
    name: "Blessing Okafor",
    brand: "EcoForm Studio",
    location: "Port Harcourt, Rivers State",
    collection: "Mangrove",
    image: designer6,
    bio: "Inspired by the mangrove ecosystems of the Niger Delta, Blessing works exclusively with plant-based biofabrics and 3D-constructed zero-waste patterns. Her debut collection, Mangrove, is a structural marvel.",
    ethos: "Bio-Fabrics & Zero-Waste Pattern",
    statement: "The Niger Delta is the most biodiverse region in Africa. My fashion is my activism — every stitch is a commitment to its survival.",
  },
];

export function Designers() {
  return (
    <div className="bg-background">
      {/* Hero */}
      <section className="bg-primary pt-36 pb-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-secondary text-xs tracking-[0.3em] uppercase block mb-4">Featured Visionaries</span>
          <h1 className="font-serif text-5xl md:text-7xl text-background mb-4">
            The Designers of <span className="italic">AXFW</span>
          </h1>
          <p className="text-background/65 font-light max-w-2xl mx-auto text-lg">
            Six extraordinary Nigerian designers carrying the future of sustainable fashion on their shoulders — and in their hands.
          </p>
        </motion.div>
      </section>

      {/* Sustainability note */}
      <section className="py-8 bg-secondary/8 border-b border-secondary/20">
        <div className="container mx-auto px-6 text-center">
          <p className="text-sm text-foreground/60 font-light flex items-center justify-center gap-2">
            <Leaf className="w-4 h-4 text-primary" />
            All featured designers have submitted a verified Sustainability Statement to receive the AXFW Sustainable Partner designation.
            <Leaf className="w-4 h-4 text-primary" />
          </p>
        </div>
      </section>

      {/* Designer Grid */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
            {designers.map((designer, index) => (
              <motion.div
                key={designer.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: (index % 3) * 0.12 }}
                className="group"
                data-testid={`designer-card-${designer.id}`}
              >
                <div className="relative aspect-[3/4] mb-6 overflow-hidden">
                  <img
                    src={designer.image}
                    alt={designer.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                    <p className="text-background/80 text-xs font-light leading-relaxed italic">
                      "{designer.statement}"
                    </p>
                  </div>
                  <div className="absolute top-4 left-4">
                    <div className="bg-primary/80 border border-secondary/30 px-3 py-1 flex items-center gap-1.5">
                      <Leaf className="w-3 h-3 text-secondary" />
                      <span className="text-[10px] text-secondary uppercase tracking-widest">AXFW Partner</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-start border-b border-border pb-4">
                    <div>
                      <h3 className="font-serif text-2xl text-primary">{designer.name}</h3>
                      <p className="text-secondary font-bold tracking-wider uppercase text-xs mt-1">{designer.brand}</p>
                      <p className="text-foreground/50 text-xs font-light mt-1">{designer.location}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-foreground/40 uppercase tracking-widest">Collection</p>
                      <p className="font-serif text-sm text-primary mt-1 italic">{designer.collection}</p>
                    </div>
                  </div>

                  <p className="text-foreground/70 font-light text-sm leading-relaxed">{designer.bio}</p>

                  <div className="flex items-center gap-2 pt-2">
                    <Leaf className="w-3.5 h-3.5 text-secondary shrink-0" />
                    <span className="text-xs text-secondary uppercase tracking-widest">{designer.ethos}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-background/65 font-light mb-6">Are you a sustainable fashion designer?</p>
          <h2 className="font-serif text-3xl text-background mb-8">
            Apply to Join the AXFW 2026 Runway
          </h2>
          <a href="/register">
            <button className="rounded-none bg-secondary text-primary hover:bg-white px-10 py-5 text-sm uppercase tracking-widest transition-colors">
              Apply as a Designer
            </button>
          </a>
        </motion.div>
      </section>
    </div>
  );
}
