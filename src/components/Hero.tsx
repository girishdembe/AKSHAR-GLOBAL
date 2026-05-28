import React from 'react';
import { ChevronRight, ArrowRight, ShieldCheck, Cpu, Leaf, Globe2 } from 'lucide-react';
import { motion } from 'motion/react';
import heroBg from '../assets/images/industrial_materials_1779889894281.png';

interface HeroProps {
  onExploreMaterials: () => void;
  onExploreTurnkey: () => void;
  onExploreAgro: () => void;
  onOpenRFQ: () => void;
}

export default function Hero({ onExploreMaterials, onExploreTurnkey, onExploreAgro, onOpenRFQ }: HeroProps) {
  return (
    <section id="hero" className="relative min-h-[92vh] flex items-center bg-slate-950 text-white overflow-hidden py-16">
      {/* Background Image with Rich Dark Overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Akshar Global Raw Materials Warehouse"
          className="w-full h-full object-cover object-center opacity-30 select-none scale-102"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-slate-950/65" />
        <div className="absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-slate-950/40 to-transparent pointer-events-none" />
      </div>

      {/* Grid Pattern Accents */}
      <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:16px_16px] opacity-10 pointer-events-none z-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-center">
          
          {/* Main Hero Header Info */}
          <div className="col-span-12 lg:col-span-7 space-y-8 text-center lg:text-left">
            


            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-none"
              >
                Connecting Africa,<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-cyan-400 to-blue-500">
                  to the Globe
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="max-w-2xl mx-auto lg:mx-0 text-slate-300 text-base sm:text-lg leading-relaxed font-sans"
              >
                Serving African markets for more than 25 years, <span className="text-white font-semibold">AKSHAR GLOBAL</span> supplies Industrial raw materials, 
                high-grade minerals, high standard manufacturing plants, and premium organic East African agricultural goods. Reliability is our standard.
              </motion.p>
            </div>

            {/* Core Solutions Pill Selector Buttons (Dynamic anchor points) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5"
            >
              <button
                onClick={onOpenRFQ}
                id="hero-primary-cta"
                className="px-6 py-3.5 rounded bg-gradient-to-r from-sky-500 to-cyan-500 hover:from-sky-600 hover:to-cyan-600 text-slate-950 font-bold text-sm transition-all shadow-lg hover:shadow-cyan-950/40 inline-flex items-center space-x-2 cursor-pointer"
              >
                <span>Inquiry Builder Desk</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onExploreMaterials}
                className="px-6 py-3.5 rounded bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white font-semibold text-sm transition-all border border-slate-800 hover:border-slate-700 inline-flex items-center space-x-2 cursor-pointer"
              >
                <span>Our Products</span>
              </button>
            </motion.div>

            {/* Quick trust metrics */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-900 mx-auto max-w-lg lg:max-w-none lg:mx-0"
            >
              <div className="p-3 bg-slate-900/40 rounded border border-slate-900/80">
                <span className="block text-xl sm:text-2xl font-bold text-sky-450 font-mono">100%</span>
                <span className="text-xs text-slate-400 uppercase tracking-wider font-mono">Quality Standard</span>
              </div>
              <div className="p-3 bg-slate-900/40 rounded border border-slate-900/80">
                <span className="block text-xl sm:text-2xl font-bold text-cyan-450 font-mono">Global</span>
                <span className="text-xs text-slate-400 uppercase tracking-wider font-mono">Freight Logistics</span>
              </div>
              <div className="p-3 bg-slate-900/40 rounded border border-slate-900/80 col-span-2 sm:col-span-1">
                <span className="block text-xl sm:text-2xl font-bold text-sky-450 font-mono">Solid FAQ</span>
                <span className="text-xs text-slate-400 uppercase tracking-wider font-mono">Client Support</span>
              </div>
            </motion.div>

          </div>

          {/* Right Banner Card Showcase */}
          <div className="col-span-12 lg:col-span-5 mt-12 lg:mt-0 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative mx-auto max-w-md bg-slate-900/90 border border-slate-800 rounded-lg p-6 sm:p-8 shadow-2xl backdrop-blur-md"
            >
              <div className="absolute top-0 right-0 transform translate-x-3 -translate-y-3 bg-sky-500 text-slate-950 font-bold text-[10px] tracking-wider uppercase py-1 px-3 rounded-md shadow-lg font-mono">
                25+ Years Experience
              </div>

              <h3 className="text-lg font-extrabold text-white tracking-tight uppercase border-b border-slate-800 pb-3 mb-5">
                Akshar Global Capabilities
              </h3>

              <div className="space-y-5">
                {/* Item 1: Industrial */}
                <div
                  onClick={onExploreMaterials}
                  className="flex items-start space-x-3.5 p-3 rounded-lg hover:bg-slate-800/60 transition-colors pointer group cursor-pointer"
                >
                  <div className="p-2.5 rounded bg-slate-850 text-cyan-400 border border-slate-800 group-hover:border-cyan-500/40">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-100 uppercase tracking-wide group-hover:text-cyan-300 transition-colors">
                      Industrial Raw Materials
                    </h4>
                    <p className="text-xs text-slate-400 mt-1">
                      Caustic Soda, Benzene, Toluene, Xylenes, Fine Amines, and raw industrial Dyes.
                    </p>
                  </div>
                </div>

                {/* Item 2: Manufacturing Plants */}
                <div
                  onClick={onExploreTurnkey}
                  className="flex items-start space-x-3.5 p-3 rounded-lg hover:bg-slate-800/60 transition-colors pointer group cursor-pointer"
                >
                  <div className="p-2.5 rounded bg-slate-850 text-sky-450 border border-slate-800 group-hover:border-sky-500/40">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-100 uppercase tracking-wide group-hover:text-sky-300 transition-colors">
                      High Standard Manufacturing Plants
                    </h4>
                    <p className="text-xs text-slate-400 mt-1">
                      We do turnkey projects for manufacturing plants.
                    </p>
                  </div>
                </div>

                {/* Item 3: Agricultural */}
                <div
                  onClick={onExploreAgro}
                  className="flex items-start space-x-3.5 p-3 rounded-lg hover:bg-slate-800/60 transition-colors pointer group cursor-pointer"
                >
                  <div className="p-2.5 rounded bg-slate-850 text-cyan-400 border border-slate-800 group-hover:border-cyan-300/40">
                    <Leaf className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-100 uppercase tracking-wide group-hover:text-cyan-300 transition-colors">
                      Agro Commodities
                    </h4>
                    <p className="text-xs text-slate-400 mt-1">
                      Rich Uganda Robusta/Arabica coffee beans, organic cured Vanilla beans, lentils &amp; grains.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between">
                <span className="text-[11px] font-mono text-slate-400 uppercase">Single Source Reliability</span>
                <button
                  onClick={onOpenRFQ}
                  className="text-cyan-400 hover:text-cyan-300 text-xs font-semibold flex items-center group cursor-pointer"
                >
                  <span>Build custom request</span>
                  <ChevronRight className="w-3.5 h-3.5 ml-0.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
