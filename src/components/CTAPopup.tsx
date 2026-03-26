import React, { useState } from "react";
import { X, MapPin, Bus, Car, Copy, Check, Navigation, ExternalLink, ZoomIn, Maximize2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function CTAPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const [copied, setCopied] = useState(false);

  const address = "Opatovská 1754/14, 149 00 Praha 11-Chodov";
  const mapPath = "/parkovani 2.png";

  const copyToClipboard = () => {
    navigator.clipboard.writeText(address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex justify-center my-6 md:my-10 font-sans px-4">
      <button
        onClick={() => setIsOpen(true)}
        className="group relative px-10 py-5 overflow-hidden rounded-full transition-all hover:scale-105 active:scale-95"
      >
        <div className="absolute inset-0 bg-primary group-hover:bg-red-700 transition-colors" />
        <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <span className="relative flex items-center gap-2 text-white font-black text-xl uppercase tracking-widest">
          <MapPin className="w-5 h-5 transition-transform group-hover:bounce" />
          Přijď na trénink
        </span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 50 }}
              className="relative bg-[#0F0F0F] border border-white/5 rounded-[1.5rem] md:rounded-[2rem] overflow-hidden max-w-4xl w-full shadow-[0_30px_100px_rgba(0,0,0,0.8)] z-10 flex flex-col md:flex-row max-h-[95vh] md:max-h-[90vh] overflow-y-auto md:overflow-visible"
            >
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-6 right-6 p-2 bg-white/5 hover:bg-white/10 rounded-full transition-colors text-white/50 hover:text-white z-50"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Left Side: Map Visual */}
              <div className="md:w-1/2 relative bg-[#1A1A1A] p-4 flex flex-col justify-center min-h-[300px] md:min-h-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent pointer-events-none" />
                
                <div 
                  onClick={() => setIsZoomed(true)}
                  className="relative rounded-2xl overflow-hidden border border-white/10 aspect-[4/3] md:aspect-auto md:h-full group cursor-zoom-in"
                >
                  <img 
                    src={mapPath}
                    alt="Mapa Hanuman Gym"
                    className="w-full h-full object-contain md:object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="bg-white/10 backdrop-blur-md p-4 rounded-full border border-white/20">
                      <Maximize2 className="w-8 h-8 text-white" />
                    </div>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                    <div className="flex items-center gap-2 text-primary font-bold text-sm mb-1 uppercase tracking-tighter">
                      <ZoomIn className="w-4 h-4" />
                      KLIKNI PRO ZVĚTŠENÍ
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Side: Info & Actions */}
              <div className="md:w-1/2 p-6 md:p-12 flex flex-col justify-between bg-zinc-900/50">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">
                    PRŮVODCE CESTOU
                  </div>
                  
                  <h3 className="text-3xl md:text-4xl font-bold text-white mb-6 tracking-tight leading-tight">
                    Těšíme se <span className="text-primary italic">na tebe!</span>
                  </h3>
                  

                  <div className="space-y-6">
                    {/* Address Card */}
                    <div className="group p-4 bg-white/5 border border-white/10 rounded-2xl transition-all hover:bg-white/10">
                      <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 flex justify-between items-center">
                        Adresa Gymu
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            copyToClipboard();
                          }}
                          className="text-primary hover:text-red-400 flex items-center gap-1 normal-case tracking-normal transition-colors"
                        >
                          {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                          {copied ? "Zkopírováno" : "Kopírovat"}
                        </button>
                      </div>
                      <p className="text-white font-semibold text-lg">{address}</p>
                    </div>

                    <div className="grid grid-cols-1 gap-4">
                      {/* Car Info */}
                      <div className="flex gap-4 p-4 rounded-2xl bg-primary/5 border border-primary/20">
                         <div className="flex-shrink-0 w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center text-primary">
                            <Car className="w-6 h-6" />
                         </div>
                         <div>
                            <h4 className="text-white font-bold uppercase text-xs mb-1 tracking-widest">Autem</h4>
                            <p className="text-sm text-slate-400 leading-snug">
                              Parkování je zdarma v ulicích <span className="text-primary/90 font-bold underline">červeně</span> vyznačených na mapě.
                            </p>
                         </div>
                      </div>

                      {/* Bus Info */}
                      <div className="flex gap-4 p-4 rounded-2xl bg-blue-500/5 border border-blue-500/20">
                         <div className="flex-shrink-0 w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center text-blue-400">
                            <Bus className="w-6 h-6" />
                         </div>
                         <div>
                            <h4 className="text-white font-bold uppercase text-xs mb-1 tracking-widest">MHD</h4>
                            <p className="text-sm text-slate-400 leading-snug">
                              Zastávka <span className="text-blue-400 font-bold">Metodějova</span> (vpravo) nebo <span className="text-blue-400 font-bold">Ke Kateřinkám</span> (vlevo).
                            </p>
                         </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-10 flex flex-wrap gap-3">
                  <a 
                    href="https://www.google.com/maps/dir/?api=1&destination=Opatovská+1754/14+Praha+11" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-white text-black font-bold rounded-xl hover:bg-slate-200 transition-all text-sm uppercase tracking-wide"
                  >
                    <Navigation className="w-4 h-4" />
                    Navigovat
                  </a>
                  <a 
                    href="https://mapy.cz/zakladni?q=Opatovská+1754/14+Praha+11" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-center p-4 bg-white/5 text-white border border-white/10 rounded-xl hover:bg-white/10 transition-all"
                    title="Otevřít na Mapy.cz"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Fullscreen Lightbox for Map */}
      <AnimatePresence>
        {isZoomed && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-2 md:p-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsZoomed(false)}
              className="absolute inset-0 bg-black/95 backdrop-blur-xl"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative z-10 w-full h-full flex items-center justify-center"
            >
              <button
                onClick={() => setIsZoomed(false)}
                className="absolute top-4 right-4 md:top-8 md:right-8 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white z-20"
              >
                <X className="w-8 h-8" />
              </button>
              <img 
                src={mapPath}
                alt="Detail mapy"
                className="max-w-full max-h-full object-contain rounded-xl shadow-2xl"
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
