import React, { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  const navLinks = [
    { href: "/about", label: "About" },
    { href: "/axfw2026", label: "AXFW 2026" },
    { href: "/designers", label: "Designers" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background text-foreground selection:bg-secondary selection:text-primary">
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-primary/95 backdrop-blur-md py-4 shadow-md" : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <Link href="/" className="group">
            <span className={`font-serif text-2xl tracking-wider transition-colors ${
              isScrolled || location !== "/" ? "text-secondary" : "text-background"
            }`}>
              HOPE<span className="font-sans font-light tracking-widest text-sm align-middle ml-1">MAKERS</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="group relative">
                <span className={`text-sm uppercase tracking-widest font-medium transition-colors ${
                  location === link.href ? "text-secondary" : 
                  (isScrolled || location !== "/" ? "text-background hover:text-secondary" : "text-background/80 hover:text-background")
                }`}>
                  {link.label}
                </span>
                {location === link.href && (
                  <motion.div 
                    layoutId="nav-indicator"
                    className="absolute -bottom-2 left-0 right-0 h-0.5 bg-secondary"
                  />
                )}
              </Link>
            ))}
            <Link href="/register">
              <Button 
                variant={isScrolled || location !== "/" ? "default" : "secondary"} 
                className={`rounded-none px-6 py-5 text-sm uppercase tracking-widest ${
                  !(isScrolled || location !== "/") && "bg-secondary text-primary hover:bg-white"
                }`}
              >
                Register
              </Button>
            </Link>
          </nav>

          <button 
            className={`md:hidden p-2 ${isScrolled || location !== "/" ? "text-background" : "text-background"}`}
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-0 z-50 bg-primary flex flex-col"
          >
            <div className="container mx-auto px-6 py-6 flex justify-between items-center">
              <Link href="/">
                <span className="font-serif text-2xl tracking-wider text-secondary">
                  HOPE<span className="font-sans font-light tracking-widest text-sm align-middle ml-1">MAKERS</span>
                </span>
              </Link>
              <button 
                className="p-2 text-background hover:text-secondary transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                <X className="w-8 h-8" />
              </button>
            </div>
            <nav className="flex-1 flex flex-col justify-center items-center gap-8 p-6">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  <span className={`text-3xl font-serif tracking-wide ${
                    location === link.href ? "text-secondary" : "text-background"
                  }`}>
                    {link.label}
                  </span>
                </Link>
              ))}
              <div className="h-px w-24 bg-secondary/30 my-4" />
              <Link href="/register">
                <Button variant="secondary" className="rounded-none px-8 py-6 text-lg uppercase tracking-widest bg-secondary text-primary hover:bg-white">
                  Register for AXFW
                </Button>
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1">
        {children}
      </main>

      <footer className="bg-primary text-background py-20 mt-auto border-t border-secondary/20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <Link href="/">
                <span className="font-serif text-3xl tracking-wider text-secondary inline-block mb-6">
                  HOPE<span className="font-sans font-light tracking-widest text-sm align-middle ml-1">MAKERS</span>
                </span>
              </Link>
              <p className="text-background/70 max-w-md mb-8 font-light leading-relaxed">
                A Nigerian cultural powerhouse driving the creative economy forward through sustainable practices and community impact. Host of the Abuja Xtra Fashion Week.
              </p>
            </div>
            
            <div>
              <h4 className="font-serif text-xl mb-6 text-secondary tracking-wide">Explore</h4>
              <ul className="space-y-4 font-light text-background/80">
                <li><Link href="/about" className="hover:text-secondary transition-colors">About Us</Link></li>
                <li><Link href="/axfw2026" className="hover:text-secondary transition-colors">AXFW 2026</Link></li>
                <li><Link href="/designers" className="hover:text-secondary transition-colors">Designers</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-serif text-xl mb-6 text-secondary tracking-wide">Connect</h4>
              <ul className="space-y-4 font-light text-background/80">
                <li><Link href="/register" className="hover:text-secondary transition-colors">Attend</Link></li>
                <li><Link href="/contact" className="hover:text-secondary transition-colors">Partner With Us</Link></li>
                <li><Link href="/contact" className="hover:text-secondary transition-colors">Contact</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-background/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm font-light text-background/50">
            <p>&copy; 2025 HopeMakers Network. All rights reserved.</p>
            <p>Designed for the Earth.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
