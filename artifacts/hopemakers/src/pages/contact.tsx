import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function Contact() {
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
            Partner With Us
          </span>
          <h1 className="font-serif text-5xl md:text-7xl text-primary mb-6">
            Contact & <span className="italic text-secondary">Sponsors</span>
          </h1>
          <p className="text-foreground/80 font-light text-lg max-w-2xl mx-auto">
            HopeMakers Network is driven by collaboration. We are actively seeking partners who share our vision for a sustainable creative economy in Africa.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 mb-32">
          {/* Sponsorship Tiers */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-12"
          >
            <h2 className="font-serif text-4xl text-primary border-b border-border pb-6">AXFW 2026 Sponsorship Packages</h2>
            
            <div className="space-y-8">
              <div className="bg-card border border-secondary/30 p-8 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-150" />
                <h3 className="font-serif text-3xl text-secondary mb-2 relative z-10">Green Patron</h3>
                <p className="font-bold text-primary mb-4 relative z-10">Headline Sponsor</p>
                <p className="text-foreground/80 font-light mb-6 relative z-10">
                  Exclusive naming rights for a major runway event or panel discussion. Logo prominence across all physical and digital collateral, VIP seating block, and speaking opportunity.
                </p>
                <Button variant="outline" className="rounded-none border-secondary text-secondary hover:bg-secondary hover:text-primary relative z-10">Request Prospectus</Button>
              </div>

              <div className="border border-border p-8">
                <h3 className="font-serif text-2xl text-primary mb-2">Eco Champion</h3>
                <p className="text-foreground/80 font-light mb-6">
                  Brand presence at exhibition areas, digital promotion across HopeMakers network, VIP access for 4 guests, and inclusion in the official media kit.
                </p>
                <Button variant="outline" className="rounded-none border-primary text-primary hover:bg-primary hover:text-background">Request Prospectus</Button>
              </div>

              <div className="border border-border p-8">
                <h3 className="font-serif text-2xl text-primary mb-2">Sustainability Partner</h3>
                <p className="text-foreground/80 font-light mb-6">
                  Ideal for sustainable materials suppliers or ethical brands. Product placement opportunities and digital recognition on the AXFW portal.
                </p>
                <Button variant="outline" className="rounded-none border-primary text-primary hover:bg-primary hover:text-background">Request Prospectus</Button>
              </div>
            </div>
          </motion.div>

          {/* Contact Info & Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 space-y-12"
          >
            <div className="bg-primary text-background p-10">
              <h3 className="font-serif text-3xl text-secondary mb-8">Get In Touch</h3>
              
              <div className="space-y-6 mb-12">
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-background/60 mb-1">General Inquiries</h4>
                  <p className="text-lg">hello@hopemakers.ng</p>
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-background/60 mb-1">Sponsorship</h4>
                  <p className="text-lg">partners@hopemakers.ng</p>
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-background/60 mb-1">Press & Media</h4>
                  <p className="text-lg">press@hopemakers.ng</p>
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-background/60 mb-1">Office</h4>
                  <p className="text-lg font-light leading-relaxed">
                    14 Green Way, Central District<br />
                    Abuja, Nigeria
                  </p>
                </div>
              </div>

              <div className="pt-8 border-t border-background/20">
                <h4 className="text-xs uppercase tracking-widest text-background/60 mb-4">Follow Our Journey</h4>
                <div className="flex gap-4">
                  <a href="#" className="w-10 h-10 border border-background/30 flex items-center justify-center hover:bg-secondary hover:text-primary hover:border-secondary transition-colors">
                    IG
                  </a>
                  <a href="#" className="w-10 h-10 border border-background/30 flex items-center justify-center hover:bg-secondary hover:text-primary hover:border-secondary transition-colors">
                    X
                  </a>
                  <a href="#" className="w-10 h-10 border border-background/30 flex items-center justify-center hover:bg-secondary hover:text-primary hover:border-secondary transition-colors">
                    IN
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
