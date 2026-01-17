
import React from 'react';
import { Link } from 'react-router-dom';

const Rohini: React.FC = () => {
    return (
        <div className="bg-white min-h-screen">
            {/* Rural Empowerment Hero */}
            <div className="relative pt-24 md:pt-40 lg:pt-56 pb-20 md:pb-32 overflow-hidden bg-orange-50/40">
                <div className="absolute inset-0 z-0">
                    <img
                        src="/activities/rohini.png"
                        className="w-full h-full object-cover opacity-10 animate-fade-in"
                        alt="Rohini Background"
                        onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.src = 'https://images.unsplash.com/photo-1473163928189-39a0c8a95641?auto=format&fit=crop&q=80&w=1200';
                        }}
                    />
                </div>
                <div className="max-w-7xl mx-auto px-6 relative z-10 text-center lg:text-left">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-center">
                        <div className="animate-fade-in-left">
                            <nav className="flex items-center justify-center lg:justify-start space-x-2 text-slate-400 text-[10px] md:text-xs font-black tracking-widest uppercase mb-12">
                                <Link to="/" className="hover:text-orange-600 transition-colors">Home</Link>
                                <span>/</span>
                                <Link to="/activities/samriddh-rastra" className="hover:text-orange-600 transition-colors">Samriddh Rastra</Link>
                                <span>/</span>
                                <span className="text-orange-600">Rohini</span>
                            </nav>
                            <h1 className="text-6xl md:text-[11rem] font-black text-slate-900 tracking-tighter leading-[0.85] mb-12">
                                Rohini
                            </h1>
                            <p className="text-orange-600 font-black text-sm md:text-2xl uppercase tracking-[0.4em] mb-12 italic font-serif">
                                Bridging the Rural Gap
                            </p>
                            <p className="text-xl md:text-3xl text-slate-600 font-medium leading-relaxed mb-16 max-w-2xl border-l-[12px] border-orange-500 pl-10 bg-white/50 py-8 rounded-r-3xl">
                                Focused on rural development and empowering women at the grassroots level for an economically independent future.
                            </p>
                            <div className="flex flex-wrap gap-6 justify-center lg:justify-start">
                                <Link to="/contact" className="bg-orange-600 hover:bg-slate-900 text-white font-black px-12 py-6 rounded-2xl shadow-2xl transition-all transform hover:-translate-y-1 uppercase text-xs tracking-widest">
                                    Support Rural Women
                                </Link>
                                <button className="bg-white hover:bg-orange-50 text-slate-900 font-black px-12 py-6 rounded-2xl border-2 border-orange-100 transition-all uppercase text-xs tracking-widest">
                                    Our Centers
                                </button>
                            </div>
                        </div>
                        <div className="relative animate-fade-in-right group">
                            <div className="absolute -inset-8 bg-orange-400/20 rounded-full blur-[80px] group-hover:blur-[100px] transition-all"></div>
                            <img
                                src="/activities/rohini.png"
                                className="relative rounded-[60px] shadow-3xl border-8 border-white w-full h-auto transform transition-transform group-hover:scale-[1.02] duration-700"
                                alt="Rural Empowerment"
                                onError={(e) => {
                                    const target = e.target as HTMLImageElement;
                                    target.src = 'https://images.unsplash.com/photo-1473163928189-39a0c8a95641?auto=format&fit=crop&q=80&w=800';
                                }}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Grassroots Initiatives */}
            <section className="py-24 md:py-40">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center mb-40">
                        <div className="space-y-10">
                            <span className="text-orange-600 font-black tracking-widest text-xs uppercase block mb-4">Empowerment Model</span>
                            <h2 className="text-4xl md:text-7xl font-black text-slate-900 tracking-tighter leading-tight">
                                From Rural to <br /> <span className="text-orange-600 italic font-serif">Self-Reliant</span>
                            </h2>
                            <p className="text-slate-500 text-lg md:text-xl font-medium leading-relaxed">
                                Rohini works directly in villages, setting up infrastructure and training modules that enable women to earn a dignified living without migrating to urban centers.
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-10">
                                {[
                                    { title: "Sewing Training", icon: "🧵" },
                                    { title: "Computer Literacy", icon: "💻" },
                                    { title: "Micro-Enterprises", icon: "🏢" },
                                    { title: "Scholarships", icon: "🎓" }
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-4 bg-slate-50 p-6 rounded-2xl border border-slate-100 group hover:bg-orange-600 hover:text-white transition-all">
                                        <span className="text-3xl group-hover:scale-125 transition-transform">{item.icon}</span>
                                        <span className="font-bold uppercase tracking-widest text-xs">{item.title}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="relative h-[600px] rounded-[60px] overflow-hidden shadow-2xl">
                            <img src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" alt="Village Work" />
                            <div className="absolute inset-0 bg-gradient-to-t from-orange-600/40 to-transparent"></div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
                        <div className="space-y-4">
                            <p className="text-5xl font-black text-orange-600 tracking-tighter">137+</p>
                            <p className="font-black uppercase tracking-[0.2em] text-slate-400 text-xs">Sewing Centers</p>
                        </div>
                        <div className="space-y-4">
                            <p className="text-5xl font-black text-orange-600 tracking-tighter">65+</p>
                            <p className="font-black uppercase tracking-[0.2em] text-slate-400 text-xs">Computer Labs</p>
                        </div>
                        <div className="space-y-4">
                            <p className="text-5xl font-black text-orange-600 tracking-tighter">10,000+</p>
                            <p className="font-black uppercase tracking-[0.2em] text-slate-400 text-xs">Women Trained</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Support CTA */}
            <section className="py-24 md:py-40 bg-orange-600 text-white relative overflow-hidden">
                <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
                    <h2 className="text-4xl md:text-8xl font-black mb-12 tracking-tighter leading-none">Strengthen the <br /><span className="italic font-serif">Roots of India</span></h2>
                    <p className="text-orange-100 text-xl md:text-3xl font-medium mb-16 max-w-2xl mx-auto leading-relaxed">
                        Your support can help us establish more training centers and provide tools for financial independence to rural women.
                    </p>
                    <Link to="/contact" className="bg-slate-900 border-2 border-slate-900 hover:bg-white hover:text-orange-600 text-white font-black px-16 py-6 md:py-9 rounded-3xl transition-all transform hover:-translate-y-3 uppercase text-sm md:text-xl tracking-[0.3em] inline-block shadow-3xl">
                        Fund a Training Center
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Rohini;
