import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gallery1 from "@/assets/images/gallery-1.png";
import gallery2 from "@/assets/images/gallery-2.png";
import gallery3 from "@/assets/images/gallery-3.png";
import gallery4 from "@/assets/images/gallery-4.png";

const categories = ["All", "Community Activities", "Wellness & Golf", "Annual Brunch", "Milestones"] as const;
type Category = (typeof categories)[number];

const images = [
  {
    src: gallery1,
    title: "Community Empowerment Forum",
    date: "March 2025",
    category: "Community Activities" as Category,
  },
  {
    src: gallery2,
    title: "Wellness & Golf Day",
    date: "July 2025",
    category: "Wellness & Golf" as Category,
  },
  {
    src: gallery3,
    title: "Annual HopeMakers Brunch",
    date: "December 2024",
    category: "Annual Brunch" as Category,
  },
  {
    src: gallery4,
    title: "AXFW 2026 Launch Announcement",
    date: "January 2026",
    category: "Milestones" as Category,
  },
  {
    src: gallery1,
    title: "Women in Fashion Summit",
    date: "April 2025",
    category: "Community Activities" as Category,
  },
  {
    src: gallery2,
    title: "Golf & Wellness Retreat",
    date: "September 2025",
    category: "Wellness & Golf" as Category,
  },
  {
    src: gallery3,
    title: "Members' Evening Gala",
    date: "June 2025",
    category: "Annual Brunch" as Category,
  },
  {
    src: gallery4,
    title: "Network 5-Year Anniversary",
    date: "October 2025",
    category: "Milestones" as Category,
  },
];

export function Gallery() {
  const [active, setActive] = useState<Category>("All");

  const filtered = active === "All" ? images : images.filter((img) => img.category === active);

  return (
    <div className="bg-background">
      {/* Hero */}
      <section className="bg-primary pt-36 pb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-secondary text-xs tracking-[0.3em] uppercase block mb-4">Archive</span>
          <h1 className="font-serif text-5xl md:text-7xl text-background">Our Gallery</h1>
          <p className="text-background/60 font-light mt-4 max-w-lg mx-auto">
            High-resolution archives of community activities, milestones, and celebrations.
          </p>
        </motion.div>
      </section>

      {/* Filter Tabs */}
      <section className="bg-background border-b border-border sticky top-[65px] z-30">
        <div className="container mx-auto px-6">
          <div className="flex gap-0 overflow-x-auto scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                data-testid={`gallery-tab-${cat.toLowerCase().replace(/\s/g, "-").replace(/&/g, "")}`}
                className={`shrink-0 px-6 py-4 text-xs uppercase tracking-widest font-medium border-b-2 transition-colors ${
                  active === cat
                    ? "border-primary text-primary"
                    : "border-transparent text-foreground/50 hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-6">
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            <AnimatePresence>
              {filtered.map((img, i) => (
                <motion.div
                  key={`${img.title}-${i}`}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="relative aspect-square overflow-hidden group cursor-pointer"
                  data-testid={`gallery-card-${i}`}
                >
                  <img
                    src={img.src}
                    alt={img.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex flex-col justify-end p-5">
                    <p className="font-serif text-base text-background">{img.title}</p>
                    <p className="text-xs text-secondary mt-1 uppercase tracking-widest">{img.date}</p>
                  </div>
                  <div className="absolute top-3 right-3">
                    <span className="bg-primary/80 text-secondary text-[10px] uppercase tracking-widest px-2 py-1">
                      {img.category}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Coming Soon */}
      <section className="py-20 bg-card border-t border-card-border text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 bg-primary text-secondary px-6 py-3 mb-6">
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
            <span className="text-xs uppercase tracking-[0.25em]">Coming After AXFW 2026</span>
          </div>
          <h2 className="font-serif text-3xl text-primary mb-4">
            The Lookbook Gallery
          </h2>
          <p className="text-foreground/65 font-light max-w-lg mx-auto">
            After AXFW 2026, this gallery becomes a year-round portfolio for all participating designers — a permanent, beautiful archive of the inaugural event.
          </p>
        </motion.div>
      </section>
    </div>
  );
}
