import React, { useState } from 'react';
import { Leaf, Award, MapPin, Sparkles, Send } from 'lucide-react';
import { AgroItem } from '../types';
import { AGRO_PRODUCTS } from '../data';
import { motion, AnimatePresence } from 'motion/react';

export default function AgroProductsSection() {
  const [activeAgroId, setActiveAgroId] = useState<string | null>(null);

  const handleInquiryClick = () => {
    const el = document.getElementById('inquiry-builder');
    if (el) {
      const topOffset = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: topOffset, behavior: 'smooth' });
    }
  };

  return (
    <section id="agro" className="py-24 bg-white text-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Block */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 mt-3 tracking-tight">
            Premium Agricultural &amp; Grain Commodities
          </h2>
          <div className="mt-2.5 h-1 w-20 bg-gradient-to-r from-sky-500 to-cyan-500 mx-auto rounded" />
          <p className="text-slate-600 mt-4 text-sm sm:text-base">
            Connecting premium smallholder farmers and agricultural cooperatives directly with global food sectors is our core focus. We ensure strict moisture control, sustainable sorting, and efficient supply pipelines.
          </p>
        </div>

        {/* Catalog list grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {AGRO_PRODUCTS.map((item) => {
            const isActive = activeAgroId === item.id;

            return (
              <div
                key={item.id}
                className={`bg-slate-50 border rounded-lg transition-all ${
                  isActive
                    ? 'border-sky-500 ring-1 ring-sky-500/20 shadow-md'
                    : 'border-slate-200/80 hover:border-slate-300 hover:shadow-sm'
                }`}
              >
                {/* Visual Accent top strip */}
                <div className={`h-1.5 rounded-t-lg ${
                  item.id.includes('coffee') 
                    ? 'bg-sky-600' 
                    : item.id === 'vanilla' 
                    ? 'bg-cyan-600' 
                    : 'bg-indigo-505'
                }`} />

                <div className="p-6 space-y-4">
                  
                  {/* Category badging */}
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-mono font-extrabold bg-sky-105 text-sky-800 border border-sky-200/50 px-2.5 py-0.5 rounded-full uppercase tracking-wider flex items-center space-x-1">
                      <Leaf className="w-3 h-3 text-sky-600 mr-0.5" />
                      <span>{item.id.includes('coffee') ? 'Coffee Sorts' : item.id === 'vanilla' ? 'Spices' : 'Pulse Grains'}</span>
                    </span>
                    <span className="text-xs font-bold text-cyan-705 bg-cyan-50 px-2.5 py-0.5 border border-cyan-100/60 rounded font-mono">
                      {item.grade}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-extrabold text-slate-900">
                      {item.name}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed mt-2 line-clamp-3">
                      {item.description}
                    </p>
                  </div>

                  {/* Geography info */}
                  <div className="space-y-1.5">
                    <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-slate-450 flex items-center">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 mr-1" />
                      Origin Sourcing:
                    </span>
                    <p className="text-xs text-slate-700 font-semibold pl-4.5">
                      {item.regions.join(', ')}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-200/60 flex items-center justify-between">
                    <button
                      onClick={() => setActiveAgroId(isActive ? null : item.id)}
                      className="text-xs text-slate-600 font-semibold hover:text-slate-900 hover:underline cursor-pointer font-mono"
                    >
                      {isActive ? 'Hide specifications' : 'Sourcing specs'}
                    </button>

                    <button
                      onClick={handleInquiryClick}
                      className="px-3.5 py-1.5 rounded text-xs font-bold transition-all inline-flex items-center space-x-1.5 bg-slate-900 hover:bg-slate-800 text-white shadow-sm cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Inquire</span>
                    </button>
                  </div>

                </div>

                {/* Sourcing Specifications Details drawer */}
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden bg-white border-t border-slate-200 p-5 space-y-3.5 rounded-b-lg text-xs"
                    >
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold block mb-1.5 font-mono">
                          Standard Quality Metrics
                        </span>
                        <ul className="space-y-1 text-slate-600 font-sans">
                          {item.features.map((feat, fIdx) => (
                            <li key={fIdx} className="flex items-start">
                              <span className="text-cyan-500 mr-2 font-bold">•</span>
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="bg-sky-50 block p-3 rounded border border-sky-100 flex items-start space-x-2">
                        <Award className="w-4.5 h-4.5 text-sky-600 shrink-0 mt-0.5" />
                        <div>
                          <span className="text-xs font-bold text-sky-800 block">SGS Lab Analysis Checked</span>
                          <span className="text-[10px] text-sky-750 block leading-tight mt-0.5">
                            Before exporting bulk commodities, our coffee and vanilla go through pre-shipment laboratory analysis to ensure high standards.
                          </span>
                        </div>
                      </div>

                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            );
          })}
        </div>

        {/* Global certification trust band */}
        <div className="mt-16 bg-slate-900 text-slate-100 rounded-lg p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between border border-slate-800 gap-6">
          <div className="flex items-start space-x-4">
            <div className="p-3 bg-sky-950 text-sky-400 rounded-full border border-sky-850">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-white">Ethically Sourced Organic Supply Chains</h4>
              <p className="text-xs text-slate-400 mt-1 max-w-2xl">
                We work directly with agricultural associations and family collectives in Uganda (Mukono, Bundibugyo, Elgon region) to support farming livelihoods while optimizing fair-price commercial pipelines.
              </p>
            </div>
          </div>
          <button
            onClick={handleInquiryClick}
            className="px-5 py-3 rounded bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs uppercase tracking-wider transition-all shadow-md shrink-0 block text-center cursor-pointer"
          >
            Launch Inquiry Desk
          </button>
        </div>

      </div>
    </section>
  );
}
