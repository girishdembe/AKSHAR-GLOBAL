import React, { useState, useEffect } from 'react';
import { Menu, X, Landmark, Globe, Mail, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import aksharLogo from '../assets/images/akshar_logo_full_1779970563431.png';

interface HeaderProps {
  activeSection: string;
}

export default function Header({ activeSection }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { name: 'About', href: '#about' },
    { name: 'Raw Materials', href: '#materials' },
    { name: 'Manufacturing Plants', href: '#turnkey' },
    { name: 'Agro Products', href: '#agro' },
    { name: 'FAQs', href: '#faqs' },
  ];

  const handleScrollToSegment = (id: string) => {
    setIsOpen(false);
    const element = document.querySelector(id);
    if (element) {
      const topOffset = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: topOffset, behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-slate-950/95 backdrop-blur-md shadow-lg border-b border-slate-800/80 py-3'
            : 'bg-slate-950/80 backdrop-blur-sm border-b border-slate-900 py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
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

            {/* Desktop Nav Items */}
            <nav className="hidden lg:flex items-center space-x-1">
              {menuItems.map((item) => {
                const isActive = activeSection === item.href.substring(1);
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleScrollToSegment(item.href);
                    }}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-all relative ${
                      isActive
                        ? 'text-white bg-slate-800/50 font-semibold'
                        : 'text-slate-300 hover:text-white hover:bg-slate-900/40'
                    }`}
                  >
                    {item.name}
                    {isActive && (
                      <motion.div
                        layoutId="activeNavIndicator"
                        className="absolute bottom-1 left-4 right-4 h-0.5 bg-gradient-to-r from-sky-500 to-cyan-550 rounded-full"
                        transition={{ duration: 0.3 }}
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Right Buttons Container */}
            <div className="flex items-center space-x-3">
              <button
                onClick={() => handleScrollToSegment('#inquiry-builder')}
                id="rfq-button-navbar"
                className="hidden sm:inline-flex items-center px-4 py-2 rounded text-xs font-semibold tracking-wide uppercase transition-all bg-gradient-to-r from-sky-500 to-cyan-500 hover:from-sky-600 hover:to-cyan-600 text-slate-950 hover:text-white shadow-md focus:outline-none cursor-pointer"
              >
                Inquiry Desk
              </button>

              {/* Mobile Hamburger Menu Toggle */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                id="mobile-menu-toggle"
                className="lg:hidden p-2.5 rounded bg-slate-900 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors border border-slate-800 focus:outline-none"
                aria-label="Toggle menu"
              >
                {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden overflow-hidden border-t border-slate-800 bg-slate-950/98 px-4 py-3 space-y-1.5 focus:outline-none"
            >
              {menuItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleScrollToSegment(item.href);
                  }}
                  className="block px-4 py-3 rounded text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-900 transition-colors border-l-2 border-transparent hover:border-cyan-500"
                >
                  {item.name}
                </a>
              ))}
              <div className="pt-3 pb-1 border-t border-slate-800/60 flex flex-col space-y-2">
                <button
                  onClick={() => {
                    handleScrollToSegment('#inquiry-builder');
                    setIsOpen(false);
                  }}
                  className="py-3 px-4 rounded bg-gradient-to-r from-sky-500 to-cyan-500 text-center text-xs font-semibold uppercase tracking-wider text-slate-950 hover:text-white font-mono"
                >
                  Submit Sourcing Enquiry
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
