import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Leaf, CheckCircle2 } from "lucide-react";

function inputClass() {
  return "rounded-none border-t-0 border-x-0 border-b border-primary/25 bg-transparent px-0 focus-visible:ring-0 focus-visible:border-primary";
}

function labelClass() {
  return "text-xs uppercase tracking-widest text-primary/60";
}

function SuccessCard({ onReset }: { onReset: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="text-center py-16"
    >
      <div className="w-20 h-20 bg-secondary/15 flex items-center justify-center mx-auto mb-6">
        <CheckCircle2 className="w-10 h-10 text-primary" />
      </div>
      <h2 className="font-serif text-3xl text-primary mb-4">Application Received</h2>
      <p className="text-foreground/70 font-light mb-8 max-w-md mx-auto">
        Thank you! Your registration has been submitted. Our team will review your application and be in touch soon with next steps.
      </p>
      <Button
        onClick={onReset}
        variant="outline"
        className="rounded-none border-primary text-primary hover:bg-primary hover:text-background px-8 py-5 uppercase tracking-widest text-sm"
      >
        Submit Another
      </Button>
    </motion.div>
  );
}

function SustainabilityField() {
  return (
    <div className="space-y-2 border border-secondary/30 p-6 bg-secondary/5">
      <div className="flex items-center gap-2 mb-3">
        <Leaf className="w-4 h-4 text-secondary" />
        <Label className="text-xs uppercase tracking-widest text-primary font-bold">
          Sustainability Statement — Required for Green Badge
        </Label>
      </div>
      <Textarea
        required
        placeholder="Explain why your collection or brand qualifies as green. E.g.: use of upcycled fabrics, zero-waste cutting, natural dyes, ethically sourced materials, biodegradable packaging..."
        className="rounded-none border-primary/20 bg-background min-h-[120px] focus-visible:ring-0 focus-visible:border-primary"
      />
      <p className="text-xs text-foreground/50 font-light">
        Accepted applicants will receive the AXFW Sustainable Partner digital badge.
      </p>
    </div>
  );
}

function CheckboxGroup({ options, name }: { options: string[]; name: string }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {options.map((opt) => (
        <div key={opt} className="flex items-center gap-3">
          <Checkbox id={`${name}-${opt}`} className="rounded-none border-primary/40" />
          <Label htmlFor={`${name}-${opt}`} className="text-sm font-light text-foreground/80 cursor-pointer">
            {opt}
          </Label>
        </div>
      ))}
    </div>
  );
}

function YesNoRadio({ name, label }: { name: string; label: string }) {
  return (
    <div className="space-y-2">
      <Label className={labelClass()}>{label}</Label>
      <RadioGroup defaultValue="no" className="flex gap-6">
        <div className="flex items-center gap-2">
          <RadioGroupItem value="yes" id={`${name}-yes`} />
          <Label htmlFor={`${name}-yes`} className="font-light cursor-pointer">Yes</Label>
        </div>
        <div className="flex items-center gap-2">
          <RadioGroupItem value="no" id={`${name}-no`} />
          <Label htmlFor={`${name}-no`} className="font-light cursor-pointer">No</Label>
        </div>
      </RadioGroup>
    </div>
  );
}

const tabConfig = [
  { value: "designers", label: "Fashion Designers" },
  { value: "footwear", label: "Footwear & Bags" },
  { value: "cosmetics", label: "Cosmetics & Beauty" },
  { value: "models", label: "Models" },
  { value: "volunteers", label: "Volunteers" },
  { value: "summit", label: "Summit Attendees" },
];

