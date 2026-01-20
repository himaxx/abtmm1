
import React from 'react';
import { Link } from 'react-router-dom';

const Upanishad: React.FC = () => {
    return (
        <div className="bg-white min-h-screen">
            {/* Heritage Hero */}
            <div className="relative pt-24 md:pt-44 pb-20 md:pb-32 bg-rose-50/50 overflow-hidden">
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-white to-transparent"></div>
                <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
                    <nav className="flex items-center justify-center space-x-2 text-slate-400 text-[10px] md:text-xs font-black tracking-widest uppercase mb-12">
                        <Link to="/" className="hover:text-rose-600 transition-colors">Home</Link>
                        <span>/</span>
                        <Link to="/activities" className="hover:text-rose-600 transition-colors">Activities</Link>
                        <span>/</span>
                        <span className="text-rose-600">Upanishad</span>
                    </nav>
                    <h1 className="text-6xl md:text-[11rem] font-black text-slate-900 tracking-tighter leading-none mb-12">
                        Upanishad
                    </h1>
                    <p className="text-rose-600 font-black text-sm md:text-2xl uppercase tracking-[0.4em] mb-12 italic font-serif">
                        Kanya Mandal Initiative
                    </p>
                    <p className="text-xl md:text-2xl text-slate-600 font-medium leading-relaxed mb-16 max-w-4xl mx-auto text-left">
                        Upanishad is a Sanskrit word with a profound philosophical meaning—“to sit down near,” signifying the transmission of wisdom through close interaction. Drawing inspiration from this concept, the program was specially curated for Kanyamandal. Girls were encouraged to form groups and visit grandparents in their local areas, spending quality time with them. The initiative aimed to alleviate the loneliness experienced by elders while enabling the girls to learn values such as empathy, respect, and compassion through meaningful intergenerational engagement. These visits became moments of shared stories, laughter, and understanding.
                    </p>

                    {/* Interactive Polaroid Image Stack */}
                    <div className="relative py-20 px-4 md:px-0">
                        <div className="flex flex-wrap justify-center gap-8 md:gap-16">
                            {[
                                { src: "/activities/upanishad/WhatsApp Image 2026-01-20 at 10.31.17 AM (1).jpeg", rotate: "-rotate-2", caption: "Moments of connection" },
                                { src: "/activities/upanishad/WhatsApp Image 2026-01-20 at 10.31.17 AM.jpeg", rotate: "rotate-3", caption: "Sharing stories" },
                                { src: "/activities/upanishad/WhatsApp Image 2026-01-20 at 10.31.18 AM.jpeg", rotate: "-rotate-1", caption: "Intergenerational bonding" },
                            ].map((img, i) => (
                                <div
                                    key={i}
                                    className={`bg-white p-4 shadow-2xl rounded-sm border border-slate-100 transition-all duration-500 hover:scale-105 hover:rotate-0 hover:z-20 cursor-pointer ${img.rotate} group`}
                                >
                                    <div className="relative aspect-[4/5] w-full md:w-80 overflow-hidden bg-slate-50">
                                        <img src={img.src} alt={img.caption || "Program Photo"} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                        <div className="absolute inset-0 bg-rose-900/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mt-20">
                        <Link to="/contact" className="bg-rose-600 hover:bg-slate-900 text-white font-black px-16 py-6 md:py-8 rounded-full shadow-2xl transition-all transform hover:-translate-y-1 uppercase text-sm tracking-widest inline-block">
                            Join the Kanya Mandal
                        </Link>
                    </div>
                </div>
            </div>

            {/* Scale Section */}
            <section className="py-24 md:py-40 bg-slate-900 text-white text-center relative overflow-hidden">
                {/* Decorative background image */}
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                    <img src="/activities/upanishad/WhatsApp Image 2026-01-20 at 10.31.17 AM.jpeg" className="w-full h-full object-cover grayscale" alt="decoration" />
                </div>

                <div className="max-w-4xl mx-auto px-6 relative z-10">
                    <h2 className="text-4xl md:text-7xl font-black mb-12 tracking-tighter leading-tight">Preserving <br /><span className="text-rose-500 italic font-serif">Our Legacy</span></h2>
                    <p className="text-slate-400 text-xl md:text-2xl font-medium mb-16 max-w-2xl mx-auto leading-relaxed">
                        Every visit is a lesson in compassion. Thousands of our Kanya Mandal members participate in Upanishad, ensuring our values live on.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div className="flex flex-col items-center group">
                            <div className="w-20 h-20 bg-rose-500/10 border border-rose-500/20 rounded-2xl flex items-center justify-center mb-6 transition-all group-hover:bg-rose-500 group-hover:scale-110">
                                <svg className="w-10 h-10 text-rose-500 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                            </div>
                            <p className="text-3xl md:text-5xl font-black text-rose-500">294+</p>
                            <p className="font-bold uppercase tracking-widest text-[10px] md:text-xs text-slate-500 mt-2">Recorded Visits Across India & Nepal</p>
                        </div>
                        <div className="flex flex-col items-center group">
                            <div className="w-20 h-20 bg-rose-500/10 border border-rose-500/20 rounded-2xl flex items-center justify-center mb-6 transition-all group-hover:bg-rose-500 group-hover:scale-110">
                                <svg className="w-10 h-10 text-rose-500 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
                            </div>
                            <p className="text-3xl md:text-5xl font-black text-rose-500">Videos</p>
                            <p className="font-bold uppercase tracking-widest text-[10px] md:text-xs text-slate-500 mt-2">Received from 25+ States</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Upanishad;
