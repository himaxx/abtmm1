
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
                        <p className="text-base md:text-xl text-slate-600 font-medium leading-relaxed mb-6 max-w-xl">
                            Nurturing Conscious Motherhood – An online programme guiding 1,500+ expecting mothers through pregnancy with peace, awareness, and positivity.
                        </p>
                        <p className="text-sm md:text-base text-slate-500 font-medium leading-relaxed mb-10 max-w-xl">
                            Launched on <span className="text-red-600 font-bold">28th September 2025</span> with the divine blessings of Gurudev Acharya Shri Mahashraman and Sadhvi Pramukha Shri Vishrutvibhaji, under the leadership of Suman Ji Nahata.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <a
                                href="https://chat.whatsapp.com/LQiEeemGIf43wYEfzRKabq?mode=wwt"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-red-600 hover:bg-slate-900 text-white font-black px-10 py-5 rounded-2xl transition-all transform hover:-translate-y-1 uppercase text-xs tracking-widest inline-flex items-center gap-3"
                            >
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                                </svg>
                                Join WhatsApp Group
                            </a>
                            <button className="bg-slate-50 hover:bg-white text-slate-900 font-black px-10 py-5 rounded-2xl border-2 border-slate-100 transition-all uppercase text-xs tracking-widest">
                                Download Guide
                            </button>
                        </div>
                    </div>
                    <div className="relative animate-fade-in-right">
                        <div className="absolute -inset-10 bg-red-100/50 rounded-full blur-3xl -z-10 animate-pulse"></div>
                        <div className="relative bg-white p-3 rounded-[40px] md:rounded-[60px] shadow-3xl border border-slate-100 overflow-hidden group">
                            <img
                                src="/ankuram.jpeg"
                                alt="Ankuram Program"
                                className="w-full h-auto rounded-[32px] md:rounded-[50px] transition-transform duration-1000 group-hover:scale-105"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Expert Speakers Section */}
            <section className="py-16 md:py-24 bg-white border-t border-slate-100">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-12 md:mb-16">
                        <span className="inline-block px-4 py-1 bg-red-50 text-red-600 text-[10px] md:text-xs font-black uppercase tracking-widest rounded-full mb-4">Expert Guidance</span>
                        <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tighter mb-4">Our Expert Speakers</h2>
                        <p className="text-slate-500 text-base md:text-lg font-medium max-w-2xl mx-auto">
                            Learn from experienced professionals dedicated to conscious motherhood
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-4xl mx-auto">
                        {/* Speaker 1 */}
                        <div className="bg-slate-50 p-8 rounded-[40px] shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 border border-slate-100">
                            <div className="aspect-square rounded-[32px] overflow-hidden mb-6 bg-white">
                                <img
                                    src="https://lh3.googleusercontent.com/d/1SgDMsLq7lzFFxW4Zw"
                                    alt="Dr. Deepika Jain"
                                    className="w-full h-full object-cover"
                                    onError={(e) => {
                                        e.currentTarget.src = '/activities/AdarshParivarYojna logo.png';
                                    }}
                                />
                            </div>
                            <h3 className="text-2xl font-black text-slate-900 mb-2 tracking-tight">Dr. Deepika Jain</h3>
                            <p className="text-red-600 font-bold text-sm uppercase tracking-wider mb-3">Expert Speaker</p>
                            <p className="text-slate-600 font-medium leading-relaxed">
                                Guiding expecting mothers with expertise in prenatal wellness and conscious parenting.
                            </p>
                        </div>

                        {/* Speaker 2 */}
                        <div className="bg-slate-50 p-8 rounded-[40px] shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 border border-slate-100">
                            <div className="aspect-square rounded-[32px] overflow-hidden mb-6 bg-white">
                                <img
                                    src="https://lh3.googleusercontent.com/d/19tjr5e2eoq2afwaz"
                                    alt="Dr. Sonal Jain Jayaswal"
                                    className="w-full h-full object-cover"
                                    onError={(e) => {
                                        e.currentTarget.src = '/activities/AdarshParivarYojna logo.png';
                                    }}
                                />
                            </div>
                            <h3 className="text-2xl font-black text-slate-900 mb-2 tracking-tight">Dr. Sonal Jain Jayaswal</h3>
                            <p className="text-red-600 font-bold text-sm uppercase tracking-wider mb-3">Expert Speaker</p>
                            <p className="text-slate-600 font-medium leading-relaxed">
                                Specializing in Garbh Sanskar and holistic approaches to maternal and child well-being.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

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