export function Register() {
  const [submitted, setSubmitted] = useState<Record<string, boolean>>({});

  const handleSubmit = (tab: string) => (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted((s) => ({ ...s, [tab]: true }));
  };

  const reset = (tab: string) => setSubmitted((s) => ({ ...s, [tab]: false }));

  return (
    <div className="bg-background pt-32 pb-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-primary tracking-[0.25em] uppercase text-xs font-bold mb-4 block">
            Be Part of AXFW 2026
          </span>
          <h1 className="font-serif text-5xl md:text-6xl text-primary mb-6">
            Get Involved &mdash; <span className="italic text-secondary">Registration Hub</span>
          </h1>
          <p className="text-foreground/70 font-light text-lg max-w-2xl mx-auto">
            Whether you are a designer, model, brand, volunteer, or attendee — select your category below and complete your application.
          </p>
        </motion.div>

        <Tabs defaultValue="designers" className="w-full">
          <div className="overflow-x-auto scrollbar-none -mx-6 px-6 mb-12">
            <TabsList className="flex h-auto bg-card border border-card-border rounded-none gap-0 w-max min-w-full">
              {tabConfig.map((tab) => (
                <TabsTrigger
                  key={tab.value}
                  value={tab.value}
                  className="rounded-none px-5 py-4 text-xs uppercase tracking-widest data-[state=active]:bg-primary data-[state=active]:text-background data-[state=active]:shadow-none border-r border-card-border last:border-0 shrink-0"
                  data-testid={`register-tab-${tab.value}`}
                >
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {/* Fashion Designers */}
          <TabsContent value="designers">
            <div className="max-w-3xl mx-auto bg-card border border-card-border p-8 md:p-12">
              <h2 className="font-serif text-3xl text-primary mb-2">Fashion Designers</h2>
              <p className="text-foreground/60 font-light mb-10 text-sm">
                Apply to showcase your sustainable collection on the AXFW 2026 runway. All accepted designers receive the AXFW Green Badge.
              </p>
              {submitted.designers ? (
                <SuccessCard onReset={() => reset("designers")} />
              ) : (
                <form onSubmit={handleSubmit("designers")} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className={labelClass()}>Full Name</Label>
                      <Input required className={inputClass()} />
                    </div>
                    <div className="space-y-2">
                      <Label className={labelClass()}>Brand Name</Label>
                      <Input required className={inputClass()} />
                    </div>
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
                    <Label className={labelClass()}>Instagram Handle</Label>
                    <Input placeholder="@yourbrand" className={inputClass()} />
                  </div>
                  <div className="space-y-2">
                    <Label className={labelClass()}>Collection Title</Label>
                    <Input required placeholder="e.g. Verdant Lineage" className={inputClass()} />
                  </div>
                  <div className="space-y-2">
                    <Label className={labelClass()}>Sustainability Focus</Label>
                    <Textarea
                      required
                      placeholder="Briefly describe the sustainable approach of your collection..."
                      className="rounded-none border-primary/20 bg-background min-h-[100px] focus-visible:ring-0 focus-visible:border-primary"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className={labelClass()}>Lookbook Upload</Label>
                    <input
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png,.zip"
                      className="block w-full text-sm text-foreground/60 font-light file:mr-4 file:py-2 file:px-4 file:border file:border-primary/30 file:bg-transparent file:text-xs file:uppercase file:tracking-widest file:text-primary cursor-pointer"
                    />
                    <p className="text-xs text-foreground/40">PDF, JPG, or ZIP — max 20MB</p>
                  </div>
                  <YesNoRadio name="workshop" label="Do you require workshop space?" />
                  <SustainabilityField />
                  <div className="space-y-2">
                    <Label className={labelClass()}>Additional Notes (Optional)</Label>
                    <Textarea className="rounded-none border-primary/20 bg-background focus-visible:ring-0 focus-visible:border-primary" />
                  </div>
                  <Button
                    type="submit"
                    className="w-full rounded-none bg-primary text-background hover:bg-secondary hover:text-primary py-7 uppercase tracking-widest text-sm"
                    data-testid="designers-submit"
                  >
                    Submit Application
                  </Button>
                </form>
              )}
            </div>
          </TabsContent>

          {/* Footwear & Bags */}
          <TabsContent value="footwear">
            <div className="max-w-3xl mx-auto bg-card border border-card-border p-8 md:p-12">
              <h2 className="font-serif text-3xl text-primary mb-2">Footwear & Bags</h2>
              <p className="text-foreground/60 font-light mb-10 text-sm">
                Showcase your sustainable footwear and accessories at AXFW 2026.
              </p>
              {submitted.footwear ? (
                <SuccessCard onReset={() => reset("footwear")} />
              ) : (
                <form onSubmit={handleSubmit("footwear")} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className={labelClass()}>Full Name</Label>
                      <Input required className={inputClass()} />
                    </div>
                    <div className="space-y-2">
                      <Label className={labelClass()}>Brand Name</Label>
                      <Input required className={inputClass()} />
                    </div>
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
                  <div className="space-y-3">
                    <Label className={labelClass()}>Product Categories</Label>
                    <CheckboxGroup
                      name="footwear-cat"
                      options={["Leather Alternatives", "Hand-woven", "Beaded Accessories", "Recycled Materials", "Other"]}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className={labelClass()}>Display Requirements</Label>
                    <Select>
                      <SelectTrigger className="rounded-none border-primary/20 focus:ring-0">
                        <SelectValue placeholder="Select display setup" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="table">Table Only</SelectItem>
                        <SelectItem value="rack-table">Rack & Table</SelectItem>
                        <SelectItem value="custom">Custom Display</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className={labelClass()}>Retail Price Range</Label>
                    <Select>
                      <SelectTrigger className="rounded-none border-primary/20 focus:ring-0">
                        <SelectValue placeholder="Select price range" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="under-10k">Under NGN 10,000</SelectItem>
                        <SelectItem value="10k-50k">NGN 10,000 – 50,000</SelectItem>
                        <SelectItem value="50k-150k">NGN 50,000 – 150,000</SelectItem>
                        <SelectItem value="150k-plus">NGN 150,000+</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <SustainabilityField />
                  <Button type="submit" className="w-full rounded-none bg-primary text-background hover:bg-secondary hover:text-primary py-7 uppercase tracking-widest text-sm" data-testid="footwear-submit">
                    Submit Application
                  </Button>
                </form>
              )}
            </div>
          </TabsContent>

          {/* Cosmetics & Beauty */}
          <TabsContent value="cosmetics">
            <div className="max-w-3xl mx-auto bg-card border border-card-border p-8 md:p-12">
              <h2 className="font-serif text-3xl text-primary mb-2">Cosmetics & Beauty</h2>
              <p className="text-foreground/60 font-light mb-10 text-sm">
                Bring your cruelty-free and organic beauty brand to AXFW 2026.
              </p>
              {submitted.cosmetics ? (
                <SuccessCard onReset={() => reset("cosmetics")} />
              ) : (
                <form onSubmit={handleSubmit("cosmetics")} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className={labelClass()}>Full Name</Label>
                      <Input required className={inputClass()} />
                    </div>
                    <div className="space-y-2">
                      <Label className={labelClass()}>Brand Name</Label>
                      <Input required className={inputClass()} />
                    </div>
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
                  <div className="space-y-3">
                    <Label className={labelClass()}>Product Categories</Label>
                    <CheckboxGroup
                      name="cosmetics-cat"
                      options={["Skincare", "Makeup", "Haircare", "Fragrance"]}
                    />
                  </div>
                  <YesNoRadio name="cruelty-free" label="Is your brand cruelty-free certified?" />
                  <YesNoRadio name="organic" label="Do you use certified organic ingredients?" />
                  <YesNoRadio name="live-demo" label="Would you like to host a live product demonstration?" />
                  <div className="space-y-2">
                    <Label className={labelClass()}>Sampling Plan</Label>
                    <Textarea
                      placeholder="Describe your plan for product sampling at the event..."
                      className="rounded-none border-primary/20 bg-background min-h-[100px] focus-visible:ring-0 focus-visible:border-primary"
                    />
                  </div>
                  <SustainabilityField />
                  <Button type="submit" className="w-full rounded-none bg-primary text-background hover:bg-secondary hover:text-primary py-7 uppercase tracking-widest text-sm" data-testid="cosmetics-submit">
                    Submit Application
                  </Button>
                </form>
              )}
            </div>
          </TabsContent>

          {/* Models */}
          <TabsContent value="models">
            <div className="max-w-3xl mx-auto bg-card border border-card-border p-8 md:p-12">
              <h2 className="font-serif text-3xl text-primary mb-2">Models</h2>
              <p className="text-foreground/60 font-light mb-10 text-sm">
                Apply to walk the AXFW 2026 Grand Runway Show. Open to models of all levels.
              </p>
              {submitted.models ? (
                <SuccessCard onReset={() => reset("models")} />
              ) : (
                <form onSubmit={handleSubmit("models")} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className={labelClass()}>Full Name</Label>
                      <Input required className={inputClass()} />
                    </div>
                    <div className="space-y-2">
                      <Label className={labelClass()}>Email Address</Label>
                      <Input type="email" required className={inputClass()} />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className={labelClass()}>Phone Number</Label>
                      <Input type="tel" required className={inputClass()} />
                    </div>
                    <div className="space-y-2">
                      <Label className={labelClass()}>Instagram or Portfolio Link</Label>
                      <Input placeholder="https://..." className={inputClass()} />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <Label className={labelClass()}>Height (cm)</Label>
                      <Input type="number" placeholder="170" className={inputClass()} />
                    </div>
                    <div className="space-y-2">
                      <Label className={labelClass()}>Bust (cm)</Label>
                      <Input type="number" className={inputClass()} />
                    </div>
                    <div className="space-y-2">
                      <Label className={labelClass()}>Waist / Hips (cm)</Label>
                      <Input placeholder="e.g. 70/95" className={inputClass()} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className={labelClass()}>Experience Level</Label>
                    <Select>
                      <SelectTrigger className="rounded-none border-primary/20 focus:ring-0">
                        <SelectValue placeholder="Select level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="beginner">Beginner</SelectItem>
                        <SelectItem value="intermediate">Intermediate</SelectItem>
                        <SelectItem value="professional">Professional</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className={labelClass()}>Walk Video Link</Label>
                    <Input placeholder="YouTube / Instagram / Google Drive link" className={inputClass()} />
                  </div>
                  <div className="space-y-2">
                    <Label className={labelClass()}>Agency (if applicable)</Label>
                    <Input className={inputClass()} />
                  </div>
                  <div className="space-y-3">
                    <Label className={labelClass()}>Availability During November 2026</Label>
                    <CheckboxGroup name="model-avail" options={["Day 1 — Summit Day", "Day 2 — Exhibition Day", "Day 3 — Runway Day", "All Three Days"]} />
                  </div>
                  <Button type="submit" className="w-full rounded-none bg-primary text-background hover:bg-secondary hover:text-primary py-7 uppercase tracking-widest text-sm" data-testid="models-submit">
                    Submit Application
                  </Button>
                </form>
              )}
            </div>
          </TabsContent>

          {/* Volunteers */}
          <TabsContent value="volunteers">
            <div className="max-w-3xl mx-auto bg-card border border-card-border p-8 md:p-12">
              <h2 className="font-serif text-3xl text-primary mb-2">Volunteers</h2>
              <p className="text-foreground/60 font-light mb-10 text-sm">
                Join our team of 100+ volunteers making AXFW 2026 possible. Gain professional experience and grow your network.
              </p>
              {submitted.volunteers ? (
                <SuccessCard onReset={() => reset("volunteers")} />
              ) : (
                <form onSubmit={handleSubmit("volunteers")} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className={labelClass()}>Full Name</Label>
                      <Input required className={inputClass()} />
                    </div>
                    <div className="space-y-2">
                      <Label className={labelClass()}>Email Address</Label>
                      <Input type="email" required className={inputClass()} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className={labelClass()}>Phone Number</Label>
                    <Input type="tel" required className={inputClass()} />
                  </div>
                  <div className="space-y-3">
                    <Label className={labelClass()}>Areas of Interest</Label>
                    <CheckboxGroup
                      name="vol-area"
                      options={["Backstage Operations", "Guest Ushering", "Social Media Coverage", "Photography", "Guest Relations", "Registration Desk"]}
                    />
                  </div>
                  <div className="space-y-3">
                    <Label className={labelClass()}>Availability</Label>
                    <CheckboxGroup
                      name="vol-avail"
                      options={["Day 1 — Summit Day", "Day 2 — Exhibition Day", "Day 3 — Runway Day", "All Three Days"]}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className={labelClass()}>CV / Resume Upload</Label>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      className="block w-full text-sm text-foreground/60 font-light file:mr-4 file:py-2 file:px-4 file:border file:border-primary/30 file:bg-transparent file:text-xs file:uppercase file:tracking-widest file:text-primary cursor-pointer"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className={labelClass()}>Previous Volunteer Experience</Label>
                    <Textarea
                      placeholder="Briefly describe any relevant volunteer or event experience..."
                      className="rounded-none border-primary/20 bg-background min-h-[100px] focus-visible:ring-0 focus-visible:border-primary"
                    />
                  </div>
                  <Button type="submit" className="w-full rounded-none bg-primary text-background hover:bg-secondary hover:text-primary py-7 uppercase tracking-widest text-sm" data-testid="volunteers-submit">
                    Submit Application
                  </Button>
                </form>
              )}
            </div>
          </TabsContent>

          {/* Summit Attendees */}
          <TabsContent value="summit">
            <div className="max-w-3xl mx-auto bg-card border border-card-border p-8 md:p-12">
              <h2 className="font-serif text-3xl text-primary mb-2">Summit Attendees</h2>
              <p className="text-foreground/60 font-light mb-10 text-sm">
                Register to attend The Hope Makers Summit: Sustainable Success — a full-day forum for fashion, business, and policy leaders.
              </p>
              {submitted.summit ? (
                <SuccessCard onReset={() => reset("summit")} />
              ) : (
                <form onSubmit={handleSubmit("summit")} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className={labelClass()}>Full Name</Label>
                      <Input required className={inputClass()} />
                    </div>
                    <div className="space-y-2">
                      <Label className={labelClass()}>Email Address</Label>
                      <Input type="email" required className={inputClass()} />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className={labelClass()}>Phone Number</Label>
                      <Input type="tel" required className={inputClass()} />
                    </div>
                    <div className="space-y-2">
                      <Label className={labelClass()}>Job Title</Label>
                      <Input required className={inputClass()} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className={labelClass()}>Organization / Company</Label>
                    <Input required className={inputClass()} />
                  </div>
                  <div className="space-y-2">
                    <Label className={labelClass()}>Industry Sector</Label>
                    <Select>
                      <SelectTrigger className="rounded-none border-primary/20 focus:ring-0">
                        <SelectValue placeholder="Select your industry" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="fashion">Fashion & Apparel</SelectItem>
                        <SelectItem value="beauty">Beauty & Cosmetics</SelectItem>
                        <SelectItem value="government">Government & Policy</SelectItem>
                        <SelectItem value="media">Media & Communications</SelectItem>
                        <SelectItem value="finance">Finance & Investment</SelectItem>
                        <SelectItem value="education">Education & Academia</SelectItem>
                        <SelectItem value="ngo">NGO / Development</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-3">
                    <Label className={labelClass()}>Networking Preferences</Label>
                    <CheckboxGroup
                      name="summit-network"
                      options={["Designers & Creatives", "Investors & Buyers", "Government Officials", "Media Partners", "General Networking"]}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className={labelClass()}>Dietary Requirements</Label>
                    <Select>
                      <SelectTrigger className="rounded-none border-primary/20 focus:ring-0">
                        <SelectValue placeholder="Select if applicable" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">None</SelectItem>
                        <SelectItem value="vegetarian">Vegetarian</SelectItem>
                        <SelectItem value="vegan">Vegan</SelectItem>
                        <SelectItem value="halal">Halal</SelectItem>
                        <SelectItem value="gluten-free">Gluten-Free</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className={labelClass()}>How Did You Hear About AXFW?</Label>
                    <Select>
                      <SelectTrigger className="rounded-none border-primary/20 focus:ring-0">
                        <SelectValue placeholder="Select source" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="social">Social Media</SelectItem>
                        <SelectItem value="friend">Friend or Colleague</SelectItem>
                        <SelectItem value="media">News / Media Coverage</SelectItem>
                        <SelectItem value="network">HopeMakers Network</SelectItem>
                        <SelectItem value="email">Email Newsletter</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button type="submit" className="w-full rounded-none bg-primary text-background hover:bg-secondary hover:text-primary py-7 uppercase tracking-widest text-sm" data-testid="summit-submit">
                    Register for the Summit
                  </Button>
                </form>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
