
import React from 'react';
import { Link } from 'react-router-dom';

const Srijan: React.FC = () => {
    return (
        <div className="bg-white min-h-screen">
            {/* National Hero Section */}
            <div className="relative pt-24 pb-20 md:pt-40 md:pb-32 bg-emerald-950 overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')] opacity-10"></div>
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-center text-left">
                        <div className="animate-fade-in-left">
                            <nav className="flex items-center space-x-2 text-white/40 text-[10px] md:text-xs font-black tracking-widest uppercase mb-12">
                                <Link to="/" className="hover:text-emerald-500 transition-colors">Home</Link>
                                <span>/</span>
                                <Link to="/activities/samriddh-rastra" className="hover:text-emerald-500 transition-colors">Samriddh Rastra</Link>
                                <span>/</span>
                                <span className="text-emerald-500">Srijan</span>
                            </nav>
                            <h1 className="text-6xl md:text-[10rem] font-black text-white tracking-tighter leading-[0.85] mb-10">
                                Srijan
                            </h1>
                            <p className="text-emerald-400 font-black text-sm md:text-2xl uppercase tracking-[0.4em] mb-12 italic font-serif opacity-80">
                                Public Development & Leadership
                            </p>
                            <p className="text-lg md:text-2xl text-slate-300 font-medium leading-relaxed mb-16 max-w-xl">
                                Encouraging women's active involvement in social, civic, and public welfare projects, promoting community-building and leadership.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <Link to="/contact" className="bg-emerald-600 hover:bg-white hover:text-emerald-600 text-white font-black px-12 py-5 rounded-2xl shadow-2xl transition-all transform hover:-translate-y-1 uppercase text-xs tracking-widest">
                                    Volunteer for Project
                                </Link>
                                <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 font-black px-12 py-5 rounded-2xl transition-all uppercase text-xs tracking-widest">
                                    Our Impact
                                </button>
                            </div>
                        </div>
                        <div className="relative animate-fade-in-right">
                            <div className="absolute -inset-10 bg-emerald-500/20 rounded-full blur-[100px]"></div>
                            <img
                                src="/activities/srijan.png"
                                className="relative rounded-[60px] shadow-3xl border border-white/10 w-full h-auto transform rotate-2"
                                alt="Public Development"
                                onError={(e) => {
                                    const target = e.target as HTMLImageElement;
                                    target.src = 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=800';
                                }}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Core Focus Areas */}
            <section className="py-24 md:py-40 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-20 md:mb-32">
                        <span className="text-emerald-600 font-black tracking-[0.4em] text-xs uppercase mb-6 block">Foundation of Society</span>
                        <h2 className="text-4xl md:text-7xl font-black text-slate-900 tracking-tighter mb-10">Building a <span className="text-emerald-600 italic font-serif">Better Nation</span></h2>
                        <div className="h-1.5 w-40 bg-emerald-600 mx-auto rounded-full"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {[
                            { title: "Civic Leadership", desc: "Training women to take active roles in local governance and community decision-making." },
                            { title: "Social Infrastructure", desc: "Collaborating on projects that improve public facilities, sanitation, and safety." },
                            { title: "Welfare Projects", desc: "Direct action in poverty alleviation, food security, and education for the underprivileged." }
                        ].map((item, i) => (
                            <div key={i} className="p-12 bg-slate-50 rounded-[50px] border border-slate-100 hover:bg-white hover:shadow-2xl transition-all duration-500 group">
                                <h3 className="text-2xl font-black text-slate-900 mb-6 uppercase tracking-tight group-hover:text-emerald-600 transition-colors leading-[1.1]">{item.title}</h3>
                                <p className="text-slate-500 font-medium leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Achievement Callout */}
            <section className="py-24 md:py-40 bg-slate-900 overflow-hidden relative">
                <div className="absolute inset-0 opacity-10">
                    <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                        <path d="M0 0 L100 100 M100 0 L0 100" stroke="white" strokeWidth="0.1" />
                    </svg>
                </div>
                <div className="max-w-7xl mx-auto px-6 relative z-10 text-center text-white">
                    <h2 className="text-4xl md:text-8xl font-black mb-16 tracking-tighter capitalize leading-none">Your contribution <br /> <span className="text-emerald-500 italic font-serif">Makes the difference</span></h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-5xl mx-auto mb-20">
                        <div className="p-10 border border-white/10 rounded-3xl bg-white/5">
                            <p className="text-5xl font-black mb-2 text-emerald-500">100+</p>
                            <p className="font-bold uppercase tracking-widest text-xs text-slate-400">Civic Projects</p>
                        </div>
                        <div className="p-10 border border-white/10 rounded-3xl bg-white/5">
                            <p className="text-5xl font-black mb-2 text-emerald-500">50k+</p>
                            <p className="font-bold uppercase tracking-widest text-xs text-slate-400">Active Volunteers</p>
                        </div>
                        <div className="p-10 border border-white/10 rounded-3xl bg-white/5">
                            <p className="text-5xl font-black mb-2 text-emerald-500">250+</p>
                            <p className="font-bold uppercase tracking-widest text-xs text-slate-400">Rural Centers</p>
                        </div>
                    </div>
                    <Link to="/contact" className="bg-emerald-600 hover:bg-white hover:text-emerald-600 text-white font-black px-16 py-6 md:py-8 rounded-full transition-all transform hover:-translate-y-3 uppercase text-sm md:text-xl tracking-[0.3em] inline-block shadow-2xl shadow-emerald-900/40">
                        Contact Project Lead
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Srijan;
