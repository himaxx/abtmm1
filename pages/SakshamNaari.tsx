
import React from 'react';
import { Link } from 'react-router-dom';

const SakshamNaari = () => {
    const programs = [
        {
            title: "Shri Utsav",
            subtitle: "Promotion of Home-based Enterprises",
            description: "A platform to encourage and showcase women-led businesses, especially those operated from home. It aims to support local entrepreneurship, strengthen financial independence, and inspire creativity and innovation among women.",
            image: "activities/shri_utsav.png",
            color: "bg-rose-500",
            lightColor: "bg-rose-50",
            path: "/activities/shri-utsav"
        },
        {
            title: "Rachna",
            subtitle: "A New Dimension of Skill Development",
            description: "Dedicated to training and developing skills that align with changing times, “Rachna” helps women enhance their abilities in arts, crafts, technology, and management — empowering them to transform their talents into opportunities.",
            image: "activities/rachna_skill_dev.png",
            color: "bg-sky-500",
            lightColor: "bg-sky-50",
            path: "/activities/rachna"
        },
        {
            title: "Kalpataru",
            subtitle: "The Terapanthi Women’s Marketplace",
            description: "An innovative step toward digital empowerment, “Kalpataru” will function as an exclusive online platform— connecting buyers and sellers within the community and promoting women’s economic growth.",
            image: "activities/kalpataru_marketplace.png",
            color: "bg-pink-500",
            lightColor: "bg-pink-50",
            path: "/activities/kalpataru"
        },
        {
            title: "Kaamdhenu",
            subtitle: "Celebrating Jain Cuisine",
            description: "This unique endeavor promotes the richness and purity of Jain food culture. Through workshops, exhibitions, and culinary events, it highlights the principles of health, non-violence, and tradition embedded in Jain cuisine.",
            image: "activities/kaamdhenu_cuisine.png",
            color: "bg-red-600",
            lightColor: "bg-red-50",
            path: "/activities/kaamdhenu"
        },
        {
            title: "International Women’s Day",
            subtitle: "Global connect",
            description: "Through active participation in global forums, ABTMM aims to showcase the strength, leadership, and compassion of Terapanthi women while building bridges with women leaders and organizations worldwide.",
            image: "activities/international_womens_day.png",
            color: "bg-amber-500",
            lightColor: "bg-amber-50",
            path: "/activities/global-connect"
        }
    ];

    return (
        <div className="bg-slate-50 min-h-screen">
            {/* Hero Header */}
            <div className="relative bg-[#1e293b] py-8 md:py-12 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-red-600/20 to-indigo-600/20 opacity-40"></div>
                <div className="max-w-[1600px] mx-auto px-6 md:px-12 relative z-10">
                    <nav className="flex items-center space-x-2 text-white/60 text-[10px] md:text-sm mb-6 md:mb-8 font-bold tracking-widest uppercase">
                        <Link to="/" className="hover:text-white transition-colors">Home</Link>
                        <span>/</span>
                        <Link to="/activities" className="hover:text-white transition-colors">Activities</Link>
                        <span>/</span>
                        <span className="text-red-500">Saksham Naari Viksit Samaaj</span>
                    </nav>
                    <h1 className="text-3xl sm:text-5xl md:text-7xl font-black text-white tracking-tighter leading-tight animate-slide-up">
                        Saksham Naari <br />
                        <span className="text-red-600 italic font-serif">Viksit Samaaj</span>
                    </h1>
                </div>
            </div>

            {/* Intro Section */}
            <section className="py-10 md:py-16 max-w-[1600px] mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center">
                    <div className="space-y-6 md:space-y-8">
                        <div className="inline-flex items-center space-x-4 px-5 py-2.5 md:px-6 md:py-3 bg-red-600/10 rounded-2xl border border-red-600/20">
                            <span className="w-2 md:w-3 h-2 md:h-3 bg-red-600 rounded-full animate-pulse"></span>
                            <span className="text-red-600 font-bold uppercase tracking-widest text-[10px] md:text-xs">Empowerment Initiative</span>
                        </div>
                        <p className="text-xl md:text-3xl font-medium text-slate-800 leading-snug">
                            ABTMM firmly believes that the empowerment of women is the foundation of a developed and value-based society.
                        </p>
                        <p className="text-base md:text-lg text-slate-600 leading-relaxed font-normal">
                            Launched as an integrated initiative, "Saksham Naari Viksit Samaaj Yojana" is designed to enhance women’s socio-economic, cultural, and spiritual participation. It focuses on enabling every Terapanthi woman to explore her potential, gain economic independence, and take pride in her heritage.
                        </p>
                    </div>
                    <div className="relative">
                        <div className="absolute -inset-4 bg-red-100 rounded-[32px] md:rounded-[48px] blur-3xl -z-10 opacity-60"></div>
                        <div className="bg-white p-3 md:p-4 rounded-[32px] md:rounded-[48px] shadow-3xl border border-slate-100 overflow-hidden transform md:hover:scale-[1.02] transition-transform duration-500">
                            <div className="bg-red-50 p-6 rounded-[24px] md:rounded-[40px] flex items-center justify-center">
                                <img
                                    src="/activities/Saksham Nari Viksit Samaj Yojana.jpeg"
                                    alt="Saksham Naari Logo"
                                    className="w-full max-w-[200px] md:max-w-[280px] h-auto object-contain drop-shadow-xl transform md:hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Programs Grid */}
            <section className="py-10 md:py-16 max-w-[1600px] mx-auto px-6 md:px-12">
                <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tighter mb-12 md:mb-16">
                    Key <span className="text-red-600 italic font-serif">Components</span>
                </h2>

                <div className="space-y-20 md:space-y-32">
                    {programs.map((program, idx) => (
                        <div key={idx} id={program.title.toLowerCase().replace(/\s+/g, '-')} className={`flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-10 lg:gap-24 items-center`}>
                            {/* Program Image */}
                            <div className="w-full lg:w-1/2 group relative">
                                <div className={`absolute -inset-3 md:-inset-4 ${program.color}/10 rounded-[32px] md:rounded-[48px] blur-2xl group-hover:blur-3xl transition-all duration-500 opacity-60`}></div>
                                <div className="relative bg-white p-2 md:p-3 rounded-[32px] md:rounded-[40px] shadow-2xl border border-slate-100 overflow-hidden">
                                    <div className="aspect-[4/3] rounded-[24px] md:rounded-[32px] overflow-hidden">
                                        <img
                                            src={`/${program.image}`}
                                            alt={program.title}
                                            className="w-full h-full object-cover transform md:group-hover:scale-110 transition-transform duration-700"
                                            onError={(e) => {
                                                const target = e.target as HTMLImageElement;
                                                target.src = 'https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=800';
                                            }}
                                        />
                                    </div>
                                </div>
                                {/* Number Indicator */}
                                <div className={`absolute -top-4 md:-top-6 ${idx % 2 === 0 ? '-left-4' : '-right-4'} md:${idx % 2 === 0 ? '-left-6' : '-right-6'} w-12 md:w-16 h-12 md:h-16 ${program.color} text-white rounded-xl md:rounded-2xl shadow-xl flex items-center justify-center text-xl md:text-2xl font-black z-20`}>
                                    {idx + 1}
                                </div>
                            </div>

                            {/* Program Content */}
                            <div className="w-full lg:w-1/2 space-y-4 md:space-y-6">
                                <div className={`inline-block px-4 py-1.5 md:py-2 ${program.lightColor} ${program.color.replace('bg-', 'text-')} rounded-lg md:rounded-xl text-[10px] md:text-sm font-black uppercase tracking-widest`}>
                                    Program Overview
                                </div>
                                <h3 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight leading-[1.1]">
                                    {program.title} <br />
                                    <span className={`text-[11px] md:text-[13px] uppercase tracking-[0.3em] font-bold ${program.color.replace('bg-', 'text-')}`}>
                                        {program.subtitle}
                                    </span>
                                </h3>
                                <p className="text-base md:text-lg text-slate-500 font-medium leading-relaxed">
                                    {program.description}
                                </p>
                                <div className="pt-2 md:pt-4 flex flex-wrap items-center gap-4 md:gap-6">
                                    <Link
                                        to={program.path}
                                        className={`w-full sm:w-auto ${program.color} hover:brightness-110 text-white font-black px-8 py-4 rounded-xl md:rounded-2xl shadow-lg transition-all transform md:hover:-translate-y-1 active:scale-95 uppercase text-[11px] md:text-[12px] tracking-widest text-center`}
                                    >
                                        Explore Details
                                    </Link>
                                    <div className="flex items-center space-x-2 text-slate-400 group cursor-pointer hover:text-red-600 transition-colors">
                                        <span className="font-bold text-[10px] md:text-[12px] uppercase tracking-widest">Share Component</span>
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M15 8a3 3 0 10-2.977-2.63l-4.94 2.47a3 3 0 100 4.319l4.94 2.47a3 3 0 10.895-1.789l-4.94-2.47a3.027 3.027 0 000-.74l4.94-2.47C13.456 7.68 14.19 8 15 8z" /></svg>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-12 md:py-24 bg-white">
                <div className="max-w-[1600px] mx-auto px-6 md:px-12">
                    <div className="bg-slate-900 rounded-[32px] md:rounded-[48px] p-10 md:p-20 text-center relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/10 rounded-full blur-[100px] -mr-48 -mt-48"></div>
                        <h2 className="text-3xl md:text-6xl font-black text-white mb-6 md:mb-8 tracking-tighter leading-tight relative z-10">
                            Empower yourself with <br />
                            <span className="text-red-600 italic font-serif">Saksham Naari</span>
                        </h2>
                        <p className="text-slate-400 text-base md:text-xl font-medium max-w-2xl mx-auto mb-10 md:mb-12 relative z-10">
                            Join our initiatives to explore your potential and take pride in your heritage while embracing growth.
                        </p>
                        <div className="relative z-10">
                            <Link to="/contact" className="w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white font-black px-10 md:px-12 py-4 md:py-5 rounded-xl md:rounded-2xl shadow-2xl shadow-red-900/40 transform md:hover:-translate-y-1 transition-all inline-block uppercase text-[12px] md:text-sm tracking-widest">
                                Contact Us for Details
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default SakshamNaari;
