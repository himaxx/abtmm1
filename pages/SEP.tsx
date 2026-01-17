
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
                    <p className="text-amber-500 font-black text-sm md:text-2xl uppercase tracking-[0.4em] mb-12 italic font-serif opacity-90">
                        Spiritual Enhancement Program
                    </p>
                    <p className="text-xl md:text-3xl text-slate-400 font-medium leading-relaxed mb-16 max-w-2xl mx-auto">
                        A 90-day online certificate course introducing the foundations of Jainism and Terapanth tradition.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <button className="bg-amber-600 hover:bg-white hover:text-amber-600 text-white font-black px-12 py-5 rounded-full shadow-2xl transition-all transform hover:-translate-y-1 uppercase text-xs tracking-widest">
                            Register for Next Batch
                        </button>
                        <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 font-black px-12 py-5 rounded-full transition-all uppercase text-xs tracking-widest">
                            Course Outlook
                        </button>
                    </div>
                </div>
            </div>

            {/* Course Details */}
            <section className="py-24 md:py-40">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                        <div className="space-y-12">
                            <h2 className="text-4xl md:text-7xl font-black text-slate-900 tracking-tighter leading-tight">
                                Journey to <br /> <span className="text-amber-600 italic font-serif">Self-Discovery</span>
                            </h2>
                            <p className="text-slate-500 text-lg md:text-xl font-medium leading-relaxed">
                                The Spiritual Enhancement Program is designed for modern seekers who wish to understand the timeless wisdom of Jainism in a structured, digital environment.
                            </p>
                            <div className="space-y-6">
                                {[
                                    { title: "Foundations of Jainism", desc: "Understanding the core principles of non-violence, truth, and non-attachment." },
                                    { title: "Terapanth Tradition", desc: "A deep dive into the history, values, and practices of the Terapanth sect." },
                                    { title: "Mindful Living", desc: "Practical techniques to integrate spiritual values into personal and professional life." }
                                ].map((item, i) => (
                                    <div key={i} className="flex gap-6 items-start">
                                        <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 font-black text-sm flex-shrink-0">
                                            {i + 1}
                                        </div>
                                        <div>
                                            <h3 className="font-black text-slate-900 uppercase tracking-tight">{item.title}</h3>
                                            <p className="text-slate-500 text-sm font-medium">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="bg-slate-50 p-12 rounded-[80px] border border-slate-100 text-center">
                            <div className="grid grid-cols-2 gap-8">
                                <div className="p-8 bg-white rounded-3xl shadow-lg">
                                    <p className="text-3xl font-black text-amber-600">90</p>
                                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Total Days</p>
                                </div>
                                <div className="p-8 bg-white rounded-3xl shadow-lg">
                                    <p className="text-3xl font-black text-amber-600">100%</p>
                                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Online</p>
                                </div>
                                <div className="p-8 bg-white rounded-3xl shadow-lg">
                                    <p className="text-3xl font-black text-amber-600">1.2k</p>
                                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Alumni</p>
                                </div>
                                <div className="p-8 bg-white rounded-3xl shadow-lg">
                                    <p className="text-3xl font-black text-amber-600">24/7</p>
                                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Support</p>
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
