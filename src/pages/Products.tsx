import React, { useState } from "react";
import { ShoppingCart, ExternalLink, ChevronRight, ChevronLeft, Info } from "lucide-react";

interface Product {
  id: string;
  name: string;
  price: string;
  description: string;
  features?: string[];
  images: string[];
  link: string;
  isNew?: boolean;
}

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const [currentImageIdx, setCurrentImageIdx] = useState(0);

  const nextImage = () => {
    setCurrentImageIdx((prev) => (prev + 1) % product.images.length);
  };

  const prevImage = () => {
    setCurrentImageIdx((prev) => (prev - 1 + product.images.length) % product.images.length);
  };

  return (
    <div className="bg-background-light border border-primary/30 rounded-2xl overflow-hidden shadow-[0_0_30px_rgba(139,0,0,0.15)]">
      <div className="grid md:grid-cols-2 gap-0">
        {/* Image Gallery */}
        <div className="relative bg-white flex items-center justify-center p-8 min-h-[400px] group">
          {/* Vykreslíme všechny obrázky najednou a skryjeme je přes CSS opacity. Tím se načtou hned a proklikávání je okamžité. */}
          {product.images.map((img, idx) => (
            <img 
              key={idx}
              src={img} 
              alt={`${product.name} - foto ${idx + 1}`} 
              className={`max-h-[500px] w-auto object-contain transition-opacity duration-300 ${idx === currentImageIdx ? 'opacity-100 relative z-10' : 'opacity-0 absolute inset-0 m-auto z-0 pointer-events-none'}`}
              referrerPolicy="no-referrer"
            />
          ))}
          
          {/* Gallery Controls */}
          {product.images.length > 1 && (
            <>
              <button 
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/50 hover:bg-primary text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all z-20"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button 
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/50 hover:bg-primary text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all z-20"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Indicators */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
                {product.images.map((_, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setCurrentImageIdx(idx)}
                    className={`w-2.5 h-2.5 rounded-full transition-colors ${idx === currentImageIdx ? 'bg-primary' : 'bg-slate-300 shadow-sm'}`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Product Info */}
        <div className="p-8 md:p-12 flex flex-col justify-center">
          {product.isNew && (
            <div className="inline-block bg-primary/20 text-primary font-bold px-3 py-1 rounded uppercase tracking-wider text-sm mb-4 w-fit">
              Novinka v e-shopu
            </div>
          )}
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 uppercase">
            {product.name}
          </h2>
          <div className="text-3xl font-bold text-white mb-6">
            {product.price}
          </div>
          
          <div className="space-y-4 text-slate-300 mb-8 text-lg">
            <p className="whitespace-pre-line">
              {product.description}
            </p>
            {product.features && product.features.length > 0 && (
              <ul className="list-disc list-inside space-y-2 text-base text-slate-400">
                {product.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
            )}
            
            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 mt-4 flex gap-3 items-start">
              <Info className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
              <p className="text-sm text-slate-400 leading-relaxed">
                <strong className="text-slate-300">Personifikace:</strong> V případě zájmu o přidání vlastního jména na oblečení, 
                je potřeba dodat do košíku ke každému kusu oblečení jednu službu „PERSONIFIKACE OBLEČENÍ", 
                kterou najdete v souvisejících produktech a do poznámky objednávky zadat jméno a příjmení.
              </p>
            </div>
          </div>

          <a
            href={product.link}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-4 bg-primary hover:bg-red-700 text-white font-bold rounded transition-colors uppercase tracking-widest flex items-center justify-center gap-3 shadow-[0_0_20px_rgba(139,0,0,0.4)]"
          >
            <ShoppingCart className="w-5 h-5" />
            Koupit na e-shopu
          </a>
        </div>
      </div>
    </div>
  );
};

export default function Products() {
  const shopItems: Product[] = [
    {
      id: "damske-atleticke-sortky",
      name: "Dámské atletické šortky Hanuman Gym Praha",
      price: "1 405 Kč",
      description: "Atletické a MMA šortky.\nUltra lehké kalhoty, extrémně odolné s velmi nízkou hmotností.\nElastická tkanina umožňuje přizpůsobení při intenzivním tréninku.\nPotisk neabsorbuje vlhkost a neztrácí svou barvu vlivem UV záření.\n\nsložení 96% polyester, 4% elasten",
      features: [
        "Šortky jsou zakázková výroba a loga a nápisy nelze umístit do oblasti švů!!!"
      ],
      images: [
        "https://cdn.myshoptet.com/usr/eshop.tymoveobleceni.cz/user/shop/big/2721_athd.jpg",
        "https://cdn.myshoptet.com/usr/eshop.tymoveobleceni.cz/user/shop/big/2721-1_athd1.jpg",
        "https://cdn.myshoptet.com/usr/eshop.tymoveobleceni.cz/user/shop/big/2721-2_athd2.jpg",
        "https://cdn.myshoptet.com/usr/eshop.tymoveobleceni.cz/user/shop/big/2721-3_athd3.jpg"
      ],
      link: "https://eshop.tymoveobleceni.cz/damske-atleticke-sortky--hanuman-gym-praha/",
      isNew: true
    },
    {
      id: "panske-vale-tudo-sortky",
      name: "Pánské vale tudo šortky Hanuman Gym Praha",
      price: "1 226 Kč",
      description: "Panské kompresní šortky z vysoce kvalitní termoaktivní kompresní tkaniny.\nLátka pohlcující vlhkost zanechává tělo v suchu a teple.\nSublimovaný vzor se nezničí a je součástí materiálu.\nSpeciální elastický pás zabraňující sklouzávání legín při sportovních aktivitách.",
      features: [
        "Šortky jsou zakázková výroba a loga a nápisy nelze umístit do oblasti švů!!!"
      ],
      images: [
        "https://cdn.myshoptet.com/usr/eshop.tymoveobleceni.cz/user/shop/big/2727_le8.jpg",
        "https://cdn.myshoptet.com/usr/eshop.tymoveobleceni.cz/user/shop/big/2727-1_le9.jpg",
        "https://cdn.myshoptet.com/usr/eshop.tymoveobleceni.cz/user/shop/big/2727-2_le10.jpg",
        "https://cdn.myshoptet.com/usr/eshop.tymoveobleceni.cz/user/shop/big/2727-3_le11.jpg"
      ],
      link: "https://eshop.tymoveobleceni.cz/panske-vale-tudo-sortky--hanuman-gym-praha/",
      isNew: true
    },
    {
      id: "panske-teplaky-sublimovane",
      name: "Pánské tepláky sublimované Hanuman Gym Praha",
      price: "1 931 Kč",
      description: "Sportovní tepláky, které mají dvě boční kapsy na zip.\nKalhoty se stahovací šňůrkou a střihem na míru jsou vhodné pro mnoho sportů a to jak indoor tak outdoor.\nNohavice mají na spodní části zip, který umožňuje snadnější oblékání a svlékání s botami i bez.\nSystém odvádění vlhkosti umožňuje udržet teplo po dlouhou dobu a také pomáhá rychlému schnutí výrobku.",
      features: [
        "Tepláky jsou zakázková výroba a loga a nápisy nelze umístit do oblasti švů!!!",
        "Upozorňujeme zákazníky, že finální výrobek se může mírně lišit v grafickém provedení v rozmezí 8-10%."
      ],
      images: [
        "https://cdn.myshoptet.com/usr/eshop.tymoveobleceni.cz/user/shop/big/2718_tep-2.jpg",
        "https://cdn.myshoptet.com/usr/eshop.tymoveobleceni.cz/user/shop/big/2718-1_tep1-2.jpg",
        "https://cdn.myshoptet.com/usr/eshop.tymoveobleceni.cz/user/shop/big/2718-2_tep2-2.jpg",
        "https://cdn.myshoptet.com/usr/eshop.tymoveobleceni.cz/user/shop/big/2718-3_tep3-2.jpg"
      ],
      link: "https://eshop.tymoveobleceni.cz/panske-teplaky-sublimovane--hanuman-gym-praha/",
      isNew: true
    },
    {
      id: "panske-leginy",
      name: "Pánské legíny Hanuman Gym Praha",
      price: "1 663 Kč",
      description: "Pánské kompresní legíny MMA CHOMUTOV",
      features: [
        "Zakázková výroba (loga a nápisy nelze umístit do oblasti švů!!!)"
      ],
      images: [
        "https://cdn.myshoptet.com/usr/eshop.tymoveobleceni.cz/user/shop/big/2715_le.jpg",
        "https://cdn.myshoptet.com/usr/eshop.tymoveobleceni.cz/user/shop/big/2715-1_le1.jpg",
        "https://cdn.myshoptet.com/usr/eshop.tymoveobleceni.cz/user/shop/big/2715-2_le2.jpg",
        "https://cdn.myshoptet.com/usr/eshop.tymoveobleceni.cz/user/shop/big/2715-3_le3.jpg"
      ],
      link: "https://eshop.tymoveobleceni.cz/panske-leginy--hanuman-gym-praha/",
      isNew: true
    },
    {
      id: "panske-atleticke-sortky",
      name: "Pánské atletické šortky Hanuman Gym Praha",
      price: "1 632 Kč",
      description: "Atletické a MMA šortky.\nUltra lehké kalhoty. Extrémně odolné s velmi nízkou hmotností.\nElastická tkanina umožňuje přizpůsobení při intenzivním tréninku.\nPotisk neabsorbuje vlhkost a neztrácí svou barvu vlivem UV záření.",
      features: [
        "Složení: 96% polyester, 4% elasten",
        "Zakázková výroba (loga a nápisy nelze umístit do oblasti švů!!!)"
      ],
      images: [
        "https://cdn.myshoptet.com/usr/eshop.tymoveobleceni.cz/user/shop/big/2718_tep-2.jpg",
        "https://cdn.myshoptet.com/usr/eshop.tymoveobleceni.cz/user/shop/big/2727_le8.jpg"
      ],
      link: "https://eshop.tymoveobleceni.cz/panske-atleticke-sortky--hanuman-gym-praha/",
      isNew: true
    },
    {
      id: "mikina-sublimovana-klokanka",
      name: "Mikina sublimovaná klokanka Hanuman Gym Praha",
      price: "2 038 Kč",
      description: "Sportovní mikina s kapucí.\nMikina přes hlavu s kapsou v přední části. Spodní část mikiny a rukávy jsou zakončeny lemovkou.\nTato vypasovaná mikina je vhodná pro mnoho sportovních aktivit.\nSystém odvádění vlhkosti umožňuje udržet teplo po dlouhou dobu a také pomáhá výrobku rychle schnout.",
      features: [
        "Složení: 100% polyester",
        "Zakázková výroba (loga a nápisy nelze umístit do oblasti švů!!!)"
      ],
      images: [
        "https://cdn.myshoptet.com/usr/eshop.tymoveobleceni.cz/user/shop/big/2712_bu.jpg",
        "https://cdn.myshoptet.com/usr/eshop.tymoveobleceni.cz/user/shop/big/2712-1_bu1.jpg",
        "https://cdn.myshoptet.com/usr/eshop.tymoveobleceni.cz/user/shop/big/2712-2_bu2.jpg",
        "https://cdn.myshoptet.com/usr/eshop.tymoveobleceni.cz/user/shop/big/2712-3_bu3.jpg"
      ],
      link: "https://eshop.tymoveobleceni.cz/mikina-sublimovana-klokanka--hanuman-gym-praha/",
      isNew: true
    },
    {
      id: "funkcni-triko",
      name: "Funkční triko Hanuman Gym Praha",
      price: "1 019 Kč",
      description: "Funkční triko ze speciálního materiálu, které dokonale odvádí vlhkost a odvětrává tělo, což způsobuje chladivý efekt. Určeno jako první vrstva oblečení při tréninku v teplých a horkých dnech.\nLehká a na dotek příjemná tkanina s elastickými vlastnostmi se přizpůsobí tělu a zajistí úplnou volnost pohybu a maximální pohodlí při fyzické aktivitě.\nPotisk technologií sublimace, zajišťuje, že všechny Vaše loga a nápisy zůstanou natrvalo a nesloupnou se.",
      features: [
        "Zakázková výroba (loga a nápisy nelze umístit do oblasti švů!!!)",
        "Upozorňujeme zákazníky, že finální výrobek se může mírně lišit v grafickém provedení v rozmezí 8-10%."
      ],
      images: [
        "https://cdn.myshoptet.com/usr/eshop.tymoveobleceni.cz/user/shop/big/2709_a.jpg",
        "https://cdn.myshoptet.com/usr/eshop.tymoveobleceni.cz/user/shop/big/2709-1_b.jpg",
        "https://cdn.myshoptet.com/usr/eshop.tymoveobleceni.cz/user/shop/big/2709-2_c.jpg",
        "https://cdn.myshoptet.com/usr/eshop.tymoveobleceni.cz/user/shop/big/2709-3_d.jpg"
      ],
      link: "https://eshop.tymoveobleceni.cz/funkcni-triko--hanuman-gym-praha/",
      isNew: true
    },
    {
      id: "damske-vale-tudo-sortky",
      name: "Dámské Vale Tudo šortky Hanuman Gym Praha",
      price: "1 159 Kč",
      description: "Dámské kompresní šortky z vysoce kvalitní termoaktivní kompresní tkaniny.\nPletenina pohlcující vlhkost zanechává tělo v suchu a teple.\nSublimovaný vzor se nezničí a je součástí materiálu.\nSpeciální elastický pás zabraňující sklouzávání legín při sportovních aktivitách.",
      features: [
        "Zakázková výroba (loga a nápisy nelze umístit do oblasti švů!!!)"
      ],
      images: [
        "https://cdn.myshoptet.com/usr/eshop.tymoveobleceni.cz/user/shop/big/2724_vd.jpg",
        "https://cdn.myshoptet.com/usr/eshop.tymoveobleceni.cz/user/shop/big/2724-1_vd1.jpg",
        "https://cdn.myshoptet.com/usr/eshop.tymoveobleceni.cz/user/shop/big/2724-2_vd2.jpg",
        "https://cdn.myshoptet.com/usr/eshop.tymoveobleceni.cz/user/shop/big/2724-3_vd3.jpg"
      ],
      link: "https://eshop.tymoveobleceni.cz/damske-vale-tudo-sortky--hanuman-gym-praha/",
      isNew: true
    },
    {
      id: "damske-leginy",
      name: "Dámské legíny Hanuman Gym Praha",
      price: "1 544 Kč",
      description: "Dámské termoaktivní a kompresní tréninkové legíny.\nLegíny z velmi kvalitního materiálu.\nLátka absorbující vlhkost - zanechává tělo v suchu a teple.\nSublimovaný vzor se nezničí.\nSpeciální elastický pás zabraňující sklouzávání legín při sportovních aktivitách.",
      features: [
        "Zakázková výroba (loga a nápisy nelze umístit do oblasti švů!!!)"
      ],
      images: [
        "https://cdn.myshoptet.com/usr/eshop.tymoveobleceni.cz/user/shop/big/2730_le4.jpg",
        "https://cdn.myshoptet.com/usr/eshop.tymoveobleceni.cz/user/shop/big/2730-1_le5.jpg",
        "https://cdn.myshoptet.com/usr/eshop.tymoveobleceni.cz/user/shop/big/2730-2_le6.jpg",
        "https://cdn.myshoptet.com/usr/eshop.tymoveobleceni.cz/user/shop/big/2730-3_le7.jpg"
      ],
      link: "https://eshop.tymoveobleceni.cz/damske-leginy--hanuman-gym-praha/",
      isNew: false
    }
  ];

  return (
    <div className="py-24 bg-background-dark min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-bold uppercase mb-6">
            Oficiální <span className="text-primary">E-shop</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Vybav se do gymu i na ulici. Podpoř svůj klub a ukaž, kam patříš, s naší oficiální kolekcí oblečení.
          </p>
        </div>

        <div className="space-y-16 mb-16">
          {shopItems.map(item => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>

        <div className="bg-primary/10 border border-primary/30 rounded-xl p-8 text-center max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold mb-4 uppercase">Kompletní nabídka</h2>
          <p className="text-slate-300 mb-6">
            Navštiv náš partnerský e-shop pro kompletní nabídku týmového oblečení, vybavení a doplňků.
          </p>
          <a
            href="https://eshop.tymoveobleceni.cz/hanuman-gym-praha/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white font-bold rounded uppercase tracking-widest hover:brightness-110 transition-all shadow-[0_0_20px_rgba(139,0,0,0.3)]"
          >
            Přejít do e-shopu <ExternalLink className="w-5 h-5" />
          </a>
        </div>
      </div>
    </div>
  );
}
