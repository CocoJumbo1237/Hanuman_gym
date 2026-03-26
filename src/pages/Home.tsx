import React, { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Swords,
  Shield,
  CheckCircle2,
  Check,
  Quote,
  Crosshair,
  Ticket,
  CalendarDays,
} from "lucide-react";
import CTAPopup from "../components/CTAPopup";

export default function Home() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    }
  }, [location]);

  return (
    <main>
      <section className="relative h-auto md:h-[85vh] w-full flex items-center justify-center overflow-hidden bg-black">
        <div className="w-full aspect-video md:aspect-auto md:h-full">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-contain md:object-cover"
          >
            <source src="/hero-video.mp4" type="video/mp4" />
            Váš prohlížeč nepodporuje přehrávání videa.
          </video>
        </div>
        <div className="absolute inset-0 bg-background-dark/5 z-10 pointer-events-none"></div>
      </section>

      <CTAPopup />

      <motion.section 
        className="py-12 md:py-24 bg-background-dark" 
        id="about"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-primary"></div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-4 border-r-4 border-primary"></div>
              <img
                alt="Trenér Petr Macháček"
                className="rounded-lg shadow-2xl w-full transition-all duration-700 relative z-10"
                src="/about-me.jpg"
              />
            </div>
            <div className="flex flex-col space-y-6">
              <div className="flex items-center gap-2">
                <div className="h-1 w-12 bg-primary"></div>
                <span className="text-primary font-bold uppercase tracking-widest">
                  Hlavní trenér
                </span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Trenér Petr Macháček
              </h2>
              <p className="text-lg text-slate-400 leading-relaxed mb-4">
                Petr Macháček je renomovaný český trenér bojových sportů, specializující se na smíšená bojová umění (MMA). S dlouholetými zkušenostmi a hlubokým porozuměním technikám bojových sportů se stal klíčovým mentorem pro řadu úspěšných sportovců.
              </p>
              <p className="text-lg text-slate-400 leading-relaxed">
                Jeho tréninkový přístup kombinuje náročnou fyzickou přípravu s precizními technickými dovednostmi, které pomáhají jeho svěřencům dosahovat vynikajících výsledků nejen na domácí scéně, ale i na mezinárodních soutěžích. Díky individuálnímu přístupu ke každému sportovci a pečlivému plánování tréninků, vytváří ideální podmínky pro růst, zlepšení a dosažení vrcholových výkonů. Petr Macháček je synonymem pro disciplínu, odhodlání a úspěch v oblasti bojových sportů.
              </p>
              <div className="pt-4">
                <Link to="/trener" className="flex items-center gap-2 text-primary font-bold text-lg group">
                  PŘEČÍST CELÝ PŘÍBĚH
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      <CTAPopup />

      <motion.section 
        className="py-12 md:py-24 bg-background-light" 
        id="classes"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold uppercase mb-4">
              Naše hlavní disciplíny
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              Ovládni nejefektivnější úderová a úchopová umění na světě s
              našimi programy vedenými experty.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Thai Boxing */}
            <div className="group relative overflow-hidden rounded-xl bg-background-dark border border-primary/20 p-8 flex flex-col items-center text-center transition-all hover:border-primary">
              <div className="bg-primary/10 p-6 rounded-full mb-8 group-hover:bg-primary transition-colors">
                <Swords className="text-primary group-hover:text-white w-12 h-12" />
              </div>
              <h3 className="text-3xl font-bold mb-4">Thajský box</h3>
              <p className="text-slate-400 mb-8 leading-relaxed">
                Muay Thai, známé jako „umění osmi končetin“, využívá pěsti,
                lokty, kolena a holeně. Naše lekce pokrývají vše od základních
                úderů až po pokročilou práci v klinči a sparing.
              </p>
              <ul className="text-sm text-slate-300 space-y-2 mb-8">
                <li className="flex items-center gap-2 justify-center">
                  <CheckCircle2 className="text-primary w-4 h-4" />{" "}
                  Profesionální práce na pytli
                </li>
                <li className="flex items-center gap-2 justify-center">
                  <CheckCircle2 className="text-primary w-4 h-4" /> Technické
                  tréninky na lapách
                </li>
                <li className="flex items-center gap-2 justify-center">
                  <CheckCircle2 className="text-primary w-4 h-4" /> Kondiční
                  příprava celého těla
                </li>
              </ul>
              <Link to="/thaibox" className="mt-auto w-full py-3 bg-primary/20 hover:bg-primary text-white font-bold rounded transition-colors uppercase tracking-widest text-sm inline-block">
                Zobrazit detaily lekce
              </Link>
            </div>
            {/* BJJ */}
            <div className="group relative overflow-hidden rounded-xl bg-background-dark border border-primary/20 p-8 flex flex-col items-center text-center transition-all hover:border-primary">
              <div className="bg-primary/10 p-6 rounded-full mb-8 group-hover:bg-primary transition-colors">
                <Shield className="text-primary group-hover:text-white w-12 h-12" />
              </div>
              <h3 className="text-3xl font-bold mb-4">Jiu-Jitsu</h3>
              <p className="text-slate-400 mb-8 leading-relaxed">
                Ovládni umění páky a kontroly na zemi. Náš BJJ program se
                zaměřuje na techniku, tlak a strategii, vhodný jak pro
                sebeobranu, tak pro soutěže na vysoké úrovni.
              </p>
              <ul className="text-sm text-slate-300 space-y-2 mb-8">
                <li className="flex items-center gap-2 justify-center">
                  <CheckCircle2 className="text-primary w-4 h-4" /> Základy a
                  pokročilí (Gi)
                </li>
                <li className="flex items-center gap-2 justify-center">
                  <CheckCircle2 className="text-primary w-4 h-4" /> No-Gi
                  Submission Grappling
                </li>
                <li className="flex items-center gap-2 justify-center">
                  <CheckCircle2 className="text-primary w-4 h-4" />{" "}
                  Strategické sparingy (Rolling)
                </li>
              </ul>
              <Link to="/bjj" className="mt-auto w-full py-3 bg-primary/20 hover:bg-primary text-white font-bold rounded transition-colors uppercase tracking-widest text-sm inline-block">
                Zobrazit detaily lekce
              </Link>
            </div>
            {/* MMA */}
            <div className="group relative overflow-hidden rounded-xl bg-background-dark border border-primary/20 p-8 flex flex-col items-center text-center transition-all hover:border-primary">
              <div className="bg-primary/10 p-6 rounded-full mb-8 group-hover:bg-primary transition-colors">
                <Crosshair className="text-primary group-hover:text-white w-12 h-12" />
              </div>
              <h3 className="text-3xl font-bold mb-4">MMA</h3>
              <p className="text-slate-400 mb-8 leading-relaxed">
                Smíšená bojová umění spojují to nejlepší z postojových a zemařských disciplín. Komplexní příprava pro moderní bojovníky.
              </p>
              <ul className="text-sm text-slate-300 space-y-2 mb-8">
                <li className="flex items-center gap-2 justify-center">
                  <CheckCircle2 className="text-primary w-4 h-4" /> Komplexní bojový styl
                </li>
                <li className="flex items-center gap-2 justify-center">
                  <CheckCircle2 className="text-primary w-4 h-4" /> Takedowny a obrana
                </li>
                <li className="flex items-center gap-2 justify-center">
                  <CheckCircle2 className="text-primary w-4 h-4" /> Ground and pound
                </li>
              </ul>
              <Link to="/mma" className="mt-auto w-full py-3 bg-primary/20 hover:bg-primary text-white font-bold rounded transition-colors uppercase tracking-widest text-sm inline-block">
                Zobrazit detaily lekce
              </Link>
            </div>
          </div>
        </div>
      </motion.section>

      <CTAPopup />

      <motion.section 
        className="py-12 md:py-24 bg-background-dark" 
        id="schedule"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold uppercase mb-4">
              Týdenní rozvrh
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              Najdi svůj rytmus a připoj se k našim lekcím vedeným experty v
              průběhu celého týdne.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Po, St, Pa */}
            <div className="bg-background-dark border border-slate-800 rounded-2xl p-8">
              <h3 className="text-2xl font-black uppercase text-white mb-6 border-b border-slate-800 pb-4">Pondělí, Středa, Pátek</h3>
              <div className="space-y-6">
                <div className="flex gap-6 items-start">
                  <div className="text-primary font-mono font-bold text-lg pt-1">17:30 - 19:00</div>
                  <div>
                    <h4 className="text-xl font-bold text-white uppercase tracking-wider">THAIBOX</h4>
                    <p className="text-slate-400">Nováčci + Závodníci</p>
                  </div>
                </div>
                <div className="flex gap-6 items-start">
                  <div className="text-primary font-mono font-bold text-lg pt-1">19:00 - 20:30</div>
                  <div>
                    <h4 className="text-xl font-bold text-white uppercase tracking-wider">MMA</h4>
                    <p className="text-slate-400">Nováčci + Závodníci</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Ut, Ct */}
            <div className="bg-background-dark border border-slate-800 rounded-2xl p-8">
              <h3 className="text-2xl font-black uppercase text-white mb-6 border-b border-slate-800 pb-4">Úterý, Čtvrtek</h3>
              <div className="space-y-6">
                <div className="flex gap-6 items-start">
                  <div className="text-primary font-mono font-bold text-lg pt-1">16:00 - 17:30</div>
                  <div>
                    <h4 className="text-xl font-bold text-white uppercase tracking-wider">BJJ</h4>
                    <p className="text-slate-400">Děti + Začátečníci</p>
                  </div>
                </div>
                <div className="flex gap-6 items-start">
                  <div className="text-primary font-mono font-bold text-lg pt-1">17:30 - 19:00</div>
                  <div>
                    <h4 className="text-xl font-bold text-white uppercase tracking-wider">BJJ</h4>
                    <p className="text-slate-400">Pokročilí</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      <CTAPopup />

      <motion.section 
        className="py-12 md:py-24 bg-background-light" 
        id="pricing"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold uppercase mb-4">
              Ceník
            </h2>
            <p className="text-slate-500">
              Vyber si úroveň, která odpovídá tvým tréninkovým cílům.
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* THAIBOX + MMA Vstupy */}
            <div className="relative bg-background-dark rounded-2xl border border-primary/20 overflow-hidden group hover:border-primary/50 transition-colors duration-300 shadow-xl">
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none">
                <Ticket className="w-48 h-48 text-primary transform rotate-12 translate-x-8 -translate-y-8" />
              </div>
              <div className="p-8 md:p-10 relative z-10">
                <div className="flex items-center gap-4 mb-8">
                  <div className="bg-primary/10 p-3 rounded-xl">
                    <Ticket className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-black text-white uppercase tracking-widest">
                    Vstupy & Permanentky
                  </h3>
                </div>
                
                <div className="space-y-3">
                  <div className="group/item flex flex-col sm:flex-row sm:justify-between sm:items-end p-5 rounded-xl bg-background-light/50 hover:bg-primary/10 transition-all border-l-4 border-transparent hover:border-primary">
                    <div>
                      <div className="text-xl font-bold text-slate-200 uppercase tracking-wide">1 Vstup</div>
                      <div className="text-sm text-slate-500 mt-1">Základní jednorázový vstup</div>
                    </div>
                    <div className="text-3xl font-black text-primary mt-2 sm:mt-0">250 Kč</div>
                  </div>
                  
                  <div className="group/item flex flex-col sm:flex-row sm:justify-between sm:items-end p-5 rounded-xl bg-background-light/50 hover:bg-primary/10 transition-all border-l-4 border-transparent hover:border-primary">
                    <div>
                      <div className="text-xl font-bold text-slate-200 uppercase tracking-wide">1 Vstup <span className="text-primary">"STUDENT"</span></div>
                      <div className="text-sm text-slate-500 mt-1">S platným studentským průkazem</div>
                    </div>
                    <div className="text-3xl font-black text-primary mt-2 sm:mt-0">150 Kč</div>
                  </div>

                  <div className="group/item flex flex-col sm:flex-row sm:justify-between sm:items-end p-5 rounded-xl bg-background-light/50 hover:bg-primary/10 transition-all border-l-4 border-transparent hover:border-primary">
                    <div>
                      <div className="text-xl font-bold text-slate-200 uppercase tracking-wide">10 Vstupů</div>
                      <div className="text-sm text-slate-500 mt-1">Zvýhodněná permanentka</div>
                    </div>
                    <div className="text-3xl font-black text-primary mt-2 sm:mt-0">1 700 Kč</div>
                  </div>

                  <div className="group/item flex flex-col sm:flex-row sm:justify-between sm:items-end p-5 rounded-xl bg-background-light/50 hover:bg-primary/10 transition-all border-l-4 border-transparent hover:border-primary">
                    <div>
                      <div className="text-xl font-bold text-slate-200 uppercase tracking-wide">25 Vstupů</div>
                      <div className="text-sm text-slate-500 mt-1">Pro pravidelné bojovníky</div>
                    </div>
                    <div className="text-3xl font-black text-primary mt-2 sm:mt-0">3 000 Kč</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Měsíční členství */}
            <div className="relative bg-background-dark rounded-2xl border border-primary/20 overflow-hidden group hover:border-primary/50 transition-colors duration-300 shadow-xl">
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none">
                <CalendarDays className="w-48 h-48 text-primary transform -rotate-12 translate-x-8 -translate-y-8" />
              </div>
              <div className="p-8 md:p-10 relative z-10">
                <div className="flex items-center gap-4 mb-8">
                  <div className="bg-primary/10 p-3 rounded-xl">
                    <CalendarDays className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-black text-white uppercase tracking-widest">
                    Měsíční Členství
                  </h3>
                </div>
                
                <div className="space-y-3">
                  <div className="group/item flex flex-col sm:flex-row sm:justify-between sm:items-end p-5 rounded-xl bg-background-light/50 hover:bg-primary/10 transition-all border-l-4 border-transparent hover:border-primary">
                    <div>
                      <div className="text-xl font-bold text-slate-200 uppercase tracking-wide">Děti do 15 let</div>
                      <div className="text-sm text-slate-500 mt-1">Základní měsíční poplatek</div>
                    </div>
                    <div className="text-3xl font-black text-primary mt-2 sm:mt-0">500 Kč</div>
                  </div>
                  
                  <div className="group/item flex flex-col sm:flex-row sm:justify-between sm:items-end p-5 rounded-xl bg-background-light/50 hover:bg-primary/10 transition-all border-l-4 border-transparent hover:border-primary">
                    <div>
                      <div className="text-xl font-bold text-slate-200 uppercase tracking-wide flex items-center gap-2">
                        Děti do 15 let
                        <span className="bg-primary text-white text-xs px-2 py-0.5 rounded font-bold">POLOLETÍ</span>
                      </div>
                      <div className="text-sm text-slate-500 mt-1">Zvýhodněné na 6 měsíců</div>
                    </div>
                    <div className="text-3xl font-black text-primary mt-2 sm:mt-0">2 500 Kč</div>
                  </div>

                  <div className="group/item flex flex-col sm:flex-row sm:justify-between sm:items-end p-5 rounded-xl bg-background-light/50 hover:bg-primary/10 transition-all border-l-4 border-transparent hover:border-primary">
                    <div>
                      <div className="text-xl font-bold text-slate-200 uppercase tracking-wide">Junioři 16-18 let</div>
                      <div className="text-sm text-slate-500 mt-1">Měsíční poplatek</div>
                    </div>
                    <div className="text-3xl font-black text-primary mt-2 sm:mt-0">800 Kč</div>
                  </div>

                  <div className="group/item flex flex-col sm:flex-row sm:justify-between sm:items-end p-5 rounded-xl bg-background-light/50 hover:bg-primary/10 transition-all border-l-4 border-transparent hover:border-primary">
                    <div>
                      <div className="text-xl font-bold text-slate-200 uppercase tracking-wide">Dospělí</div>
                      <div className="text-sm text-slate-500 mt-1">Základní měsíční členství</div>
                    </div>
                    <div className="text-3xl font-black text-primary mt-2 sm:mt-0">1 500 Kč</div>
                  </div>

                  <div className="group/item flex flex-col sm:flex-row sm:justify-between sm:items-end p-5 rounded-xl bg-background-light/50 hover:bg-primary/10 transition-all border-l-4 border-transparent hover:border-primary">
                    <div>
                      <div className="text-xl font-bold text-slate-200 uppercase tracking-wide">THAIBOX + MMA</div>
                      <div className="text-sm text-slate-500 mt-1">Kombinované členství pro dospělé</div>
                    </div>
                    <div className="text-3xl font-black text-primary mt-2 sm:mt-0">1 800 Kč</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      <CTAPopup />

      <motion.section 
        className="py-12 md:py-24 bg-background-dark" 
        id="reviews"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="flex justify-center items-center gap-4 mb-4">
              <svg className="w-10 h-10" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              <h2 className="text-4xl md:text-5xl font-bold uppercase">
                Hodnocení
              </h2>
            </div>
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="text-3xl font-bold text-white">4.9</span>
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-6 h-6 text-yellow-400 fill-yellow-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                ))}
              </div>
            </div>
            <p className="text-slate-500">
              Podívejte se, co o nás říkají naši bojovníci na Google.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12 items-start">
            {/* Review 1 */}
            <div className="bg-background-light/50 p-8 rounded-2xl border border-primary/10 hover:border-primary/30 transition-colors">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-slate-700 rounded-full flex items-center justify-center text-white font-bold text-xl">M</div>
                <div>
                  <div className="font-bold text-white">Matouš „oneerichie“ Richter</div>
                  <div className="text-sm text-slate-400">Před 4 měsíci</div>
                </div>
              </div>
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                ))}
              </div>
              <p className="text-slate-300 leading-relaxed">
                „Několik tréninků za sebou a už teď vím že chci jednou zápasit pod Hanumanem. Doporučuju všem začátečníkům ale i pokročilým. EJ KHRU!!“
              </p>
            </div>

            {/* Review 2 - Highlighted */}
            <div className="bg-background-light/80 p-8 rounded-2xl border border-primary/40 shadow-[0_0_30px_rgba(139,0,0,0.15)] transform md:-translate-y-6 relative z-10">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl">J</div>
                <div>
                  <div className="font-bold text-white">Jan Lukáš</div>
                  <div className="text-sm text-slate-400">Před 9 měsíci</div>
                </div>
              </div>
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                ))}
              </div>
              <div className="text-slate-300 leading-relaxed space-y-4">
                <p>
                  „Hanuman Gym Praha – absolutní špička v bojových sportech! Trénovat v Hanuman Gymu je zážitek, který tě posune nejen fyzicky, ale i mentálně. Skvělá komunita, přátelská atmosféra a naprosto profesionální přístup trenérů.
                </p>
                <p>
                  Petr "Khru" Macháček je legenda českého thaiboxu. Jeho zkušenosti, charisma a zápal pro věc jsou cítit z každého tréninku. Umí skvěle motivovat, techniku vysvětluje jasně a efektivně a zároveň si drží respekt i lidskost. Každý trénink s ním je výzva, ale i radost.“
                </p>
              </div>
            </div>

            {/* Review 3 */}
            <div className="bg-background-light/50 p-8 rounded-2xl border border-primary/10 hover:border-primary/30 transition-colors">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-green-700 rounded-full flex items-center justify-center text-white font-bold text-xl">R</div>
                <div>
                  <div className="font-bold text-white">Radek Čermák</div>
                  <div className="text-sm text-slate-400">Před 9 měsíci</div>
                </div>
              </div>
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                ))}
              </div>
              <p className="text-slate-300 leading-relaxed">
                „Do Gymu chodím 3 roky společně se synem a jsem maximálně spokojený. Vždy se jedná o tréninky, které Nás posunou o krůček dál na Naší cestě bojovníka a i lepšího člověka. Děkuji za přístup, trénink a ochotu vždy poradit a pomoci. Všem vřele doporučuji, je zde skvělá parta 🙏👍🔥“
              </p>
            </div>
          </div>

          <div className="flex justify-center">
            <a 
              href="https://www.google.com/search?sca_esv=f878827b16cbbc7b&sxsrf=ANbL-n5vPpmrnxPT_IZCRERavMrLF01DnA:1773570410011&si=AL3DRZEsmMGCryMMFSHJ3StBhOdZ2-6yYkXd_doETEE1OR-qOV9baHhrUmmQXEpj19nSfj9UK7Zp58eqdZCyn_q1RC9yefynuP59qTUQSyCcCzmZlaLiRu2ULaGqY6SI50IeaSqA20UPEryiSqTJcyN5J86lpdA17A%3D%3D&q=Hanuman+Gym+Praha+Recenze&sa=X&ved=2ahUKEwi5l5fS2KGTAxXRg_0HHQDvC5cQ0bkNegQIIhAF&biw=1858&bih=993&dpr=1" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-gray-100 transition-colors shadow-lg"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Zobrazit všechny recenze na Google
            </a>
          </div>
        </div>
      </motion.section>

      <motion.section 
        className="py-12 md:py-24 bg-background-dark" 
        id="faq"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold uppercase mb-4">
              Časté dotazy
            </h2>
            <p className="text-slate-400">
              Vše, co potřebuješ vědět, než vstoupíš na žíněnku.
            </p>
          </div>
          <div className="space-y-6">
            <div className="border border-primary/30 bg-background-light p-6 rounded-lg shadow-inner">
              <h4 className="text-xl font-bold mb-2">
                Jaké vybavení potřebuji?
              </h4>
              <p className="text-slate-400">
                Stačí pohodlné sportovní oblečení. Půjčujeme rukavice a Gi. Jakmile se rozhodneš pokračovat, pomůžeme ti vybrat vlastní vybavení.
              </p>
            </div>
            <div className="border border-primary/30 bg-background-light p-6 rounded-lg shadow-inner">
              <h4 className="text-xl font-bold mb-2">
                Jsou nějaké požadavky na sparing?
              </h4>
              <p className="text-slate-400">
                Požadavky na sparing je mít zubní chrániče / žádné zkoušky.
              </p>
            </div>
            <div className="border border-primary/30 bg-background-light p-6 rounded-lg shadow-inner">
              <h4 className="text-xl font-bold mb-2">
                Jak si zarezervuji lekce?
              </h4>
              <p className="text-slate-400">
                Lekce se nerezervují, je to open gym, můžeš se stavit kdykoliv.
              </p>
            </div>
            <div className="border border-primary/30 bg-background-light p-6 rounded-lg shadow-inner">
              <h4 className="text-xl font-bold mb-2">
                Můžu přijít, i když nemám žádné zkušenosti?
              </h4>
              <p className="text-slate-400">
                Určitě! Naše tréninky jsou přizpůsobené jak pro úplné začátečníky, tak pro pokročilé bojovníky. Trenéři ti se vším rádi pomohou.
              </p>
            </div>
          </div>
        </div>
      </motion.section>
    </main>
  );
}
