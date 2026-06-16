import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CalendarDays, Clock, MapPin, CheckCircle2 } from "lucide-react";

const days = [
  {
    day: "Day 01",
    title: "Summit Day",
    subtitle: "The Hope Makers Summit: Sustainable Success",
    color: "bg-primary",
    events: [
      { time: "09:00", title: "Keynote Opening Address", desc: "Welcome address from Convener Chidinma Makuochukwu and keynote speaker from the Federal Ministry of Industry, Trade & Investment." },
      { time: "10:30", title: "Panel Discussion: Ethics Meets Elegance", desc: "Industry leaders, government officials, and design innovators explore the intersection of sustainable fashion and African cultural heritage." },
      { time: "12:00", title: "Designer Showcase Walkthrough", desc: "Guided tours of the exhibition space featuring all registered AXFW 2026 designers and brands." },
      { time: "13:00", title: "Lunch & Networking Mixer", desc: "Hosted networking lunch for all delegates, designers, sponsors, and media partners." },
      { time: "14:30", title: "Pitch to the Network", desc: "Selected young designers present their sustainable collections to a panel of investors, buyers, and mentors for a chance to win grants and mentorship." },
      { time: "17:00", title: "Summit Awards Ceremony", desc: "Recognition of outstanding sustainable brands, organizations, and individuals advancing eco-friendly fashion in Nigeria." },
    ],
  },
  {
    day: "Day 02",
    title: "Exhibition Day",
    subtitle: "Showcases, Demos & Discoveries",
    color: "bg-foreground",
    events: [
      { time: "10:00", title: "Exhibitor Setup Completion", desc: "Final setup and walkthrough for all exhibitors — Fashion Designers, Footwear & Bags, and Cosmetics & Beauty." },
      { time: "11:00", title: "Doors Open to General Public", desc: "Registered attendees and general public gain access to the full exhibition hall." },
      { time: "12:00", title: "Footwear & Bags Showcase", desc: "Curated display of sustainable footwear and accessory brands — leather alternatives, hand-woven, and recycled-material products." },
      { time: "14:00", title: "Cosmetics & Beauty Live Demos", desc: "Live demonstrations from cruelty-free and organic beauty brands, featuring sampling and product presentations." },
      { time: "16:00", title: "Designer Meet & Greet", desc: "Intimate sessions for guests to meet AXFW 2026 designers and learn about their sustainability practices and collections." },
      { time: "19:00", title: "Networking Evening Cocktail", desc: "VIP networking evening for sponsors, designers, buyers, and media with curated sustainable refreshments." },
    ],
  },
  {
    day: "Day 03",
    title: "Runway Day",
    subtitle: "The Grand AXFW 2026 Runway Show",
    color: "bg-secondary",
    textColor: "text-primary",
    events: [
      { time: "10:00", title: "Final Rehearsals", desc: "Models, designers, and production team conduct the final full rehearsal for the AXFW 2026 Grand Runway Show." },
      { time: "13:00", title: "VIP & Sponsor Luncheon", desc: "Exclusive pre-show lunch hosted for Green Patron and Eco Champion sponsors, media partners, and VIP guests." },
      { time: "15:00", title: "Press & Media Preview", desc: "Accredited press and influencers gain exclusive early access to the runway backstage and designer interviews." },
      { time: "18:00", title: "The Grand Runway Show", desc: "AXFW 2026 Grand Runway — Verdant Threads: The Future of Conscious Couture. Six designers. Six collections. One historic evening." },
      { time: "20:00", title: "Closing Awards Ceremony", desc: "Awards presented to the Most Innovative Collection, Best Sustainability Statement, and AXFW Emerging Designer of the Year." },
      { time: "21:00", title: "Celebration After-Party", desc: "Exclusive closing celebration for all AXFW 2026 participants, designers, sponsors, models, and media." },
    ],
  },
];

