
import React from 'react';
import { Link } from 'react-router-dom';

const SEP: React.FC = () => {
    return (
        <div className="bg-white min-h-screen">
            {/* Spiritual Hero */}
            <div className="relative pt-24 md:pt-44 pb-20 md:pb-32 bg-slate-950 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="/Carousel/4.jpg"
                        className="w-full h-full object-cover opacity-20"
                        alt="SEP Background"
                    />
                </div>
                <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
                    <nav className="flex items-center justify-center space-x-2 text-white/40 text-[10px] md:text-xs font-black tracking-widest uppercase mb-12">
                        <Link to="/" className="hover:text-amber-500 transition-colors">Home</Link>
                        <span>/</span>
                        <Link to="/activities" className="hover:text-amber-500 transition-colors">Activities</Link>
                        <span>/</span>
                        <span className="text-amber-500">SEP</span>
                    </nav>
                    <h1 className="text-6xl md:text-[10rem] font-black text-white tracking-tighter leading-none mb-12">
                        SEP
                    </h1>
                    <div className="flex flex-col items-center gap-4 mb-12">
                        <p className="text-amber-500 font-black text-sm md:text-2xl uppercase tracking-[0.4em] italic font-serif opacity-90">
                            Spiritual Enhancement Program
                        </p>
                        <div className="bg-amber-600/20 backdrop-blur-md border border-amber-500/30 px-6 py-2 rounded-full">
                            <p className="text-amber-500 text-[10px] md:text-xs font-black uppercase tracking-widest text-center">
                                Verified Certificate by Jain Vishva Bharati Institute (JVBI), Ladnun
                            </p>
                        </div>
                    </div>
                    <p className="text-xl md:text-3xl text-slate-400 font-medium leading-relaxed mb-16 max-w-3xl mx-auto">
                        A 90-day online certificate course designed to introduce participants to the foundations of Jainism and the unique Terapanth tradition.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <button className="bg-amber-600 hover:bg-white hover:text-amber-600 text-white font-black px-12 py-5 rounded-full shadow-2xl transition-all transform hover:-translate-y-1 uppercase text-xs tracking-widest">
                            Register for Next Batch
                        </button>
                        <div className="flex bg-white/5 rounded-full border border-white/10 p-1">
                            <span className="px-4 py-2 text-[10px] font-black uppercase tracking-widest text-white/40">Available In:</span>
                            <span className="px-4 py-2 text-[10px] font-black uppercase tracking-widest text-white border-l border-white/10">Hindi</span>
                            <span className="px-4 py-2 text-[10px] font-black uppercase tracking-widest text-white border-l border-white/10">English</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Course Details */}
            <section className="py-24 md:py-40 relative">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
                        <div className="space-y-12">
                            <h2 className="text-4xl md:text-7xl font-black text-slate-900 tracking-tighter leading-tight">
                                Six Modules of <br /> <span className="text-amber-600 italic font-serif">Wisdom</span>
                            </h2>
                            <div className="prose prose-lg text-slate-500 max-w-none">
                                <p>ABTMM Spiritual Enrichment Program offers a comprehensive journey available in both English and Hindi. The course provides flexibility through bilingual access and easy language switching.</p>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                                {[
                                    { title: "Jain Philosophy", desc: "Exploration of the core foundations and worldview of Jain thought." },
                                    { title: "Core Principles", desc: "Deep dive into Non-violence (Ahimsa) and Non-attachment (Aparigraha)." },
                                    { title: "Theory of Karma", desc: "Understanding the intricate mechanics of action and consequence." },
                                    { title: "Life Beyond Death", desc: "Perspectives on the soul's journey and eternal spiritual truths." },
                                    { title: "Terapanth Identity", desc: "The distinctive values and history of the Terapanth order." },
                                    { title: "Applied Jainism", desc: "Practical application of values in modern daily life." }
                                ].map((item, i) => (
                                    <div key={i} className="group p-6 bg-slate-50 rounded-3xl border border-slate-100 hover:border-amber-200 hover:bg-amber-50/50 transition-all">
                                        <div className="w-8 h-8 rounded-lg bg-amber-600 text-white flex items-center justify-center font-black text-xs mb-4 shadow-lg shadow-amber-200">
                                            {i + 1}
                                        </div>
                                        <h3 className="font-black text-slate-900 uppercase tracking-tight mb-2 text-sm">{item.title}</h3>
                                        <p className="text-slate-500 text-xs font-medium leading-relaxed">{item.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="bg-slate-50 p-8 md:p-12 rounded-[50px] md:rounded-[80px] border border-slate-100 flex flex-col justify-center">
                            <div className="mb-10 text-left">
                                <h3 className="text-2xl font-black text-slate-900 tracking-tight mb-2">Registration Trends</h3>
                                <p className="text-slate-500 text-sm font-medium">Progress report as of 31st December 2025</p>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
                                <div className="p-8 bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-50 transform hover:-translate-y-2 transition-all duration-500 group">
                                    <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-amber-600 transition-colors">
                                        <svg className="w-6 h-6 text-amber-600 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                                    </div>
                                    <p className="text-4xl md:text-5xl font-black text-slate-900 mb-1 tracking-tighter">1343</p>
                                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-amber-600">Total Enrolled</p>
                                </div>
                                <div className="p-8 bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-50 transform hover:-translate-y-2 transition-all duration-500 group">
                                    <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-green-600 transition-colors">
                                        <svg className="w-6 h-6 text-green-600 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                    </div>
                                    <p className="text-4xl md:text-5xl font-black text-slate-900 mb-1 tracking-tighter">446</p>
                                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-green-600">Successfully Completed</p>
                                </div>
                                <div className="p-8 bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-50 transform hover:-translate-y-2 transition-all duration-500 group">
                                    <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
                                        <svg className="w-6 h-6 text-blue-600 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                    </div>
                                    <p className="text-4xl md:text-5xl font-black text-slate-900 mb-1 tracking-tighter">90</p>
                                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-600">Days Duration</p>
                                </div>
                                <div className="p-8 bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-50 transform hover:-translate-y-2 transition-all duration-500 group">
                                    <div className="w-12 h-12 bg-purple-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-purple-600 transition-colors">
                                        <svg className="w-6 h-6 text-purple-600 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" /></svg>
                                    </div>
                                    <p className="text-4xl md:text-5xl font-black text-slate-900 mb-1 tracking-tighter">100%</p>
                                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-purple-600">Digital Access</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default SEP;
