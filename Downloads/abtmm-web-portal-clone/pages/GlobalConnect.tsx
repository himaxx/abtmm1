
import React from 'react';
import { Link } from 'react-router-dom';

const GlobalConnect: React.FC = () => {
    return (
        <div className="bg-white min-h-screen">
            {/* International/Global Hero */}
            <div className="relative py-24 md:py-48 bg-slate-900 overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1521295121683-b9916d7b136e?auto=format&fit=crop&q=80&w=1600')] bg-cover bg-fixed opacity-20"></div>
                <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
                    <nav className="flex items-center justify-center space-x-2 text-white/40 text-[10px] md:text-xs font-black tracking-widest uppercase mb-16">
                        <Link to="/" className="hover:text-amber-500 transition-colors">Home</Link>
                        <span>/</span>
                        <Link to="/activities/saksham-naari" className="hover:text-amber-500 transition-colors">Saksham Naari</Link>
                        <span>/</span>
                        <span className="text-amber-500">Global Connect</span>
                    </nav>
                    <h1 className="text-6xl md:text-[11rem] font-black text-white tracking-tighter leading-none mb-10 group cursor-default">
                        Global <br />
                        <span className="text-amber-500 italic font-serif">Connect</span>
                    </h1>
                    <p className="text-white text-sm md:text-2xl uppercase tracking-[0.5em] mb-16 font-black opacity-80">
                        International Women's Day & Beyond
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6 animate-slide-up">
                        <Link to="/contact" className="bg-amber-600 hover:bg-white hover:text-amber-600 text-white font-black px-12 py-5 rounded-full shadow-2xl transition-all transform hover:-translate-y-1 active:scale-95 uppercase text-xs tracking-widest">
                            Join our Global Network
                        </Link>
                        <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 font-black px-12 py-5 rounded-full transition-all uppercase text-xs tracking-widest">
                            View Conferences
                        </button>
                    </div>
                </div>
            </div>

            {/* Mission Section */}
            <section className="py-24 md:py-40 bg-white">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                    <div className="order-2 lg:order-1 relative">
                        <div className="absolute -inset-10 bg-amber-50 rounded-full blur-3xl -z-10"></div>
                        <img
                            src="/activities/international_womens_day.png"
                            className="w-full rounded-[60px] shadow-3xl transform -rotate-2 hover:rotate-0 transition-transform duration-700 border-8 border-white"
                            alt="Global Women"
                            onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                target.src = 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800';
                            }}
                        />
                    </div>
                    <div className="order-1 lg:order-2 space-y-10">
                        <div className="inline-block px-4 py-1.5 bg-amber-50 text-amber-600 rounded-lg text-xs font-black uppercase tracking-widest">World Forums</div>
                        <h2 className="text-4xl md:text-7xl font-black text-slate-900 tracking-tighter leading-tight">
                            Building <br /> <span className="text-amber-600 italic font-serif">Bridges Worldwide</span>
                        </h2>
                        <div className="space-y-6 text-slate-500 text-lg md:text-xl font-medium leading-relaxed">
                            <p>
                                Through active participation in global forums, ABTMM aims to showcase the strength, leadership, and compassion of Terapanthi women while building bridges with women leaders and organizations worldwide.
                            </p>
                            <p>
                                We celebrate International Women's Day with global summits, connecting the wisdom of our heritage with the challenges of the modern global landscape.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Global Reach Grid */}
            <section className="py-24 bg-slate-50">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        {[
                            { title: "UN Conferences", desc: "Representing Terapanthi women at United Nations and international social forums." },
                            { title: "Digital Summits", desc: "Virtual events connecting our 500+ branches with global thought leaders." },
                            { title: "Cultural Exchange", desc: "Showcasing Jain values and Indian heritage to the international community." }
                        ].map((item, idx) => (
                            <div key={idx} className="p-12 bg-white rounded-[50px] shadow-xl hover:shadow-2xl transition-all border border-slate-100 group">
                                <h3 className="text-slate-900 text-2xl font-black mb-6 tracking-tight group-hover:text-amber-600 transition-colors uppercase tracking-widest leading-none">{item.title}</h3>
                                <p className="text-slate-500 font-medium leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Final World CTA */}
            <section className="py-32 md:py-56 text-center bg-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-5 pointer-events-none">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] border-[50px] border-amber-600 rounded-full animate-ping"></div>
                </div>
                <div className="max-w-4xl mx-auto px-6 relative z-10">
                    <h2 className="text-4xl md:text-[8rem] font-black text-slate-900 tracking-tighter mb-16 leading-[0.8]">
                        A Future <br /><span className="text-amber-600 italic font-serif">Without Borders</span>
                    </h2>
                    <Link to="/contact" className="bg-amber-600 hover:bg-slate-900 text-white font-black px-16 py-6 md:py-10 rounded-full transition-all transform hover:-translate-y-3 uppercase text-sm md:text-xl tracking-widest shadow-[0_30px_60px_-15px_rgba(217,119,6,0.5)]">
                        Volunteer Globally
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default GlobalConnect;
