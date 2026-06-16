import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

const networkLinks = [
  { href: "/about", label: "About Us" },
  { href: "/gallery", label: "Gallery" },
  { href: "/impact", label: "Impact Areas" },
  { href: "/membership", label: "Membership" },
];

const axfwLinks = [
  { href: "/axfw2026", label: "The Concept" },
  { href: "/designers", label: "Designers" },
  { href: "/schedule", label: "Schedule" },
  { href: "/register", label: "Registration Hub" },
  { href: "/sponsorship", label: "Sponsorship" },
  { href: "/summit", label: "The Summit" },
  { href: "/press", label: "Press & Media" },
];

function NavDropdown({
  label,
  links,
  isScrolled,
  isHome,
}: {
  label: string;
  links: { href: string; label: string }[];
  isScrolled: boolean;
  isHome: boolean;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const [location] = useLocation();

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const isActive = links.some((l) => l.href === location);
  const textColor =
    isScrolled || !isHome
      ? isActive
        ? "text-secondary"
        : "text-background hover:text-secondary"
      : isActive
      ? "text-secondary"
      : "text-background/80 hover:text-background";

  return (
    <div ref={ref} className="relative" onMouseLeave={() => setOpen(false)}>
      <button
        className={`flex items-center gap-1 text-sm uppercase tracking-widest font-medium transition-colors ${textColor}`}
        onMouseEnter={() => setOpen(true)}
        onClick={() => setOpen((o) => !o)}
        data-testid={`nav-dropdown-${label.toLowerCase().replace(/\s/g, "-")}`}
      >
        {label}
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18 }}
            className="absolute top-full left-0 mt-3 w-52 bg-primary border border-secondary/20 shadow-2xl z-50"
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
              >
                <span
                  className={`block px-6 py-3 text-sm tracking-wider transition-colors hover:bg-secondary/10 hover:text-secondary ${
                    location === link.href ? "text-secondary" : "text-background"
                  }`}
                >
                  {link.label}
                </span>
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileNetworkOpen, setMobileNetworkOpen] = useState(false);
  const [mobileAxfwOpen, setMobileAxfwOpen] = useState(false);
  const isHome = location === "/";

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  const navTextClass =
    isScrolled || !isHome
      ? "text-background hover:text-secondary"
      : "text-background/80 hover:text-background";

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background text-foreground selection:bg-secondary selection:text-primary">
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-primary/96 backdrop-blur-md py-4 shadow-lg"
            : "bg-transparent py-5"
        }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between gap-8">
          <Link href="/" className="shrink-0">
            <span
              className={`font-serif text-2xl tracking-wider transition-colors ${
                isScrolled || !isHome ? "text-secondary" : "text-background"
              }`}
            >
              HOPE
              <span className="font-sans font-light tracking-widest text-xs align-middle ml-1">
                MAKERS
              </span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-7">
            <NavDropdown
              label="The Network"
              links={networkLinks}
              isScrolled={isScrolled}
              isHome={isHome}
            />
            <NavDropdown
              label="AXFW 2026"
              links={axfwLinks}
              isScrolled={isScrolled}
              isHome={isHome}
            />
            <Link href="/contact">
              <span className={`text-sm uppercase tracking-widest font-medium transition-colors ${navTextClass}`}>
                Contact
              </span>
            </Link>
            <Link href="/register">
              <Button
                className="rounded-none px-6 py-4 text-xs uppercase tracking-widest bg-secondary text-primary hover:bg-white shrink-0"
              >
                Register
              </Button>
            </Link>
          </nav>

          <button
            className={`lg:hidden p-2 ${isScrolled || !isHome ? "text-background" : "text-background"}`}
            onClick={() => setMobileMenuOpen(true)}
            data-testid="mobile-menu-open"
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
            className="fixed inset-0 z-50 bg-primary flex flex-col overflow-y-auto"
          >
            <div className="container mx-auto px-6 py-5 flex justify-between items-center shrink-0">
              <Link href="/" onClick={() => setMobileMenuOpen(false)}>
                <span className="font-serif text-2xl tracking-wider text-secondary">
                  HOPE
                  <span className="font-sans font-light tracking-widest text-xs align-middle ml-1">
                    MAKERS
                  </span>
                </span>
              </Link>
              <button
                className="p-2 text-background hover:text-secondary transition-colors"
                onClick={() => setMobileMenuOpen(false)}
                data-testid="mobile-menu-close"
              >
                <X className="w-7 h-7" />
              </button>
            </div>

            <nav className="flex-1 px-8 py-6 space-y-6">
              <div>
                <button
                  className="w-full flex items-center justify-between text-xs uppercase tracking-[0.25em] text-secondary/70 mb-3 font-bold"
                  onClick={() => setMobileNetworkOpen((o) => !o)}
                >
                  The Network
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform ${mobileNetworkOpen ? "rotate-180" : ""}`}
                  />
                </button>
                <AnimatePresence>
                  {mobileNetworkOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      {networkLinks.map((link) => (
                        <Link key={link.href} href={link.href}>
                          <span className="block py-3 text-xl font-serif text-background hover:text-secondary transition-colors border-b border-background/10">
                            {link.label}
                          </span>
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div>
                <button
                  className="w-full flex items-center justify-between text-xs uppercase tracking-[0.25em] text-secondary/70 mb-3 font-bold"
                  onClick={() => setMobileAxfwOpen((o) => !o)}
                >
                  AXFW 2026
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform ${mobileAxfwOpen ? "rotate-180" : ""}`}
                  />
                </button>
                <AnimatePresence>
                  {mobileAxfwOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      {axfwLinks.map((link) => (
                        <Link key={link.href} href={link.href}>
                          <span className="block py-3 text-xl font-serif text-background hover:text-secondary transition-colors border-b border-background/10">
                            {link.label}
                          </span>
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="border-t border-background/10 pt-6 space-y-4">
                <Link href="/contact">
                  <span className="block py-3 text-xl font-serif text-background hover:text-secondary transition-colors">
                    Contact
                  </span>
                </Link>
                <Link href="/register">
                  <Button className="w-full rounded-none py-5 text-sm uppercase tracking-widest bg-secondary text-primary hover:bg-white mt-4">
                    Register for AXFW
                  </Button>
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1">{children}</main>

      <footer className="bg-primary text-background pt-20 pb-10 border-t border-secondary/20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="lg:col-span-1">
              <Link href="/">
                <span className="font-serif text-3xl tracking-wider text-secondary inline-block mb-6">
                  HOPE
                  <span className="font-sans font-light tracking-widest text-xs align-middle ml-1">
                    MAKERS
                  </span>
                </span>
              </Link>
              <p className="text-background/65 max-w-xs mb-6 font-light leading-relaxed text-sm">
                Empowering the future of sustainable African fashion. Host of Abuja Xtra Fashion Week.
              </p>
              <p className="text-xs tracking-widest uppercase text-secondary/70">Style with Substance.</p>
            </div>

            <div>
              <h4 className="font-serif text-lg mb-6 text-secondary tracking-wide">The Network</h4>
              <ul className="space-y-3 font-light text-background/70 text-sm">
                {networkLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="hover:text-secondary transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-serif text-lg mb-6 text-secondary tracking-wide">AXFW 2026</h4>
              <ul className="space-y-3 font-light text-background/70 text-sm">
                {axfwLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="hover:text-secondary transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-serif text-lg mb-6 text-secondary tracking-wide">Contact</h4>
              <ul className="space-y-3 font-light text-background/70 text-sm">
                <li>info@hopemakers.org.ng</li>
                <li>+234-804-186-3465</li>
                <li>Abuja, FCT Nigeria</li>
                <li className="pt-2">
                  <Link href="/contact" className="hover:text-secondary transition-colors">Get in Touch</Link>
                </li>
                <li>
                  <Link href="/membership" className="text-secondary hover:text-background transition-colors font-medium">
                    Join — It's Free
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-background/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-light text-background/40">
            <p>&copy; 2026 HopeMakers Network. All rights reserved.</p>
            <p>Redefining Glamour through Sustainability.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
