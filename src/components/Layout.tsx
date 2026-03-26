import React, { useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { Menu, Flame, MapPin, Facebook, Instagram, Phone, Mail } from "lucide-react";
import { motion } from "motion/react";

export default function Layout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen bg-background-dark text-slate-100 antialiased font-sans flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-primary/20 bg-background-dark/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            <Link to="/" className="flex items-center gap-3 group">
              <img src="/logo.png" alt="Hanuman Gym Logo" className="h-12 w-auto object-contain transition-transform group-hover:scale-105" />
              <span className="text-2xl font-bold tracking-tight uppercase text-slate-100">
                Hanuman <span className="text-primary">Gym</span>
              </span>
            </Link>
            <nav className="hidden md:flex items-center gap-6 lg:gap-8">
              {[
                { name: "DOMŮ", to: "/" },
                { name: "ROZVRH", href: "/#schedule" },
                { name: "CENÍK", href: "/#pricing" },
                { name: "THAI BOX", to: "/thaibox" },
                { name: "BJJ", to: "/bjj" },
                { name: "MMA", to: "/mma" },
                { name: "VIDEO LEKCE", to: "/video-lekce" },
                { name: "E-SHOP", to: "/produkty" },
                { name: "KONTAKT", to: "/kontakt" },
              ].map((link) => (
                link.to ? (
                  <Link
                    key={link.name}
                    className="relative text-[11px] lg:text-xs font-bold tracking-[0.2em] text-slate-400 hover:text-white transition-colors group overflow-hidden"
                    to={link.to}
                  >
                    <motion.span
                      whileHover={{ scale: 1.05 }}
                      transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    >
                      {link.name}
                    </motion.span>
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></span>
                  </Link>
                ) : (
                  <a
                    key={link.name}
                    className="relative text-[11px] lg:text-xs font-bold tracking-[0.2em] text-slate-400 hover:text-white transition-colors group overflow-hidden"
                    href={link.href}
                  >
                    <motion.span
                      whileHover={{ scale: 1.05 }}
                      transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    >
                      {link.name}
                    </motion.span>
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></span>
                  </a>
                )
              ))}
            </nav>
            <div className="flex items-center">
              <button
                className="ml-4 md:hidden p-2"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-background-dark border-b border-primary/20 px-4 py-4 flex flex-col gap-4">
            <Link
              className="text-sm font-semibold tracking-wide hover:text-primary transition-colors"
              to="/"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              DOMŮ
            </Link>
            <a
              className="text-sm font-semibold tracking-wide hover:text-primary transition-colors"
              href="/#schedule"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              ROZVRH
            </a>
            <a
              className="text-sm font-semibold tracking-wide hover:text-primary transition-colors"
              href="/#pricing"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              CENÍK
            </a>
            <Link
              className="text-sm font-semibold tracking-wide hover:text-primary transition-colors"
              to="/thaibox"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              THAI BOX
            </Link>
            <Link
              className="text-sm font-semibold tracking-wide hover:text-primary transition-colors"
              to="/bjj"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              BJJ
            </Link>
            <Link
              className="text-sm font-semibold tracking-wide hover:text-primary transition-colors"
              to="/mma"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              MMA
            </Link>
            <Link
              className="text-sm font-semibold tracking-wide hover:text-primary transition-colors"
              to="/video-lekce"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              VIDEO LEKCE
            </Link>
            <Link
              className="text-sm font-semibold tracking-wide hover:text-primary transition-colors"
              to="/produkty"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              E-SHOP
            </Link>
            <Link
              className="text-sm font-semibold tracking-wide hover:text-primary transition-colors"
              to="/kontakt"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              KONTAKT
            </Link>
          </div>
        )}
      </header>

      <main className="flex-grow">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2, ease: "easeInOut" }}
        >
          <Outlet />
        </motion.div>
      </main>

      {/* Footer */}
      <footer
        className="bg-background-dark border-t border-primary/20 pt-16 pb-8"
        id="contact"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-3 mb-6 group">
                <img src="/logo.png" alt="Hanuman Gym Logo" className="h-10 w-auto object-contain transition-transform group-hover:scale-105" />
                <span className="text-2xl font-bold tracking-tight uppercase text-slate-100">
                  Hanuman <span className="text-primary">Gym</span>
                </span>
              </div>
              <p className="text-slate-400 mb-6 max-w-sm">
                Přední akademie bojových umění specializující se na Muay Thai a
                BJJ. Založil Petr Macháček.
              </p>
              <div className="flex gap-4">
                <a
                  className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary transition-colors"
                  href="https://www.instagram.com/hanumangymprague/?hl=cs"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary transition-colors"
                  href="https://www.facebook.com/p/Hanuman-Gym-Prague-100063718441597/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6 uppercase tracking-widest">
                Rychlé odkazy
              </h4>
              <ul className="space-y-4 text-slate-400">
                <li>
                  <a
                    className="hover:text-primary transition-colors"
                    href="/#schedule"
                  >
                    Rozvrh
                  </a>
                </li>
                <li>
                  <a
                    className="hover:text-primary transition-colors"
                    href="/#pricing"
                  >
                    Ceník
                  </a>
                </li>
                <li>
                  <Link
                    className="hover:text-primary transition-colors"
                    to="/thaibox"
                  >
                    Thai Box
                  </Link>
                </li>
                <li>
                  <Link
                    className="hover:text-primary transition-colors"
                    to="/bjj"
                  >
                    BJJ
                  </Link>
                </li>
                <li>
                  <Link
                    className="hover:text-primary transition-colors"
                    to="/mma"
                  >
                    MMA
                  </Link>
                </li>
                <li>
                  <Link
                    className="hover:text-primary transition-colors"
                    to="/video-lekce"
                  >
                    Video lekce
                  </Link>
                </li>
                <li>
                  <Link
                    className="hover:text-primary transition-colors"
                    to="/produkty"
                  >
                    E-shop
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6 uppercase tracking-widest">
                Kontakt
              </h4>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <p className="text-slate-400">Opatovská 1754/14<br/>149 00 Praha 4-Chodov</p>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-primary shrink-0" />
                  <p className="text-white font-bold">727 885 199</p>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-primary shrink-0" />
                  <p className="text-primary font-bold">info@hanumangym.com</p>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-sm">
            <p>© 2024 Hanuman Gym. Všechna práva vyhrazena.</p>
            <div className="flex gap-8">
              <a className="hover:text-slate-300" href="#">
                Zásady ochrany osobních údajů
              </a>
              <a className="hover:text-slate-300" href="#">
                Podmínky služby
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
