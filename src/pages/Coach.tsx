import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Trophy, Star, ShieldCheck } from "lucide-react";

export default function Coach() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="py-24 bg-background-dark min-h-screen"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/" className="inline-flex items-center text-primary hover:text-white mb-12 transition-colors">
          <ArrowLeft className="w-5 h-5 mr-2" /> Zpět na hlavní stránku
        </Link>

        <div className="mb-16">
          <h1 className="text-5xl md:text-7xl font-black uppercase mb-6 tracking-tighter">
            Petr <span className="text-primary">Macháček</span>
          </h1>
          <div className="h-1 w-24 bg-primary mb-8"></div>
          <p className="text-xl text-slate-300 leading-relaxed mb-6">
            Petr Macháček je renomovaný český trenér bojových sportů, specializující se na smíšená bojová umění (MMA). S dlouholetými zkušenostmi a hlubokým porozuměním technikám bojových sportů se stal klíčovým mentorem pro řadu úspěšných sportovců.
          </p>
          <p className="text-xl text-slate-300 leading-relaxed">
            Jeho tréninkový přístup kombinuje náročnou fyzickou přípravu s precizními technickými dovednostmi, které pomáhají jeho svěřencům dosahovat vynikajících výsledků nejen na domácí scéně, ale i na mezinárodních soutěžích. Díky individuálnímu přístupu ke každému sportovci a pečlivému plánování tréninků, vytváří ideální podmínky pro růst, zlepšení a dosažení vrcholových výkonů. Petr Macháček je synonymem pro disciplínu, odhodlání a úspěch v oblasti bojových sportů.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <div className="bg-background-light border border-primary/20 p-8 rounded-2xl">
            <div className="flex items-center gap-4 mb-6">
              <ShieldCheck className="w-8 h-8 text-primary" />
              <h3 className="text-2xl font-bold uppercase">Založené asociace</h3>
            </div>
            <p className="text-slate-400 mb-4">
              V roce 1991 založil první oficiální klub thajského boxu Hanuman gym Praha a stál u zrodu klíčových asociací, kterých byl dlouhá léta výkonným a poté čestným prezidentem:
            </p>
            <ul className="space-y-3 text-slate-300 font-medium">
              <li className="flex items-center gap-2"><span className="w-2 h-2 bg-primary rounded-full"></span> Česká asociace thajského boxu CMTA</li>
              <li className="flex items-center gap-2"><span className="w-2 h-2 bg-primary rounded-full"></span> Česká asociace kickboxu IKBF</li>
              <li className="flex items-center gap-2"><span className="w-2 h-2 bg-primary rounded-full"></span> Česká asociace ultimátních zápasů ČAUZ</li>
              <li className="flex items-center gap-2"><span className="w-2 h-2 bg-primary rounded-full"></span> Česká asociace brazilského jiu-jitsu ČABJJ</li>
            </ul>
            <p className="text-slate-400 mt-6">
              Založil také jednu z prvních výcvikových a bezpečnostních agentur SKATACH, která jako první z civilního sektoru prováděla výcvik pro soukromé, policejní i státní jednotky.
            </p>
          </div>

          <div className="bg-background-light border border-primary/20 p-8 rounded-2xl">
            <div className="flex items-center gap-4 mb-6">
              <Trophy className="w-8 h-8 text-primary" />
              <h3 className="text-2xl font-bold uppercase">Dosažené úspěchy</h3>
            </div>
            <p className="text-slate-400 mb-6">
              Borci pod jeho vedením vybojovali neuvěřitelné množství titulů ve stylech Muay Thai, K-1 a MMA:
            </p>
            <div className="space-y-4 mb-8">
              <div className="bg-background-dark p-4 rounded-lg border-l-4 border-primary">
                <div className="text-3xl font-black text-white">39 Mistrů SVĚTA</div>
                <div className="text-slate-400 text-sm uppercase tracking-wider">14 amatérských / 25 profesionálních</div>
              </div>
              <div className="bg-background-dark p-4 rounded-lg border-l-4 border-primary">
                <div className="text-3xl font-black text-white">25 Mistrů EVROPY</div>
                <div className="text-slate-400 text-sm uppercase tracking-wider">16 amatérských / 8 profesionálních</div>
              </div>
              <div className="bg-background-dark p-4 rounded-lg border-l-4 border-primary">
                <div className="text-3xl font-black text-white">10 vyhraných pyramid</div>
                <div className="text-slate-400 text-sm uppercase tracking-wider">Velké turnaje bez světového statusu</div>
              </div>
              <div className="bg-background-dark p-4 rounded-lg border-l-4 border-primary">
                <div className="text-3xl font-black text-white">Přes 50 Mistrů ČR</div>
                <div className="text-slate-400 text-sm uppercase tracking-wider">Těžko dohledatelný přesný počet</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-20">
          <div className="flex items-center gap-4 mb-8">
            <Star className="w-8 h-8 text-primary" />
            <h3 className="text-3xl font-bold uppercase">Vychovaní šampioni</h3>
          </div>
          <p className="text-lg text-slate-300 leading-relaxed bg-background-light p-8 rounded-2xl border border-primary/20">
            Nejlepší bojovníci, kteří byli vychováni nebo vybojovali ve své éře tituly v našem klubu: <br/><br/>
            <span className="font-bold text-white">Jirka Žák, Ondřej Hutník, André Reinders, Pavel Hakim Majer, Anatoli Hunanyan, Luboš Raušer, Míra Šafra, Eva Líšková, Jevgeniy Mahteenko, Petr „Píno“ Ondruš, David Onufer, Lada Žák, Jindřich Velecký, Marek Lončák, Karel Šroubek</span> a spousta dalších...
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden shadow-2xl border border-primary/20 bg-background-light p-2">
          <div className="aspect-video w-full rounded-xl overflow-hidden">
            <iframe 
              width="100%" 
              height="100%" 
              src="https://www.youtube.com/embed/NMf6KmnUMAM" 
              title="Petr Macháček - Hanuman Gym" 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
              allowFullScreen
            ></iframe>
          </div>
        </div>

      </div>
    </motion.div>
  );
}
