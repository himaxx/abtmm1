import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAVIGATION, COLORS } from '../constants';
import { NavItem } from '../types';

// Removed TopBar and DesktopNavLink as they are replaced by inline implementation in Layout

const MobileMenu = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [activeAccordion, setActiveAccordion] = useState<string | null>(null);

  return (
    <>
      <div
        className={`fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[60] transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />
      <div className={`fixed right-0 top-0 h-full w-[85%] max-w-sm bg-white z-[70] shadow-2xl transition-transform duration-500 ease-out transform ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-6 h-full flex flex-col">
          <div className="flex justify-between items-center mb-10">
            <img src="/abtmm logo.png" alt="Logo" className="h-10" />
            <button onClick={onClose} className="p-2 text-slate-400 hover:text-red-600 transition-colors">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>

          <nav className="flex-grow overflow-y-auto pr-2">
            {NAVIGATION.map((item, idx) => (
              <div key={idx} className="mb-2">
                <div className="flex items-center justify-between border-b border-slate-50">
                  {item.subItems ? (
                    <button
                      onClick={() => setActiveAccordion(activeAccordion === item.title ? null : item.title)}
                      className="flex-grow flex items-center justify-between py-4 text-base font-bold text-slate-800 hover:text-red-600 transition-colors"
                    >
                      <span>{item.title}</span>
                      <svg className={`w-5 h-5 transition-transform duration-300 ${activeAccordion === item.title ? 'rotate-180 text-red-600' : 'text-slate-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                  ) : (
                    <Link
                      to={item.path}
                      className="block w-full py-4 text-base font-bold text-slate-800 hover:text-red-600 transition-colors"
                      onClick={onClose}
                    >
                      {item.title}
                    </Link>
                  )}
                </div>
                {item.subItems && activeAccordion === item.title && (
                  <div className="pl-4 mt-1 space-y-1 border-l-2 border-slate-100 ml-1">
                    {item.subItems.map((sub, sIdx) => (
                      <div key={sIdx}>
                        <div className="flex items-center justify-between">
                          {sub.subItems ? (
                            <div className="block py-2.5 text-[14px] text-slate-600 font-bold">
                              {sub.title}
                            </div>
                          ) : (
                            <Link to={sub.path} className="block py-2.5 text-[14px] text-slate-600 font-medium hover:text-red-600" onClick={onClose}>
                              {sub.title}
                            </Link>
                          )}
                        </div>
                        {sub.subItems && (
                          <div className="pl-4 pb-2 space-y-2">
                            {sub.subItems.map((g, gIdx) => (
                              <Link key={gIdx} to={g.path} className="block text-[13px] text-slate-500 hover:text-red-600" onClick={onClose}>
                                • {g.title}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="pt-8 border-t border-slate-100">
            <button className="w-full bg-red-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-red-200 hover:bg-red-700 transition-all">
              Donate Now
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="flex flex-col min-h-screen">
      <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg' : 'bg-white'}`}>
        <div className="max-w-[1440px] mx-auto px-4 md:px-12 flex justify-between items-center h-20 md:h-24">
          <Link to="/" className="flex items-center group">
            <img src="/abtmm logo.png" alt="ABTMM Logo" className="h-14 md:h-16 group-hover:scale-105 transition-transform" />
          </Link>

          <nav className="hidden lg:flex h-full items-center ml-auto mr-8">
            {NAVIGATION.map((item, idx) => (
              <div key={idx} className="relative group h-full flex items-center">
                {item.subItems ? (
                  <div className="px-3 xl:px-5 py-8 text-[14px] font-semibold text-[#111827] group-hover:text-red-700 flex items-center transition-all whitespace-nowrap h-full tracking-tight cursor-default">
                    {item.title}
                    <svg className="w-3.5 h-3.5 ml-1.5 opacity-30 group-hover:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                ) : (
                  <Link
                    to={item.path}
                    className="px-3 xl:px-5 py-8 text-[14px] font-semibold text-[#111827] hover:text-red-700 flex items-center transition-all whitespace-nowrap h-full tracking-tight"
                  >
                    {item.title}
                  </Link>
                )}

                {/* Hover Indicator Line */}
                <div className="absolute bottom-0 left-0 w-full h-[3px] bg-red-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-full" />

                {item.subItems && (
                  <div className="dropdown-animate absolute top-full left-1/2 -translate-x-1/2 w-64 bg-white shadow-2xl py-3 z-50 overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible translate-y-2 group-hover:translate-y-0 transition-all duration-300 border-t-2 border-red-600">
                    {item.subItems.map((sub, sIdx) => (
                      <Link
                        key={sIdx}
                        to={sub.path}
                        className="block px-6 py-3 text-[13px] font-bold text-[#4B5563] hover:text-red-700 hover:bg-slate-50 transition-colors"
                      >
                        {sub.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="flex items-center">
            <button
              className="lg:hidden p-2.5 text-slate-800 bg-slate-100 rounded-xl hover:bg-slate-200 transition-colors"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h10m-10 6h16" /></svg>
            </button>
          </div>
        </div>
      </header>

      <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />

      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-[#0f172a] text-white pt-20 pb-10 overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-600 via-orange-500 to-red-700"></div>
        <div className="max-w-7xl mx-auto px-4 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 xl:gap-16">
          <div className="space-y-8">
            <div className="flex items-center space-x-4">
              <img src="/abtmm logo.png" alt="Footer Logo" className="h-16 brightness-0 invert" />
              <div className="h-10 w-[1px] bg-white/20"></div>
              <p className="text-[14px] leading-tight font-serif italic text-white/70">"Stronger Women...<br />Stronger World"</p>
            </div>

            <div className="space-y-6">
              <h3 className="text-sm font-bold uppercase tracking-widest text-red-500">Contact National Office</h3>
              <div className="space-y-4">
                <div className="group">
                  <p className="font-bold text-white text-base">Smt. Suman Nahata</p>
                  <p className="text-white/40 text-[12px] uppercase font-semibold">National President</p>
                  <a href="tel:9818854120" className="flex items-center mt-2 text-white/60 hover:text-red-400 transition-colors">
                    <span className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center mr-3 group-hover:bg-red-500/20 transition-all">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" /></svg>
                    </span>
                    9818854120
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-base font-bold mb-8 relative inline-block">
              Quick Navigation
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-red-600 rounded-full"></span>
            </h3>
            <ul className="space-y-3 text-[14px] text-white/50">
              {['About Us', 'Activities', 'Gallery', 'Downloads', 'Contact'].map(link => (
                <li key={link}>
                  <Link to={`/${link.toLowerCase().replace(' ', '-')}`} className="hover:text-white hover:translate-x-2 transition-all flex items-center">
                    <span className="w-1.5 h-1.5 bg-red-600/40 rounded-full mr-3"></span>
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-base font-bold mb-8 relative inline-block">
              Our Vision
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-red-600 rounded-full"></span>
            </h3>
            <p className="text-white/50 text-[14px] leading-relaxed italic mb-8">
              ABTMM aims to create a socially aware, spiritually grounded, and economically independent community of women who lead with integrity.
            </p>
            <div className="flex space-x-4">
              {[1, 2, 3, 4].map(i => (
                <a key={i} href="#" className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center hover:bg-red-600 hover:-translate-y-1 transition-all duration-300">
                  <span className="sr-only">Social Link</span>
                  <div className="w-4 h-4 bg-current"></div>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-base font-bold mb-8 relative inline-block">
              Newsletter
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-red-600 rounded-full"></span>
            </h3>
            <p className="text-[13px] text-white/50 mb-6 italic">Stay updated with our latest social initiatives and achievements.</p>
            <form className="relative group">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-white/5 border border-white/10 px-5 py-3.5 w-full text-sm rounded-xl focus:bg-white/10 focus:border-red-500 outline-none transition-all placeholder:text-white/20"
              />
              <button className="absolute right-2 top-2 bg-red-600 hover:bg-red-700 text-white px-4 py-1.5 rounded-lg transition-all text-[12px] font-bold shadow-lg shadow-red-900/40">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-12 mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[12px] text-white/30 font-medium tracking-tight">
          <p>© 2025 ABTMM. Designed for the Stronger Woman.</p>
          <div className="flex items-center space-x-6 mt-6 md:mt-0">
            <div className="flex space-x-4">
              <Link to="/privacy" className="hover:text-white transition-colors">Privacy</Link>
              <Link to="/terms" className="hover:text-white transition-colors">Terms</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};