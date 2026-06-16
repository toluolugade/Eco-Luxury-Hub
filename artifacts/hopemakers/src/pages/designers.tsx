import { motion } from "framer-motion";
import { Link } from "wouter";
import designer1 from "@/assets/images/designer-1.png";
import designer2 from "@/assets/images/designer-2.png";
import designer3 from "@/assets/images/designer-3.png";
import designer4 from "@/assets/images/designer-4.png";

const designers = [
  {
    id: "chioma-adebayo",
    name: "Chioma Adebayo",
    brand: "Osun Threads",
    image: designer1,
    bio: "Pioneering the use of organic cotton and natural dyes sourced from the Osun river region, Chioma's avant-garde silhouettes challenge the perception of eco-fashion.",
    ethos: "Zero Waste & Natural Dyes"
  },
  {
    id: "tariq-ibrahim",
    name: "Tariq Ibrahim",
    brand: "Urban Nomad",
    image: designer2,
    bio: "Tariq constructs luxury menswear entirely from upcycled deadstock fabrics found in Lagos markets, creating sharp, structural garments with a deep history.",
    ethos: "Upcycling & Circularity"
  },
  {
    id: "zainab-okoro",
    name: "Zainab Okoro",
    brand: "Zai Earth",
    image: designer3,
    bio: "Fusing traditional Aso-Oke weaving techniques with modern minimalist cuts, Zainab empowers local artisans while producing breathtaking eco-couture.",
    ethos: "Heritage Craft Preservation"
  },
  {
    id: "emmanuel-dike",
    name: "Emmanuel Dike",
    brand: "Ember & Ash",
    image: designer4,
    bio: "Known for dramatic, sculptural pieces made from biodegradable plant-based leather alternatives. Emmanuel's work is dark, romantic, and profoundly sustainable.",
    ethos: "Bio-Materials & Innovation"
  }
];

export function Designers() {
  return (
    <div className="bg-background pt-32 pb-24">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <span className="text-primary tracking-[0.2em] uppercase text-sm font-bold mb-6 block">
            Featured Visionaries
          </span>
          <h1 className="font-serif text-5xl md:text-7xl text-primary mb-6">
            The Designers of <span className="italic text-secondary">AXFW</span>
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24">
          {designers.map((designer, index) => (
            <motion.div 
              key={designer.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[3/4] mb-8 overflow-hidden">
                <img 
                  src={designer.image} 
                  alt={designer.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                />
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-multiply" />
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-end border-b border-border pb-4">
                  <div>
                    <h3 className="font-serif text-3xl text-primary">{designer.name}</h3>
                    <p className="text-secondary font-bold tracking-wider uppercase text-sm mt-2">{designer.brand}</p>
                  </div>
                  <span className="text-xs tracking-widest text-primary/60 uppercase">{designer.ethos}</span>
                </div>
                <p className="text-foreground/80 font-light leading-relaxed">
                  {designer.bio}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
