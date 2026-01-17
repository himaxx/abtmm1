import React from 'react';
import { ACHIEVEMENTS } from '../constants';
import { Link } from 'react-router-dom';

const Achievements = () => {
    return (
        <div className="bg-white">
            {/* Hero Section - Perfectly aligned to header */}
            <section className="bg-slate-950 py-12 md:py-20 relative overflow-hidden mx-6 md:mx-12 rounded-[32px] md:rounded-[60px]">
                <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-red-600/10 rounded-full blur-[100px] -mr-48 -mt-48"></div>
                <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-red-600/5 rounded-full blur-[100px] -ml-32 -mb-32"></div>

                <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 text-center animate-fade-in-up">
                    <span className="text-red-500 font-black tracking-[0.5em] text-[10px] md:text-[11px] uppercase mb-4 block drop-shadow-2xl">Excellence in Action</span>
                    <h1 className="text-3xl sm:text-5xl md:text-7xl font-black text-white tracking-tighter leading-tight mb-6">
                        Past <span className="text-red-600 italic font-serif">Milestones</span>
                    </h1>
                    <p className="text-white/40 max-w-2xl mx-auto text-base md:text-xl font-medium leading-relaxed italic">
                        "We do not just dream of change; we create it through collective will and spiritual dedication."
                    </p>
                </div>
            </section>

            {/* Stats Section - Compact spacing */}
            <section className="bg-slate-50 py-10 md:py-16 rounded-[32px] md:rounded-[60px] mx-6 md:mx-12 mt-8 md:mt-12 overflow-hidden relative border border-slate-100 shadow-sm animate-fade-in">
                <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 text-center">
                        <div>
                            <div className="text-4xl md:text-6xl font-black text-red-600 mb-1 md:mb-2 tracking-tighter">75,000+</div>
                            <p className="text-slate-500 font-bold uppercase tracking-widest text-[9px] md:text-xs">Empowered Women</p>
                        </div>
                        <div>
                            <div className="text-4xl md:text-6xl font-black text-slate-900 mb-1 md:mb-2 tracking-tighter">500+</div>
                            <p className="text-slate-500 font-bold uppercase tracking-widest text-[9px] md:text-xs">Active Branches</p>
                        </div>
                        <div>
                            <div className="text-4xl md:text-6xl font-black text-slate-900 mb-1 md:mb-2 tracking-tighter">146M+</div>
                            <p className="text-slate-500 font-bold uppercase tracking-widest text-[9px] md:text-xs">Mantra Chants</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Grid Section - Top padding reduced */}
            <section className="py-8 md:py-16 max-w-7xl mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-start">
                    {ACHIEVEMENTS.map((item, idx) => (
                        <div key={item.id} className="group relative" style={{ animationDelay: `${idx * 100}ms` }}>
                            <div className="relative aspect-video rounded-[32px] md:rounded-[48px] overflow-hidden mb-8 shadow-2xl transition-all duration-700 md:group-hover:-translate-y-2 group-hover:rotate-1 border border-slate-100 group-hover:border-red-600/30">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-105"
                                />
                                {/* Clean look - removed overlays */}
                            </div>

                            <div className="px-4">
                                <div className="flex items-center gap-3 mb-4">
                                    <span className="bg-red-600 text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg shadow-red-200">
                                        {item.impact}
                                    </span>
                                    <span className="text-slate-400 text-[10px] uppercase font-black tracking-widest">
                                        {item.date || 'ABTMM Milestone'}
                                    </span>
                                </div>
                                <h2 className="text-2xl md:text-4xl font-black text-slate-900 tracking-tighter leading-tight uppercase group-hover:text-red-500 transition-all duration-500 mb-6">
                                    {item.title}
                                </h2>
                                <p className="text-slate-500 text-lg md:text-xl font-medium leading-relaxed mb-10 max-w-xl">
                                    {item.description}
                                </p>

                                <div className="flex flex-wrap gap-4">
                                    <Link
                                        to={item.path}
                                        className="inline-flex items-center gap-4 text-slate-900 group/link"
                                    >
                                        <div className="w-14 h-14 rounded-full border-2 border-slate-100 flex items-center justify-center group-hover/link:bg-red-600 group-hover/link:border-red-600 transition-all duration-500">
                                            <svg className="w-6 h-6 group-hover/link:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                            </svg>
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-red-600 mb-1">Explore</span>
                                            <span className="text-sm font-black uppercase tracking-widest">Full Achievement Story</span>
                                        </div>
                                    </Link>

                                    {item.pdfUrl && (
                                        <a
                                            href={item.pdfUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-4 text-slate-900 group/doc"
                                        >
                                            <div className="w-14 h-14 rounded-full border-2 border-slate-100 flex items-center justify-center group-hover/doc:bg-slate-900 group-hover/doc:border-slate-900 transition-all duration-500">
                                                <svg className="w-6 h-6 group-hover/doc:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                                                </svg>
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-1">Document</span>
                                                <span className="text-sm font-black uppercase tracking-widest">View Program PDF</span>
                                            </div>
                                        </a>
                                    )}
                                </div>
                            </div>

                            {/* Subtle number indicator */}
                            <div className="absolute -top-12 -left-12 text-[150px] font-black text-slate-50 select-none -z-10 group-hover:text-red-50/50 transition-colors duration-700">
                                0{idx + 1}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

        </div>
    );
};

export default Achievements;