export function Schedule() {
  const [notifyEmail, setNotifyEmail] = useState("");
  const [notifySubmitted, setNotifySubmitted] = useState(false);

  const handleNotify = (e: React.FormEvent) => {
    e.preventDefault();
    if (notifyEmail) setNotifySubmitted(true);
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
          <div className="inline-flex items-center gap-2 bg-secondary/15 border border-secondary/40 px-5 py-2 mb-8">
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
            <span className="text-secondary text-xs uppercase tracking-[0.3em] font-bold">Coming Soon</span>
          </div>
          <h1 className="font-serif text-5xl md:text-7xl text-background mb-4">Event Schedule</h1>
          <p className="text-background/65 font-light max-w-xl mx-auto text-lg">
            Three transformative days of summits, exhibitions, and the grandest sustainable runway Abuja has ever seen.
          </p>
        </motion.div>
      </section>

      {/* Venue */}
      <section className="py-8 bg-secondary/8 border-b border-secondary/20">
        <div className="container mx-auto px-6 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-foreground/60 font-light">
          <span className="flex items-center gap-2">
            <CalendarDays className="w-4 h-4 text-primary" />
            November 2026 — Exact dates to be confirmed
          </span>
          <span className="hidden sm:block text-border">|</span>
          <span className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-primary" />
            Abuja, FCT Nigeria — Venue to be announced
          </span>
        </div>
      </section>

      {/* Schedule Days */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="space-y-20">
            {days.map((day, di) => (
              <motion.div
                key={day.day}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7 }}
              >
                <div className={`${day.color} ${day.textColor ?? "text-background"} p-8 md:p-12 mb-8`}>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <span className={`text-xs tracking-[0.3em] uppercase font-bold block mb-2 ${day.textColor ? "text-primary/60" : "text-background/50"}`}>
                        {day.day}
                      </span>
                      <h2 className={`font-serif text-3xl md:text-4xl ${day.textColor ?? "text-background"}`}>
                        {day.title}
                      </h2>
                    </div>
                    <p className={`text-sm font-light max-w-xs ${day.textColor ? "text-primary/70" : "text-background/65"}`}>
                      {day.subtitle}
                    </p>
                  </div>
                </div>

                <div className="space-y-0 border-l-2 border-border ml-4 md:ml-8">
                  {day.events.map((event, ei) => (
                    <motion.div
                      key={event.time}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: ei * 0.08 }}
                      className="relative pl-8 md:pl-12 pb-10 group"
                    >
                      <div className="absolute left-0 top-1 w-3 h-3 rounded-full bg-secondary border-2 border-secondary -translate-x-1/2 group-hover:scale-125 transition-transform" />
                      <div className="flex flex-col sm:flex-row sm:items-start sm:gap-8">
                        <div className="flex items-center gap-2 text-secondary font-bold text-sm tracking-widest uppercase mb-2 sm:mb-0 sm:w-20 shrink-0">
                          <Clock className="w-3.5 h-3.5" />
                          {event.time}
                        </div>
                        <div>
                          <h3 className="font-serif text-xl text-primary mb-2">{event.title}</h3>
                          <p className="text-foreground/65 font-light text-sm leading-relaxed max-w-2xl">
                            {event.desc}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Notify CTA */}
      <section className="py-20 bg-primary text-background text-center">
        <div className="container mx-auto px-6 max-w-lg">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-3xl text-background mb-4">
              Get Notified When Full Details Drop
            </h2>
            <p className="text-background/60 font-light mb-8">
              Be the first to know when the confirmed venue, exact dates, and ticketing details are released.
            </p>
            {notifySubmitted ? (
              <div className="flex items-center justify-center gap-3 text-secondary">
                <CheckCircle2 className="w-6 h-6" />
                <span className="font-medium">You're on the list — we'll be in touch!</span>
              </div>
            ) : (
              <form onSubmit={handleNotify} className="flex gap-0">
                <Input
                  type="email"
                  required
                  placeholder="your@email.com"
                  value={notifyEmail}
                  onChange={(e) => setNotifyEmail(e.target.value)}
                  className="rounded-none bg-background/10 border-background/30 text-background placeholder:text-background/40 focus-visible:ring-0 focus-visible:border-secondary flex-1"
                  data-testid="notify-email-input"
                />
                <Button
                  type="submit"
                  className="rounded-none bg-secondary text-primary hover:bg-white px-6 py-2 text-xs uppercase tracking-widest shrink-0"
                  data-testid="notify-submit"
                >
                  Notify Me
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
