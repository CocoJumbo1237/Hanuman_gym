import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowLeft } from "lucide-react";

export default function ThaiBox() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="py-24 bg-background-dark min-h-screen"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/" className="inline-flex items-center text-primary hover:text-white mb-8 transition-colors">
          <ArrowLeft className="w-5 h-5 mr-2" /> Zpět na hlavní stránku
        </Link>
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h1 className="text-5xl md:text-7xl font-bold uppercase mb-6">Thajský <span className="text-primary">Box</span></h1>
            <p className="text-xl text-slate-400 mb-8 leading-relaxed">
              Muay Thai, známé jako „umění osmi končetin“, využívá pěsti, lokty, kolena a holeně. Naše lekce pokrývají vše od základních úderů až po pokročilou práci v klinči a sparing.
            </p>
            <ul className="space-y-4 mb-8 text-slate-300">
              <li className="flex items-center gap-3">
                <CheckCircle2 className="text-primary w-6 h-6" />
                <span className="text-lg">Profesionální práce na pytli a lapách</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="text-primary w-6 h-6" />
                <span className="text-lg">Zlepšení fyzické kondice a vytrvalosti</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="text-primary w-6 h-6" />
                <span className="text-lg">Techniky klinče a strhů</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="text-primary w-6 h-6" />
                <span className="text-lg">Taktika a strategie boje pro zápasníky</span>
              </li>
            </ul>
            <div className="bg-background-light p-6 rounded-lg border border-primary/20">
              <h3 className="text-xl font-bold mb-2">Pro koho je trénink vhodný?</h3>
              <p className="text-slate-400">
                Tréninky jsou rozdělené pro úplné nováčky i zkušené závodníky. Nemusíte mít žádné předchozí zkušenosti, vše vás postupně naučíme.
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-primary"></div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-4 border-r-4 border-primary"></div>
            <img
              alt="Thai Boxing Training"
              className="rounded-lg shadow-2xl w-full h-full object-cover relative z-10"
              src="/thai.png"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
