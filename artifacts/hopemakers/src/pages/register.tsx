import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export function Register() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="bg-background pt-32 pb-24 min-h-screen flex items-center">
      <div className="container mx-auto px-6 max-w-3xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-primary tracking-[0.2em] uppercase text-sm font-bold mb-6 block">
            Be Part of the Movement
          </span>
          <h1 className="font-serif text-5xl md:text-6xl text-primary mb-6">
            Register for <span className="italic text-secondary">AXFW 2026</span>
          </h1>
          <p className="text-foreground/80 font-light text-lg max-w-xl mx-auto">
            Join us in Abuja for three days of sustainable fashion, panel discussions, and creative networking.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-card border border-card-border p-8 md:p-16"
        >
          {isSubmitted ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-8">
                <svg className="w-10 h-10 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="font-serif text-3xl text-primary mb-4">Registration Received</h2>
              <p className="text-foreground/80 font-light mb-8">
                Thank you for registering for AXFW 2026. We will contact you soon with your official pass and schedule details.
              </p>
              <Button 
                onClick={() => setIsSubmitted(false)}
                className="rounded-none bg-primary text-background hover:bg-secondary hover:text-primary px-8 py-6 uppercase tracking-widest"
              >
                Register Another Guest
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-10">
              <div className="space-y-6">
                <h3 className="font-serif text-2xl text-primary border-b border-border pb-4">Personal Details</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="firstName" className="text-xs uppercase tracking-widest text-primary/70">First Name</Label>
                    <Input id="firstName" required className="rounded-none border-t-0 border-x-0 border-b border-primary/30 bg-transparent px-0 focus-visible:ring-0 focus-visible:border-primary" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName" className="text-xs uppercase tracking-widest text-primary/70">Last Name</Label>
                    <Input id="lastName" required className="rounded-none border-t-0 border-x-0 border-b border-primary/30 bg-transparent px-0 focus-visible:ring-0 focus-visible:border-primary" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-xs uppercase tracking-widest text-primary/70">Email Address</Label>
                  <Input id="email" type="email" required className="rounded-none border-t-0 border-x-0 border-b border-primary/30 bg-transparent px-0 focus-visible:ring-0 focus-visible:border-primary" />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="organization" className="text-xs uppercase tracking-widest text-primary/70">Organization / Brand (Optional)</Label>
                  <Input id="organization" className="rounded-none border-t-0 border-x-0 border-b border-primary/30 bg-transparent px-0 focus-visible:ring-0 focus-visible:border-primary" />
                </div>
              </div>

              <div className="space-y-6">
                <h3 className="font-serif text-2xl text-primary border-b border-border pb-4">Attendance Type</h3>
                
                <RadioGroup defaultValue="general" className="gap-6">
                  <div className="flex items-center space-x-4 border border-border p-4 hover:border-primary transition-colors cursor-pointer group">
                    <RadioGroupItem value="general" id="general" className="text-primary border-primary" />
                    <Label htmlFor="general" className="flex-1 cursor-pointer">
                      <span className="block font-bold text-primary mb-1">General Access</span>
                      <span className="block font-light text-foreground/70 text-sm">Access to all public exhibitions, panel discussions, and standard runway seating.</span>
                    </Label>
                  </div>
                  
                  <div className="flex items-center space-x-4 border border-border p-4 hover:border-primary transition-colors cursor-pointer group">
                    <RadioGroupItem value="vip" id="vip" className="text-primary border-primary" />
                    <Label htmlFor="vip" className="flex-1 cursor-pointer">
                      <span className="block font-bold text-primary mb-1">VIP & Buyer Pass</span>
                      <span className="block font-light text-foreground/70 text-sm">Front-row seating, exclusive networking mixers, and backstage designer meet-and-greets.</span>
                    </Label>
                  </div>
                  
                  <div className="flex items-center space-x-4 border border-border p-4 hover:border-primary transition-colors cursor-pointer group">
                    <RadioGroupItem value="media" id="media" className="text-primary border-primary" />
                    <Label htmlFor="media" className="flex-1 cursor-pointer">
                      <span className="block font-bold text-primary mb-1">Media / Press</span>
                      <span className="block font-light text-foreground/70 text-sm">Press pit access, interview scheduling, and official media kit. (Subject to approval)</span>
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <Button type="submit" className="w-full rounded-none bg-primary text-background hover:bg-secondary hover:text-primary px-8 py-8 uppercase tracking-widest text-lg">
                Submit Registration
              </Button>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
}
