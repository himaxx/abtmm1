
import React from 'react';
import { Link } from 'react-router-dom';

const TattvaVigya: React.FC = () => {
    return (
        <div className="bg-white min-h-screen">
            {/* Advanced Science Hero */}
            <div className="relative pt-24 md:pt-40 lg:pt-56 pb-20 md:pb-32 bg-red-950 overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
                <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
                    <nav className="flex items-center justify-center space-x-2 text-white/40 text-[10px] md:text-xs font-black tracking-widest uppercase mb-16">
                        <Link to="/" className="hover:text-red-500 transition-colors">Home</Link>
                        <span>/</span>
                        <Link to="/activities/shiksha" className="hover:text-red-500 transition-colors">Shiksha Pariyojana</Link>
                        <span>/</span>
                        <span className="text-red-500">Tattva Vigya</span>
                    </nav>
                    <h1 className="text-6xl md:text-[12rem] font-black text-white tracking-tighter leading-none mb-10 group cursor-default">
                        Tattva <br />
                        <span className="text-red-500 italic font-serif">Vigya</span>
                    </h1>
                    <p className="text-red-400 font-black text-sm md:text-2xl uppercase tracking-[0.5em] mb-16">
                        Advanced Spiritual science
                    </p>
                    <div className="max-w-3xl mx-auto mb-20">
                        <p className="text-xl md:text-3xl text-slate-400 font-medium leading-relaxed italic border-x-2 border-red-900 px-10">
                            "An advanced curriculum launched in 2017, aiming to impart detailed scientific knowledge of Terapanth and its spiritual assets."
                        </p>
                    </div>
                </div>
            </div>

            {/* Scientific Approach Section */}
            <section className="py-24 md:py-40 bg-white">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                    <div className="space-y-12">
                        <div className="inline-block px-4 py-1.5 bg-red-50 text-red-600 rounded-lg text-xs font-black uppercase tracking-widest">Scientific Study</div>
                        <h2 className="text-4xl md:text-7xl font-black text-slate-900 tracking-tighter leading-tight">
                            Decoding <br /> <span className="text-red-600 italic font-serif">The Divine</span>
                        </h2>
                        <div className="space-y-8">
                            {[
                                { title: "Cosmology", desc: "Scientific understanding of the universe accurately described in Jain texts." },
                                { title: "Karmic Theory", desc: "Mechanical and spiritual analysis of Karma and its effects on the soul." },
                                { title: "Epistemology", desc: "The science of knowledge and its various forms in Jain philosophy." }
                            ].map((item, i) => (
                                <div key={i} className="flex gap-8 group">
                                    <div className="flex-shrink-0 w-2 h-2 rounded-full bg-red-600 mt-3 group-hover:scale-x-[4] transition-all origin-left"></div>
                                    <div>
                                        <h3 className="text-2xl font-black mb-2 uppercase tracking-tight text-slate-900">{item.title}</h3>
                                        <p className="text-slate-500 font-medium leading-relaxed">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="relative">
                        <div className="absolute -inset-10 bg-red-100 rounded-[80px] blur-3xl -z-10 opacity-60"></div>
                        <img
                            src="/activities/tattva_vigya.png"
                            className="w-full rounded-[60px] shadow-3xl border-8 border-white transform rotate-3 hover:rotate-0 transition-transform duration-700"
                            alt="Tattva Vigya"
                            onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                target.src = 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&q=80&w=800';
                            }}
                        />
                    </div>
                </div>
            </section>

            {/* Course Summary */}
            <section className="py-24 bg-slate-50">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        <div className="p-12 bg-white rounded-[50px] shadow-xl border border-slate-100 text-center">
                            <p className="text-5xl font-black text-red-600 mb-4">03</p>
                            <p className="font-bold uppercase tracking-widest text-slate-400 text-xs">Year Program</p>
                        </div>
                        <div className="p-12 bg-white rounded-[50px] shadow-xl border border-slate-100 text-center">
                            <p className="text-5xl font-black text-red-600 mb-4">05</p>
                            <p className="font-bold uppercase tracking-widest text-slate-400 text-xs">Annual Modules</p>
                        </div>
                        <div className="p-12 bg-white rounded-[50px] shadow-xl border border-slate-100 text-center">
                            <p className="text-5xl font-black text-red-600 mb-4">PG</p>
                            <p className="font-bold uppercase tracking-widest text-slate-400 text-xs">Level Study</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Action Banner */}
            <section className="py-24 md:py-40 bg-red-600 text-white text-center">
                <div className="max-w-3xl mx-auto px-6">
                    <h2 className="text-4xl md:text-8xl font-black mb-12 tracking-tighter leading-none">Elevate Your <br /><span className="italic font-serif">Perspective</span></h2>
                    <Link to="/contact" className="bg-slate-900 hover:bg-white hover:text-red-700 text-white font-black px-16 py-7 md:py-10 rounded-full transition-all transform hover:-translate-y-3 uppercase text-sm md:text-xl tracking-[0.4em] inline-block shadow-2xl">
                        Request Syllabus
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default TattvaVigya;
