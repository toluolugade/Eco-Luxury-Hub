import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, Leaf, TrendingUp, BookOpen, Users } from "lucide-react";
import heroImg from "@/assets/images/hero-1.png";
import aboutImg from "@/assets/images/about-hero.png";
import axfwImg from "@/assets/images/axfw-hero.png";

function CountdownTimer() {
  const target = new Date("2026-11-15T09:00:00").getTime();
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const tick = () => {
      const diff = target - Date.now();
      if (diff <= 0) return;
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="flex gap-6 md:gap-12 justify-center">
      {[
        { value: timeLeft.days, label: "Days" },
        { value: timeLeft.hours, label: "Hours" },
        { value: timeLeft.minutes, label: "Minutes" },
        { value: timeLeft.seconds, label: "Seconds" },
      ].map(({ value, label }) => (
        <div key={label} className="text-center">
          <div className="font-serif text-5xl md:text-7xl text-secondary tabular-nums">{pad(value)}</div>
          <div className="text-xs uppercase tracking-[0.25em] text-background/60 mt-2">{label}</div>
        </div>
      ))}
    </div>
  );
}

function AnimatedStat({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !started) setStarted(true); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    const duration = 1800;
    const steps = 60;
    const increment = value / steps;
    let current = 0;
    const id = setInterval(() => {
      current = Math.min(current + increment, value);
      setCount(Math.floor(current));
      if (current >= value) clearInterval(id);
    }, duration / steps);
    return () => clearInterval(id);
  }, [started, value]);

  return (
    <div ref={ref} className="text-center">
      <div className="font-serif text-4xl md:text-5xl text-secondary">
        {count}{suffix}
      </div>
      <div className="text-xs uppercase tracking-[0.2em] text-background/65 mt-2">{label}</div>
    </div>
  );
}

const objectives = [
  {
    icon: Leaf,
    title: "Eco-Innovation",
    description:
      "Highlight designers using recycled, organic, or ethically sourced materials across textiles, footwear, and cosmetics.",
  },
  {
    icon: TrendingUp,
    title: "Economic Empowerment",
    description:
      "Facilitate market access for 50+ female-led fashion and beauty brands, creating lasting commercial pathways.",
  },
  {
    icon: BookOpen,
    title: "Education & Advocacy",
    description:
      "Host the HopeMakers Network Annual Summit to bridge traditional craftsmanship with sustainable business scaling.",
  },
  {
    icon: Users,
    title: "Community Integration",
    description:
      "Recruit and train 100+ volunteers and models, fostering professional growth within the HopeMakers Network.",
  },
];

