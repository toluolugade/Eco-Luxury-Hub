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
import { Checkbox } from "@/components/ui/checkbox";
import { CheckCircle2, Download, FileText, Image, FileCheck } from "lucide-react";

function labelClass() {
  return "text-xs uppercase tracking-widest text-primary/60";
}

function inputClass() {
  return "rounded-none border-t-0 border-x-0 border-b border-primary/25 bg-transparent px-0 focus-visible:ring-0 focus-visible:border-primary";
}

const kitItems = [
  { icon: FileText, title: "Official Event Press Release", desc: "Full AXFW 2026 press release in English" },
  { icon: Image, title: "AXFW 2026 Logo Pack", desc: "High-resolution PNG and SVG files for all uses" },
  { icon: FileCheck, title: "Key Facts & Figures Sheet", desc: "Quick-reference statistics, dates, and key quotes" },
  { icon: Image, title: "Convener Photography", desc: "Official high-resolution photos of Chidinma Makuochukwu" },
];

const guidelines = [
  "Credentialed press must wear official AXFW 2026 media badges at all times.",
  "Photography is permitted in all public event areas; backstage access requires a separate pass.",
  "Interviews with designers must be pre-arranged through the press team.",
  "Video filming rights for commercial broadcast must be negotiated separately.",
  "Social media coverage is encouraged — use the official hashtag #AXFW2026.",
  "Embargoed materials must not be published before the stated release time.",
];

export function Press() {
  const [submitted, setSubmitted] = useState(false);
  const [kitRequested, setKitRequested] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-background">
      {/* Hero */}
      <section className="bg-primary pt-36 pb-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-secondary text-xs tracking-[0.3em] uppercase block mb-4">Media Center</span>
          <h1 className="font-serif text-5xl md:text-7xl text-background mb-4">
            Press & Media<br />
            <span className="italic text-secondary">Accreditation</span>
          </h1>
          <p className="text-background/65 font-light max-w-2xl mx-auto text-lg">
            For an event of this magnitude, AXFW 2026 welcomes credentialed journalists, bloggers, photographers, and influencers. Apply below for your official media pass.
          </p>
        </motion.div>
      </section>

      {/* Accreditation Form */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-primary tracking-[0.25em] uppercase text-xs font-bold mb-4 block">Apply for Access</span>
              <h2 className="font-serif text-4xl text-primary mb-8">Media Accreditation Application</h2>

              <div className="bg-card border border-card-border p-8">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <CheckCircle2 className="w-14 h-14 text-primary mx-auto mb-6" />
                    <h3 className="font-serif text-2xl text-primary mb-4">Application Submitted</h3>
                    <p className="text-foreground/65 font-light">
                      Thank you for applying. Our press team will review your application and respond within 5 business days with a decision and further instructions.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label className={labelClass()}>Full Name</Label>
                        <Input required className={inputClass()} />
                      </div>
                      <div className="space-y-2">
                        <Label className={labelClass()}>Media House / Outlet</Label>
                        <Input required className={inputClass()} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label className={labelClass()}>Media Role</Label>
                      <Select>
                        <SelectTrigger className="rounded-none border-primary/20 focus:ring-0">
                          <SelectValue placeholder="Select your role" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="journalist">Journalist / Reporter</SelectItem>
                          <SelectItem value="blogger">Blogger / Content Creator</SelectItem>
                          <SelectItem value="photographer">Photographer</SelectItem>
                          <SelectItem value="influencer">Influencer</SelectItem>
                          <SelectItem value="tv">TV / Video Crew</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label className={labelClass()}>Email Address</Label>
                        <Input type="email" required className={inputClass()} />
                      </div>
                      <div className="space-y-2">
                        <Label className={labelClass()}>Phone Number</Label>
                        <Input type="tel" required className={inputClass()} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label className={labelClass()}>Publication / Channel Link</Label>
                      <Input type="url" placeholder="https://..." required className={inputClass()} />
                    </div>
                    <div className="space-y-3">
                      <Label className={labelClass()}>Coverage Type</Label>
                      <div className="grid grid-cols-2 gap-3">
                        {["Print", "Online / Digital", "Social Media", "TV / Video"].map((opt) => (
                          <div key={opt} className="flex items-center gap-3">
                            <Checkbox id={`coverage-${opt}`} className="rounded-none border-primary/40" />
                            <Label htmlFor={`coverage-${opt}`} className="text-sm font-light text-foreground/80 cursor-pointer">
                              {opt}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label className={labelClass()}>Coverage Brief / Pitch</Label>
                      <Textarea
                        required
                        placeholder="Briefly describe what you plan to cover and why AXFW 2026 is relevant to your audience..."
                        className="rounded-none border-primary/20 bg-background min-h-[110px] focus-visible:ring-0 focus-visible:border-primary"
                      />
                    </div>
                    <Button
                      type="submit"
                      className="w-full rounded-none bg-primary text-background hover:bg-secondary hover:text-primary py-6 uppercase tracking-widest text-sm"
                      data-testid="press-accreditation-submit"
                    >
                      Submit Accreditation Application
                    </Button>
                  </form>
                )}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-10"
            >
              {/* Digital Press Kit */}
              <div>
                <span className="text-primary tracking-[0.25em] uppercase text-xs font-bold mb-4 block">Press Resources</span>
                <h2 className="font-serif text-4xl text-primary mb-8">Digital Press Kit</h2>

                <div className="bg-primary text-background p-8 mb-6">
                  <h3 className="font-serif text-2xl text-secondary mb-6">AXFW 2026 Official Press Kit</h3>
                  <p className="text-background/65 font-light text-sm mb-8">
                    Our press kit contains everything you need to accurately and compellingly cover AXFW 2026 — from the official press release to high-resolution photography.
                  </p>
                  <div className="space-y-4 mb-8">
                    {kitItems.map(({ icon: Icon, title, desc }) => (
                      <div key={title} className="flex items-start gap-4">
                        <Icon className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-background">{title}</p>
                          <p className="text-xs text-background/50 font-light">{desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  {kitRequested ? (
                    <div className="flex items-center gap-3 text-secondary">
                      <CheckCircle2 className="w-5 h-5" />
                      <span className="text-sm">Request received — we'll send the kit to your email soon.</span>
                    </div>
                  ) : (
                    <Button
                      onClick={() => setKitRequested(true)}
                      className="rounded-none bg-secondary text-primary hover:bg-white w-full py-5 uppercase tracking-widest text-sm inline-flex items-center justify-center gap-3"
                      data-testid="press-kit-request"
                    >
                      <Download className="w-4 h-4" />
                      Request Press Kit
                    </Button>
                  )}
                </div>
              </div>

              {/* Media Guidelines */}
              <div>
                <h3 className="font-serif text-2xl text-primary mb-6">Media Guidelines</h3>
                <ul className="space-y-4">
                  {guidelines.map((g, i) => (
                    <li key={i} className="flex items-start gap-3 text-foreground/70 text-sm font-light">
                      <span className="w-5 h-5 bg-primary/8 text-primary text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      {g}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 p-6 border border-secondary/20 bg-secondary/5">
                  <p className="text-sm font-light text-foreground/70">
                    For press enquiries contact:{" "}
                    <a href="mailto:press@hopemakers.org.ng" className="text-primary font-medium hover:text-secondary transition-colors">
                      press@hopemakers.org.ng
                    </a>
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
