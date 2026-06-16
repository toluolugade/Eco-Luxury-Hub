import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CheckCircle2, Mail, Phone, MapPin } from "lucide-react";
import { Link } from "wouter";

function inputClass() {
  return "rounded-none border-t-0 border-x-0 border-b border-primary/25 bg-transparent px-0 focus-visible:ring-0 focus-visible:border-primary";
}

function labelClass() {
  return "text-xs uppercase tracking-widest text-primary/60";
}

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-background pt-32 pb-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-primary tracking-[0.25em] uppercase text-xs font-bold mb-4 block">
            Reach Out
          </span>
          <h1 className="font-serif text-5xl md:text-7xl text-primary mb-4">
            Get in <span className="italic text-secondary">Touch</span>
          </h1>
          <p className="text-foreground/65 font-light text-lg max-w-2xl mx-auto">
            Whether you're a potential sponsor, partner, media house, or community member — we'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-3"
          >
            <div className="bg-card border border-card-border p-8 md:p-12">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-16"
                >
                  <CheckCircle2 className="w-14 h-14 text-primary mx-auto mb-6" />
                  <h2 className="font-serif text-3xl text-primary mb-4">Message Sent</h2>
                  <p className="text-foreground/65 font-light mb-8">
                    Thank you for reaching out. A member of our team will respond within 48 hours.
                  </p>
                  <Button
                    onClick={() => setSubmitted(false)}
                    variant="outline"
                    className="rounded-none border-primary text-primary hover:bg-primary hover:text-background px-8 py-5 uppercase tracking-widest text-sm"
                  >
                    Send Another Message
                  </Button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className={labelClass()}>Full Name</Label>
                      <Input required className={inputClass()} data-testid="contact-name" />
                    </div>
                    <div className="space-y-2">
                      <Label className={labelClass()}>Email Address</Label>
                      <Input type="email" required className={inputClass()} data-testid="contact-email" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className={labelClass()}>Subject</Label>
                    <Select>
                      <SelectTrigger className="rounded-none border-primary/20 focus:ring-0" data-testid="contact-subject">
                        <SelectValue placeholder="Select a subject" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="general">General Enquiry</SelectItem>
                        <SelectItem value="sponsorship">Sponsorship & Partnership</SelectItem>
                        <SelectItem value="press">Press & Media</SelectItem>
                        <SelectItem value="membership">Membership</SelectItem>
                        <SelectItem value="registration">AXFW 2026 Registration</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className={labelClass()}>Message</Label>
                    <Textarea
                      required
                      placeholder="Tell us what's on your mind..."
                      className="rounded-none border-primary/20 bg-background min-h-[160px] focus-visible:ring-0 focus-visible:border-primary"
                      data-testid="contact-message"
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full rounded-none bg-primary text-background hover:bg-secondary hover:text-primary py-7 uppercase tracking-widest text-sm"
                    data-testid="contact-submit"
                  >
                    Send Message
                  </Button>
                </form>
              )}
            </div>
          </motion.div>

          {/* Info Panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2 space-y-10"
          >
            <div className="bg-primary text-background p-10 space-y-8">
              <h3 className="font-serif text-2xl text-secondary">Contact Information</h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Mail className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase tracking-widest text-background/50 mb-1">General Enquiries</p>
                    <a href="mailto:info@hopemakers.org.ng" className="text-background hover:text-secondary transition-colors">
                      info@hopemakers.org.ng
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase tracking-widest text-background/50 mb-1">Partnerships & Sponsorship</p>
                    <a href="mailto:partnerships@hopemakers.org.ng" className="text-background hover:text-secondary transition-colors">
                      partnerships@hopemakers.org.ng
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase tracking-widest text-background/50 mb-1">Press & Media</p>
                    <a href="mailto:press@hopemakers.org.ng" className="text-background hover:text-secondary transition-colors">
                      press@hopemakers.org.ng
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase tracking-widest text-background/50 mb-1">Phone</p>
                    <a href="tel:+2348041863465" className="text-background hover:text-secondary transition-colors">
                      +234-804-186-3465
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase tracking-widest text-background/50 mb-1">Location</p>
                    <p className="text-background font-light">Abuja, FCT Nigeria</p>
                  </div>
                </div>
              </div>

              <div className="border-t border-background/15 pt-8">
                <p className="text-xs uppercase tracking-widest text-background/50 mb-4">Follow the Journey</p>
                <div className="flex gap-3">
                  {["IG", "X", "FB", "YT", "TT"].map((s) => (
                    <a
                      key={s}
                      href="#"
                      className="w-10 h-10 border border-background/25 flex items-center justify-center text-xs font-bold hover:bg-secondary hover:text-primary hover:border-secondary transition-colors text-background"
                    >
                      {s}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h3 className="font-serif text-xl text-primary">Quick Links</h3>
              <div className="space-y-3 text-sm font-light">
                <Link href="/register" className="flex items-center justify-between border-b border-border pb-3 text-foreground/70 hover:text-primary transition-colors group">
                  Register for AXFW 2026
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </Link>
                <Link href="/sponsorship" className="flex items-center justify-between border-b border-border pb-3 text-foreground/70 hover:text-primary transition-colors group">
                  Sponsorship Packages
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </Link>
                <Link href="/press" className="flex items-center justify-between border-b border-border pb-3 text-foreground/70 hover:text-primary transition-colors group">
                  Press Accreditation
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </Link>
                <Link href="/membership" className="flex items-center justify-between text-foreground/70 hover:text-primary transition-colors group">
                  Join HopeMakers Network
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