export function Home() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 800], [0, 160]);
  const opacity1 = useTransform(scrollY, [0, 400], [1, 0]);
  const [videoError, setVideoError] = useState(false);

  return (
    <div className="bg-background">
      {/* Hero Section — Video Background */}
      <section className="relative h-[100dvh] min-h-[640px] flex items-center justify-center overflow-hidden">
        <motion.div
          className="absolute inset-0 z-0"
          style={{ y: y1, opacity: opacity1 }}
        >
          <div className="absolute inset-0 bg-primary/55 z-10" />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/70 via-primary/30 to-background z-10" />
          {!videoError ? (
            <iframe
              className="absolute inset-0 w-full h-full pointer-events-none"
              src="https://www.youtube.com/embed/9bZkp7q19f0?autoplay=1&mute=1&loop=1&controls=0&showinfo=0&rel=0&playlist=9bZkp7q19f0&modestbranding=1"
              allow="autoplay; encrypted-media"
              style={{ transform: "scale(1.15)", transformOrigin: "center" }}
              onError={() => setVideoError(true)}
            />
          ) : (
            <img
              src={heroImg}
              alt="AXFW 2026"
              className="w-full h-full object-cover object-center"
            />
          )}
        </motion.div>

        <div className="relative z-20 container mx-auto px-6 text-center text-background mt-16">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.3 }}
          >
            <span className="text-secondary tracking-[0.35em] uppercase text-xs font-bold mb-6 block">
              HopeMakers Network Presents
            </span>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[1.05] mb-6 text-background">
              Style With{" "}
              <span className="italic text-secondary">Substance</span>
            </h1>
            <p className="text-lg md:text-xl font-light tracking-wide max-w-2xl mx-auto mb-4 text-background/85">
              Redefining Glamour through Sustainability.
            </p>
            <p className="text-sm tracking-[0.2em] uppercase text-secondary/90 mb-12">
              Abuja Xtra Fashion Week 2026 &mdash; Coming Soon
            </p>
            <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
              <Link href="/axfw2026">
                <Button
                  size="lg"
                  className="rounded-none bg-secondary text-primary hover:bg-white px-10 py-6 text-sm uppercase tracking-widest min-w-[200px]"
                  data-testid="hero-cta-axfw"
                >
                  Explore AXFW 2026
                </Button>
              </Link>
              <Link href="/membership">
                <Button
                  variant="outline"
                  size="lg"
                  className="rounded-none border-background/60 text-background hover:bg-background hover:text-primary px-10 py-6 text-sm uppercase tracking-widest min-w-[200px]"
                  data-testid="hero-cta-membership"
                >
                  Join the Network
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-px h-16 bg-gradient-to-b from-background/50 to-transparent mx-auto"
          />
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-16 bg-primary border-y border-secondary/20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <AnimatedStat value={150} suffix="+" label="Exhibitors" />
            <AnimatedStat value={100} suffix="+" label="Participants" />
            <AnimatedStat value={230} suffix="+" label="Brands" />
            <AnimatedStat value={100} suffix="+" label="Collections" />
          </div>
        </div>
      </section>

      {/* Two-Column Split — AXFW + Network */}
      <section className="py-28 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={axfwImg}
                  alt="Abuja Xtra Fashion Week"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 p-8">
                  <span className="text-secondary text-xs tracking-[0.3em] uppercase block mb-3">AXFW 2026</span>
                  <h2 className="font-serif text-3xl text-background leading-tight mb-4">
                    Verdant Threads:<br />The Future of Conscious Couture
                  </h2>
                  <Link href="/axfw2026">
                    <span className="inline-flex items-center gap-2 text-secondary text-sm uppercase tracking-widest hover:gap-4 transition-all">
                      Explore the Event <ArrowRight className="w-4 h-4" />
                    </span>
                  </Link>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8 }}
              className="relative bg-card border-l border-border"
            >
              <div className="aspect-[4/3] overflow-hidden relative">
                <img
                  src={aboutImg}
                  alt="HopeMakers Network"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 p-8">
                  <span className="text-secondary text-xs tracking-[0.3em] uppercase block mb-3">HopeMakers Network</span>
                  <h2 className="font-serif text-3xl text-background leading-tight mb-4">
                    A Pan-African Movement<br />Rooted in Abuja
                  </h2>
                  <Link href="/about">
                    <span className="inline-flex items-center gap-2 text-secondary text-sm uppercase tracking-widest hover:gap-4 transition-all">
                      Our Story <ArrowRight className="w-4 h-4" />
                    </span>
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <section className="py-8 bg-primary overflow-hidden border-y border-secondary/15">
        <div className="flex whitespace-nowrap">
          <motion.div
            animate={{ x: [0, -1200] }}
            transition={{ repeat: Infinity, duration: 22, ease: "linear" }}
            className="flex items-center gap-12 font-serif text-3xl md:text-5xl text-secondary/70"
          >
            {["Verdant Threads", "Eco Luxury", "Sustainable Fashion", "African Heritage", "Conscious Couture", "Style With Substance", "Verdant Threads", "Eco Luxury", "Sustainable Fashion", "African Heritage", "Conscious Couture", "Style With Substance"].map((t, i) => (
              <span key={i} className="flex items-center gap-12">
                {t}
                <span className="text-background/20 text-2xl">&bull;</span>
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Strategic Objectives */}
      <section className="py-28 bg-background">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-20"
          >
            <span className="text-primary tracking-[0.25em] uppercase text-xs font-bold mb-4 block">
              Our Strategic Objectives
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-primary">
              Built to Create <span className="italic text-secondary">Lasting Impact</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {objectives.map((obj, i) => (
              <motion.div
                key={obj.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className="bg-card border border-card-border p-8 group hover:border-secondary/40 transition-colors"
              >
                <div className="w-12 h-12 bg-primary/8 flex items-center justify-center mb-6 group-hover:bg-secondary/10 transition-colors">
                  <obj.icon className="w-6 h-6 text-primary group-hover:text-secondary transition-colors" />
                </div>
                <h3 className="font-serif text-xl text-primary mb-4">{obj.title}</h3>
                <p className="text-foreground/70 font-light text-sm leading-relaxed">{obj.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Countdown Block */}
      <section className="py-24 bg-primary text-background">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-secondary tracking-[0.3em] uppercase text-xs font-bold mb-6 block">
              Mark Your Calendar
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-background mb-4">
              AXFW 2026 is Coming
            </h2>
            <p className="text-background/65 font-light tracking-widest uppercase text-sm mb-16">
              November 2026 &mdash; Abuja, FCT Nigeria
            </p>
            <CountdownTimer />
            <div className="mt-16 flex flex-col sm:flex-row gap-5 justify-center">
              <Link href="/register">
                <Button className="rounded-none bg-secondary text-primary hover:bg-white px-10 py-6 text-sm uppercase tracking-widest">
                  Register Now
                </Button>
              </Link>
              <Link href="/sponsorship">
                <Button
                  variant="outline"
                  className="rounded-none border-background/40 text-background hover:bg-background hover:text-primary px-10 py-6 text-sm uppercase tracking-widest"
                >
                  Become a Sponsor
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Membership CTA Band */}
      <section className="py-20 bg-secondary/10 border-y border-secondary/20">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="font-serif text-3xl md:text-4xl text-primary mb-4">
              Become a Member &mdash; It's Free
            </h2>
            <p className="text-foreground/70 font-light max-w-xl mx-auto mb-8">
              Join a growing community of women shaping the future of sustainable African fashion.
            </p>
            <Link href="/membership">
              <Button className="rounded-none bg-primary text-background hover:bg-secondary hover:text-primary px-10 py-5 text-sm uppercase tracking-widest">
                Join HopeMakers Network
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
