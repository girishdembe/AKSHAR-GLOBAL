import React, { useState } from 'react';
import { Search, Info, Send, FlaskConical, CircleAlert } from 'lucide-react';
import { RawMaterialItem } from '../types';
import { INDUSTRIAL_MATERIALS } from '../data';
import { motion, AnimatePresence } from 'motion/react';

export default function IndustrialMaterialsSection() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Chemicals' | 'Dyes' | 'Minerals'>('All');
  const [activeDetailId, setActiveDetailId] = useState<string | null>(null);

  // Filter Categories
  const categories: ('All' | 'Chemicals' | 'Dyes' | 'Minerals')[] = ['All', 'Chemicals', 'Dyes', 'Minerals'];

  const filteredMaterials = INDUSTRIAL_MATERIALS.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleInquiryClick = () => {
    const el = document.getElementById('inquiry-builder');
    if (el) {
      const topOffset = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: topOffset, behavior: 'smooth' });
    }
  };

  return (
    <section id="materials" className="py-24 bg-slate-50 text-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Block */}
        <div className="max-w-3xl mx-auto text-center mb-16">

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 mt-3 tracking-tight">
            Industrial Raw Materials
          </h2>
          <div className="mt-2.5 h-1 w-20 bg-gradient-to-r from-sky-500 to-cyan-500 mx-auto rounded" />
        </div>

        {/* Filter Toolbar Controls */}
        <div className="bg-white p-4 rounded-xl shadow-md border border-slate-200/60 mb-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          {/* Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 order-2 md:order-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-semibold tracking-wide uppercase rounded transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:max-w-xs order-1 md:order-2">
            <input
              type="text"
              placeholder="Search caustic, minerals, toluene..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded px-3 py-2.5 pl-10 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/30 transition-shadow"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
          </div>
        </div>

        {/* Grid of raw materials */}
        {filteredMaterials.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl border border-dashed border-slate-300">
            <FlaskConical className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-500 font-medium">No raw materials match your filters.</p>
            <button
              onClick={() => { setSearchTerm(''); setSelectedCategory('All'); }}
              className="text-sky-600 font-bold text-xs mt-2 hover:underline cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMaterials.map((item) => {
              const isActive = activeDetailId === item.id;

              return (
                <motion.div
                  key={item.id}
                  layout
                  className={`bg-white rounded-lg border transition-all ${
                    isActive 
                      ? 'border-sky-500/90 ring-1 ring-sky-500/30 shadow-lg' 
                      : 'border-slate-200/90 hover:border-slate-300 hover:shadow-md'
                  }`}
                >
                  {/* Card Content */}
                  <div className="p-6 space-y-4">
                    <div className="flex justify-between items-start">
                      <span className={`text-[10px] uppercase font-mono tracking-wider font-extrabold px-2.5 py-1 rounded ${
                        item.category === 'Chemicals' 
                          ? 'bg-sky-50 text-sky-700 border border-sky-100' 
                          : item.category === 'Minerals'
                          ? 'bg-amber-50 text-amber-700 border border-amber-100'
                          : 'bg-fuchsia-50 text-fuchsia-700 border border-fuchsia-100'
                      }`}>
                        {item.category}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-base font-bold text-slate-900">{item.name}</h3>
                      <p className="text-xs text-slate-500 mt-2 line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-slate-100/80 flex items-center justify-between">
                      <button
                        onClick={() => setActiveDetailId(isActive ? null : item.id)}
                        className="text-xs font-semibold text-slate-600 hover:text-slate-900 inline-flex items-center space-x-1 cursor-pointer font-mono"
                      >
                        <Info className="w-3.5 h-3.5" />
                        <span>{isActive ? 'Hide specifications' : 'Technical Specs'}</span>
                      </button>

                      <button
                        onClick={handleInquiryClick}
                        className="px-3.5 py-1.5 rounded text-xs font-bold transition-all inline-flex items-center space-x-1.5 bg-sky-600 hover:bg-sky-700 text-white shadow-sm cursor-pointer"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Inquire</span>
                      </button>
                    </div>
                  </div>

                  {/* Technical specs detailed folddown with Animation */}
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden bg-slate-50 border-t border-slate-100 rounded-b-lg p-5 space-y-3.5 text-xs text-slate-700"
                      >
                        <div>
                          <span className="font-bold text-slate-800 uppercase tracking-wide text-[10px] block mb-1.5 font-mono">
                            Standard Chemical Profile
                          </span>
                          <ul className="space-y-1">
                            {item.specs.map((spec, sIdx) => (
                              <li key={sIdx} className="flex items-start">
                                <span className="text-cyan-500 mr-1.5 font-bold">•</span>
                                <span>{spec}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="bg-sky-50/50 p-2.5 rounded border border-sky-100 flex items-start space-x-2">
                          <CircleAlert className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                          <p className="text-[11px] text-sky-850 leading-normal">
                            Custom purity configurations and logistics layouts can be specified directly inside the Inquiry Desk below.
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        )}



      </div>
    </section>
  );
}
