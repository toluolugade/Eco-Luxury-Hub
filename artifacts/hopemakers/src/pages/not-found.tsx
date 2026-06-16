import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-primary text-background flex flex-col items-center justify-center p-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="font-serif text-8xl md:text-9xl text-secondary mb-8">404</h1>
        <h2 className="font-serif text-3xl md:text-4xl mb-6">Page Not Found</h2>
        <p className="text-background/70 font-light text-lg mb-12 max-w-md mx-auto">
          The page you are looking for has been moved, removed, or never existed.
        </p>
        <Link href="/">
          <Button variant="secondary" className="rounded-none bg-secondary text-primary hover:bg-white px-8 py-6 uppercase tracking-widest">
            Return Home
          </Button>
        </Link>
      </motion.div>
    </div>
  );
}
