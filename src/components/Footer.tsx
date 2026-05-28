import React, { useState } from 'react';
import { Mail, Phone, Landmark, ChevronDown, ChevronUp, Clock, HelpCircle, MapPin } from 'lucide-react';
import { FAQS } from '../data';
import { motion, AnimatePresence } from 'motion/react';
import aksharLogo from '../assets/images/akshar_logo_full_1779970563431.png';

export default function Footer() {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenFaqIdx(openFaqIdx === idx ? null : idx);
  };

  const handleScrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      const topOffset = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: topOffset, behavior: 'smooth' });
    }
  };

  return (
    <footer id="footer" className="bg-slate-950 text-slate-300 border-t border-slate-900 font-sans">
      
      {/* FAQ Accordion Segment inside the Footer */}
      <div id="faqs" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-b border-slate-900 relative">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest font-extrabold flex items-center justify-center mb-2">
            <HelpCircle className="w-3.5 h-3.5 mr-1 text-emerald-400" />
            <span>Frequently Asked Questions</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-sans">
            Client Sourcing &amp; Procurement FAQ
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-2">
            Clear guidelines surrounding corporate sourcing, safety logistics, and payment benchmarks.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-3.5">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div
                key={idx}
                className="bg-slate-900 border border-slate-850 rounded-lg overflow-hidden transition-all"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full text-left p-5 flex items-center justify-between text-white font-bold text-sm tracking-wide focus:outline-none cursor-pointer"
                >
                  <span className="pr-4">{faq.question}</span>
                  {isOpen ? <ChevronUp className="w-4 h-4 text-emerald-400 shrink-0" /> : <ChevronDown className="w-4 h-4 text-slate-550 shrink-0" />}
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden bg-slate-950/40 p-5 pt-0 border-t border-slate-850/60"
                    >
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans mt-3">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Footer columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          
          {/* Col 1: About & Logo */}
          <div className="col-span-12 md:col-span-5 space-y-6">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center group focus:outline-none"
            >
              <div className="bg-white px-6 py-2.5 rounded-xl hover:scale-105 transition-transform shadow-xl h-16 sm:h-18 flex items-center justify-center shrink-0">
                <img
                  src={aksharLogo}
                  alt="Akshar Global Logo"
                  className="h-11 sm:h-13 w-auto max-w-[200px] sm:max-w-[260px] object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
            </a>

            <p className="text-xs text-slate-400 leading-relaxed font-sans max-w-sm">
              Serving African markets for more than 25 years, we provide essential industrial raw materials, high standard manufacturing plants, and high-quality agricultural products with a commitment to reliability, efficiency, and sustainability.
            </p>

            <div className="flex items-center space-x-2 text-[11px] font-mono text-slate-500">
              <Clock className="w-4 h-4 text-emerald-500" />
              <span>Response target average: Under 24 operational hours</span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="col-span-6 md:col-span-3 space-y-4">
            <h4 className="text-xs font-bold font-mono uppercase tracking-widest text-white border-b border-slate-900 pb-2">
              Sourcing Sectors
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <button onClick={() => handleScrollToSection('#materials')} className="hover:text-amber-400 transition-colors block text-left cursor-pointer">
                  Industrial Chemicals
                </button>
              </li>
              <li>
                <button onClick={() => handleScrollToSection('#materials')} className="hover:text-amber-400 transition-colors block text-left cursor-pointer">
                  Dyes &amp; Dye Intermediates
                </button>
              </li>
              <li>
                <button onClick={() => handleScrollToSection('#materials')} className="hover:text-amber-400 transition-colors block text-left cursor-pointer">
                  High-Assay Minerals
                </button>
              </li>
              <li>
                <button onClick={() => handleScrollToSection('#turnkey')} className="hover:text-amber-400 transition-colors block text-left cursor-pointer">
                  High Standard Manufacturing Plants
                </button>
              </li>
              <li>
                <button onClick={() => handleScrollToSection('#agro')} className="hover:text-amber-400 transition-colors block text-left cursor-pointer">
                  Agro &amp; Grains Coffee Sourcing
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Detailed Corporate Contact Info */}
          <div className="col-span-6 md:col-span-4 space-y-4">
            <h4 className="text-xs font-bold font-mono uppercase tracking-widest text-white border-b border-slate-900 pb-2">
              Corporate Offices
            </h4>
            
            <div className="space-y-4 text-xs text-slate-400 font-sans">
              {/* Address */}
              <div className="flex items-start">
                <MapPin className="w-4.5 h-4.5 text-emerald-500 shrink-0 mr-2.5 mt-0.5" />
                <div>
                  <span className="block text-[10px] font-mono tracking-wider uppercase text-emerald-400 font-bold mb-0.5">Uganda Office</span>
                  <span>
                    302 - Tirupati Complex, Bugolobi,<br />
                    Kampala, Uganda
                  </span>
                </div>
              </div>

              {/* India Address */}
              <div className="flex items-start">
                <MapPin className="w-4.5 h-4.5 text-emerald-500 shrink-0 mr-2.5 mt-0.5" />
                <div>
                  <span className="block text-[10px] font-mono tracking-wider uppercase text-amber-500 font-bold mb-0.5">India Office</span>
                  <span>
                    5/6/7 Mahavir Enclave, Bill Canal Road,<br />
                    Vadodara, Gujarat, India
                  </span>
                </div>
              </div>

              {/* General Sourcing Mail */}
              <div className="flex items-start pt-2 border-t border-slate-900">
                <Mail className="w-4.5 h-4.5 text-sky-405 shrink-0 mr-2.5 mt-0.5" />
                <div>
                  <span className="block text-[10px] font-mono tracking-wider uppercase text-sky-400 font-bold mb-0.5">Corporate Sourcing Email</span>
                  <a href="mailto:girishdembe@gmail.com" className="text-white hover:text-sky-400 transition-colors font-medium font-mono text-xs">
                    girishdembe@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Quick Sourcing & WhatsApp Support Line Banner */}
        <div className="mt-12 pt-8 border-t border-slate-900 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div className="text-left">
            <h5 className="text-xs font-bold text-white uppercase tracking-wider font-mono flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse inline-block"></span>
              <span>24/7 Sourcing Hotlines &amp; WhatsApp Support</span>
            </h5>
            <p className="text-[11px] text-slate-400 mt-1 leading-normal max-w-md">
              Chat directly with our procurement officers in Uganda and India for real-time quotation updates, cargo tracking, or product specifications.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-4 justify-start md:justify-end items-center">
            {/* Uganda Hotline */}
            <div className="bg-slate-900/80 hover:bg-slate-900 border border-slate-800/80 rounded-lg p-3 flex items-center space-x-3.5 transition-all shadow-sm">
              <div className="p-2 bg-emerald-950/40 text-emerald-400 rounded-lg">
                <Phone className="w-4 h-4 shrink-0" />
              </div>
              <div>
                <span className="block text-[9px] font-mono tracking-wider uppercase text-emerald-400 font-bold">Uganda Direct &amp; WhatsApp</span>
                <div className="flex items-center space-x-2.5">
                  <a href="tel:+256758457415" className="text-xs font-mono font-bold text-white hover:text-emerald-400 transition-colors">
                    +256 758 457 415
                  </a>
                  <a 
                    href="https://wa.me/256758457415" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="inline-flex items-center space-x-1 px-2 py-0.5 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-[9px] rounded uppercase tracking-wider transition-colors"
                  >
                    <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.705 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413"/>
                    </svg>
                    <span>Chat</span>
                  </a>
                </div>
              </div>
            </div>

            {/* India Hotline */}
            <div className="bg-slate-900/80 hover:bg-slate-900 border border-slate-800/80 rounded-lg p-3 flex items-center space-x-3.5 transition-all shadow-sm">
              <div className="p-2 bg-amber-950/40 text-amber-500 rounded-lg">
                <Phone className="w-4 h-4 shrink-0" />
              </div>
              <div>
                <span className="block text-[9px] font-mono tracking-wider uppercase text-amber-400 font-bold">India Supply &amp; WhatsApp</span>
                <div className="flex items-center space-x-2.5">
                  <a href="tel:+916358757573" className="text-xs font-mono font-bold text-white hover:text-amber-400 transition-colors">
                    +91 635 875 7573
                  </a>
                  <a 
                    href="https://wa.me/916358757573" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="inline-flex items-center space-x-1 px-2 py-0.5 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-[9px] rounded uppercase tracking-wider transition-colors"
                  >
                    <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.705 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413"/>
                    </svg>
                    <span>Chat</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Credits strip */}
        <div className="mt-16 pt-8 border-t border-slate-900 text-center flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500 font-sans">
          <p>© {new Date().getFullYear()} Akshar Global. All rights reserved. Sourcing Reliability Facilitator.</p>
          <div className="flex space-x-4">
            <span className="text-[10px] font-mono tracking-wider uppercase">Kampala, Uganda</span>
            <span className="text-slate-800">|</span>
            <span className="text-[10px] font-mono tracking-wider uppercase">India Supply Line</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
