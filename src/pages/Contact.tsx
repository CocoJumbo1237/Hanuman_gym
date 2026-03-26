import React from "react";
import { MapPin, Phone, Flame } from "lucide-react";

export default function Contact() {
  return (
    <div className="py-24 bg-background-dark min-h-screen flex items-center justify-center">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex justify-center mb-8">
          <div className="bg-primary/10 p-6 rounded-full">
            <Flame className="text-primary w-16 h-16" />
          </div>
        </div>
        <h1 className="text-5xl md:text-7xl font-bold uppercase mb-6">
          Zastav se <span className="text-primary">u nás</span>
        </h1>
        <p className="text-xl text-slate-400 mb-12 leading-relaxed">
          Nezáleží na tom, jestli jsi úplný začátečník nebo zkušený bojovník. 
          V Hanuman Gymu najdeš skvělou partu, profesionální přístup a místo, 
          kde můžeš posouvat své limity. Přijď si to zkusit na vlastní kůži!
        </p>

        <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
          <div className="bg-background-light/50 border border-primary/20 p-8 rounded-2xl flex flex-col items-center hover:border-primary/50 transition-colors">
            <MapPin className="w-10 h-10 text-primary mb-4" />
            <h3 className="text-xl font-bold text-white uppercase tracking-widest mb-2">Adresa</h3>
            <p className="text-slate-300 text-center">
              Opatovská 1754/14<br />
              149 00 Praha 4-Chodov
            </p>
          </div>
          
          <div className="bg-background-light/50 border border-primary/20 p-8 rounded-2xl flex flex-col items-center hover:border-primary/50 transition-colors">
            <Phone className="w-10 h-10 text-primary mb-4" />
            <h3 className="text-xl font-bold text-white uppercase tracking-widest mb-2">Telefon</h3>
            <p className="text-slate-300 text-center text-xl font-bold">
              727 885 199
            </p>
          </div>
        </div>

        <div className="mt-16">
          <a
            href="https://maps.google.com/?q=Opatovská+1754/14,+149+00+Praha+4-Chodov"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white font-bold rounded uppercase tracking-widest hover:brightness-110 transition-all shadow-[0_0_20px_rgba(139,0,0,0.3)]"
          >
            Otevřít v mapách
          </a>
        </div>
      </div>
    </div>
  );
}
