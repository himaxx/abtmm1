
import React from 'react';
import { Link } from 'react-router-dom';

const Ankuram: React.FC = () => {
    const features = [
        {
            title: "Garbh Sanskar",
            description: "Ancient wisdom for the modern mother, focusing on spiritual and mental tuning.",
            icon: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
        },
        {
            title: "Emotional Wellness",
            description: "Guided meditation and stress management for a peaceful pregnancy.",
            icon: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
        },
        {
            title: "Virtuous Living",
            description: "Daily routines and habits that foster positive traits in the child.",
            icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
        }
    ];

    return (
        <div className="bg-white min-h-screen">
            {/* Hero Section */}
            <div className="relative bg-white pt-24 md:pt-32 pb-16 md:pb-24 overflow-hidden">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center">
                    <div className="relative z-10 animate-fade-in-left">
                        <nav className="flex items-center space-x-2 text-slate-400 text-[10px] md:text-xs font-black tracking-widest uppercase mb-8">
                            <Link to="/" className="hover:text-red-600 transition-colors">Home</Link>
                            <span>/</span>
                            <Link to="/activities/adarsh-parivar" className="hover:text-red-600 transition-colors">Adarsh Parivar</Link>
                            <span>/</span>
                            <span className="text-red-600">Ankuram</span>
                        </nav>
                        <span className="inline-block px-4 py-1 bg-red-50 text-red-600 text-[10px] md:text-xs font-black uppercase tracking-widest rounded-full mb-6">Sowing Seeds of Virtue</span>
                        <h1 className="text-5xl md:text-8xl font-black text-slate-900 tracking-tighter leading-none mb-8">
                            Ankuram <br />
                            <span className="text-red-600 italic font-serif text-3xl md:text-6xl">Garbh Shishu Sanskar</span>
                        </h1>
                        <p className="text-base md:text-xl text-slate-600 font-medium leading-relaxed mb-10 max-w-xl">
                            A unique initiative focusing on nurturing values and positivity in the unborn child through the spiritual and emotional well-being of the mother.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <button className="bg-red-600 hover:bg-slate-900 text-white font-black px-10 py-5 rounded-2xl transition-all transform hover:-translate-y-1 uppercase text-xs tracking-widest">
                                Join Workshop
                            </button>
                            <button className="bg-slate-50 hover:bg-white text-slate-900 font-black px-10 py-5 rounded-2xl border-2 border-slate-100 transition-all uppercase text-xs tracking-widest">
                                Download Guide
                            </button>
                        </div>
                    </div>
                    <div className="relative animate-fade-in-right">
                        <div className="absolute -inset-10 bg-red-100/50 rounded-full blur-3xl -z-10 animate-pulse"></div>
                        <div className="relative bg-white p-3 rounded-[40px] md:rounded-[60px] shadow-3xl border border-slate-100 overflow-hidden group">
                            <img
                                src="/ankuram_program.png"
                                alt="Ankuram Program"
                                className="w-full h-auto rounded-[32px] md:rounded-[50px] transition-transform duration-1000 group-hover:scale-105"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Core Concepts */}
            <section className="py-20 md:py-32 bg-slate-50">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16 md:mb-24">
                        <h2 className="text-3xl md:text-6xl font-black text-slate-900 tracking-tighter mb-6 underline decoration-red-600 decoration-8 underline-offset-8">Core Foundation</h2>
                        <p className="text-slate-500 text-base md:text-xl font-medium max-w-2xl mx-auto italic">
                            "The first classroom of a child is the mother's womb."
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
                        {features.map((item, idx) => (
                            <div key={idx} className="bg-white p-10 rounded-[40px] shadow-xl shadow-slate-200/50 hover:shadow-2xl transition-all transform hover:-translate-y-2 border border-slate-100">
                                <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center text-red-600 mb-8">
                                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.icon} />
                                    </svg>
                                </div>
                                <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">{item.title}</h3>
                                <p className="text-slate-500 font-medium leading-relaxed">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Impact Section */}
            <section className="py-20 md:py-32 bg-white">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <div className="inline-block px-10 py-16 md:px-20 md:py-32 bg-slate-900 rounded-[60px] md:rounded-[100px] text-white overflow-hidden relative w-full">
                        <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/20 rounded-full blur-[100px] -mr-48 -mt-48"></div>
                        <div className="relative z-10">
                            <h2 className="text-4xl md:text-7xl font-black mb-8 tracking-tighter">1,500+ Happy Mothers</h2>
                            <p className="text-slate-400 text-lg md:text-2xl font-medium max-w-2xl mx-auto mb-12">
                                Join a community of conscious mothers dedicated to raising a healthy and virtuous generation.
                            </p>
                            <Link to="/contact" className="bg-red-600 hover:bg-white hover:text-red-600 text-white font-black px-12 py-6 rounded-3xl transition-all transform hover:-translate-y-2 uppercase text-xs tracking-widest inline-block shadow-2xl">
                                Start Your Journey
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Ankuram;
