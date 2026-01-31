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
        <div className="max-w-[1600px] mx-auto px-4 md:px-12 flex justify-between items-center h-16 md:h-20">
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
                  <div className="dropdown-animate absolute top-full left-1/2 -translate-x-1/2 w-72 bg-white shadow-2xl py-3 z-50 overflow-visible opacity-0 invisible group-hover:opacity-100 group-hover:visible translate-y-2 group-hover:translate-y-0 transition-all duration-300 border-t-2 border-red-600">
                    {item.subItems.map((sub, sIdx) => (
                      <div key={sIdx} className="relative group/sub">
                        {sub.subItems ? (
                          <>
                            <div className="flex items-center justify-between px-6 py-3 text-[13px] font-bold text-[#4B5563] cursor-default hover:bg-slate-50 transition-colors">
                              <span>{sub.title}</span>
                              <svg className="w-3.5 h-3.5 -rotate-90 text-slate-300 group-hover/sub:text-red-700 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7" />
                              </svg>
                            </div>
                            <div className="absolute left-full top-[-12px] w-64 bg-white shadow-2xl py-3 z-50 border-t-2 border-red-600 opacity-0 invisible group-hover/sub:opacity-100 group-hover/sub:visible translate-x-1 group-hover/sub:translate-x-0 transition-all duration-300">
                              {sub.subItems.map((g, gIdx) => (
                                <Link
                                  key={gIdx}
                                  to={g.path}
                                  className="block px-6 py-3 text-[13px] font-bold text-[#4B5563] hover:text-red-700 hover:bg-slate-50 transition-colors"
                                >
                                  {g.title}
                                </Link>
                              ))}
                            </div>
                          </>
                        ) : (
                          <Link
                            to={sub.path}
                            className="block px-6 py-3 text-[13px] font-bold text-[#4B5563] hover:text-red-700 hover:bg-slate-50 transition-colors"
                          >
                            {sub.title}
                          </Link>
                        )}
                      </div>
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

      <footer className="bg-[#0f172a] text-white pt-12 pb-8 overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-600 via-orange-500 to-red-700"></div>
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 xl:gap-8">

          {/* Column 1: Branding (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <Link to="/" className="inline-block group">
              <img src="/abtmm logo.png" alt="Footer Logo" className="h-14 brightness-0 invert group-hover:scale-105 transition-transform duration-500" />
            </Link>
            <p className="text-[13px] leading-relaxed text-white/40 max-w-sm italic font-serif">
              "Empowering women through knowledge, spirituality, and unity since 1966. A global movement for social awareness and spiritual growth."
            </p>
          </div>

          {/* Column 2: Connect With Us (2 cols) */}
          <div className="lg:col-span-2 space-y-6">
            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-red-500">Connect</h3>
            <div className="flex flex-wrap gap-2.5">
              {[
                {
                  name: 'YouTube',
                  url: 'https://www.youtube.com/@akhilbhartiyaterapanthmahi3664',
                  icon: <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" /></svg>
                },
                {
                  name: 'Facebook',
                  url: 'https://www.facebook.com/abtmm.jain?mibextid=wwXIfr',
                  icon: <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.324v-21.35c0-.732-.593-1.325-1.324-1.325z" /></svg>
                },
                {
                  name: 'Instagram',
                  url: 'https://www.instagram.com/_abtmm_?igsh=a25wdncxdXVhZDIz&utm_source=qr',
                  icon: <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.332 3.608 1.308.975.975 1.245 2.242 1.308 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.332 2.633-1.308 3.608-.975.975-2.242 1.245-3.608 1.308-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.332-3.608-1.308-.975-.975-1.245-2.242-1.308-3.608-.058-1.266-.07-1.646-.07-4.85s.012-3.584.07-4.85c.062-1.366.332-2.633 1.308-3.608.975-.975 2.242-1.245 3.608-1.308 1.266-.058-1.646-.07 4.85-.07zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948s.014 3.667.072 4.947c.2 4.337 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072s3.667-.014 4.947-.072c4.337-.2 6.78-2.618 6.98-6.98.058-1.281.072-1.689.072-4.948s-.014-3.667-.072-4.947c-.2-4.338-2.617-6.78-6.98-6.98-1.28-.059-1.689-.073-4.948-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg>
                },
                {
                  name: 'X',
                  url: 'https://x.com/ABTMM2527',
                  icon: <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.134l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
                },
              ].map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center hover:bg-red-600 hover:border-red-600 hover:-translate-y-1 transition-all duration-500 group/social shadow-xl"
                >
                  <span className="sr-only">{social.name}</span>
                  <div className="group-hover/social:scale-110 transition-transform">
                    {social.icon}
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Column 3: Leadership Contacts (5 cols) */}
          <div className="lg:col-span-5 space-y-6 text-right">
            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-red-500">National Leadership</h3>
            <div className="flex flex-col sm:flex-row gap-4 justify-end">
              {/* President */}
              <div className="p-4 bg-white/5 border border-white/10 rounded-[16px] group hover:bg-white/10 transition-all duration-500 min-w-[200px]">
                <p className="font-black text-white text-[14px] tracking-tight mb-0.5">Smt. Suman Nahata</p>
                <p className="text-red-500 text-[8px] uppercase font-black tracking-widest mb-2">National President</p>
                <a href="tel:9818854120" className="inline-flex items-center text-white/40 hover:text-white transition-colors text-[11px] font-medium justify-end">
                  <svg className="w-3 h-3 mr-2 text-red-500/50" fill="currentColor" viewBox="0 0 20 20"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" /></svg>
                  9818854120
                </a>
              </div>

              {/* Secretary */}
              <div className="p-4 bg-white/5 border border-white/10 rounded-[16px] group hover:bg-white/10 transition-all duration-500 min-w-[200px]">
                <p className="font-black text-white text-[14px] tracking-tight mb-0.5">Smt. Rachana Hiran</p>
                <p className="text-red-500 text-[8px] uppercase font-black tracking-widest mb-2">General Secretary</p>
                <a href="tel:9821385587" className="inline-flex items-center text-white/40 hover:text-white transition-colors text-[11px] font-medium justify-end">
                  <svg className="w-3 h-3 mr-2 text-red-500/50" fill="currentColor" viewBox="0 0 20 20"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" /></svg>
                  9821385587
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 mt-12 pt-6 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] text-white/20 font-black uppercase tracking-[0.2em]">
          <p>© 2025 ABTMM. All Rights Reserved.</p>
          <div className="flex items-center space-x-6 mt-4 md:mt-0">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};