import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowLeft, Activity } from "lucide-react";

export default function BJJ() {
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
            <h1 className="text-5xl md:text-7xl font-bold uppercase mb-6">Jiu-<span className="text-primary">Jitsu</span></h1>
            <p className="text-xl text-slate-400 mb-8 leading-relaxed">
              Ovládni umění páky a kontroly na zemi. Náš BJJ program se zaměřuje na techniku, tlak a strategii, vhodný jak pro sebeobranu, tak pro soutěže na vysoké úrovni.
            </p>
            <ul className="space-y-4 mb-8 text-slate-300">
              <li className="flex items-center gap-3">
                <CheckCircle2 className="text-primary w-6 h-6" />
                <span className="text-lg">Základy a pokročilí (Gi)</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="text-primary w-6 h-6" />
                <span className="text-lg">No-Gi Submission Grappling</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="text-primary w-6 h-6" />
                <span className="text-lg">Strategické sparingy (Rolling)</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="text-primary w-6 h-6" />
                <span className="text-lg">Sebeobrana a kontrola útočníka</span>
              </li>
            </ul>
            <div className="bg-background-light p-6 rounded-lg border border-primary/20">
              <h3 className="text-xl font-bold mb-2">Pro koho je trénink vhodný?</h3>
              <p className="text-slate-400">
                BJJ je šachy lidského těla. Je vhodné pro muže i ženy všech věkových kategorií, protože nevyužívá hrubou sílu, ale techniku a páky.
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-primary"></div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-4 border-r-4 border-primary"></div>
            <img
              src="/bjj.png"
              alt="BJJ Training"
              className="rounded-lg shadow-2xl w-full h-full object-cover relative z-10"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
