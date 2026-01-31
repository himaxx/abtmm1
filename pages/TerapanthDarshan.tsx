
import React from 'react';
import { Link } from 'react-router-dom';

const TerapanthDarshan: React.FC = () => {
    return (
        <div className="bg-white min-h-screen">
            {/* Visual Heritage Hero */}
            <div className="relative pt-24 md:pt-40 lg:pt-56 pb-20 md:pb-32 bg-orange-50 overflow-hidden">
                <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <div className="animate-fade-in-left">
                        <nav className="flex items-center space-x-2 text-slate-400 text-[10px] md:text-xs font-black tracking-widest uppercase mb-12">
                            <Link to="/" className="hover:text-orange-600 transition-colors">Home</Link>
                            <span>/</span>
                            <Link to="/activities/shiksha" className="hover:text-orange-600 transition-colors">Shiksha Pariyojana</Link>
                            <span>/</span>
                            <span className="text-orange-600">Terapanth Darshan</span>
                        </nav>
                        <h1 className="text-6xl md:text-[9rem] font-black text-slate-900 tracking-tighter leading-[0.85] mb-12">
                            Terapanth <br />
                            <span className="text-orange-600 italic font-serif">Darshan</span>
                        </h1>
                        <p className="text-orange-600 font-black text-sm md:text-2xl uppercase tracking-[0.4em] mb-12 italic font-serif opacity-80">
                            The Path of spirituality
                        </p>
                        <p className="text-lg md:text-2xl text-slate-600 font-medium leading-relaxed mb-16 max-w-xl">
                            A 5-year specialty course to impart detailed knowledge of Terapanth, its spiritual assets, literature, and the profound wisdom of Aagams.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <button className="bg-orange-600 hover:bg-slate-900 text-white font-black px-12 py-5 rounded-3xl shadow-xl transition-all transform hover:-translate-y-1 uppercase text-xs tracking-widest">
                                Enrol Now
                            </button>
                            <div className="flex items-center gap-4 text-orange-600 font-black text-xs uppercase tracking-widest">
                                <span className="w-10 h-1 bg-orange-600 rounded-full"></span>
                                5 Year Curriculum
                            </div>
                        </div>
                    </div>
                    <div className="relative animate-fade-in-right group">
                        <div className="absolute -inset-10 bg-orange-400/20 rounded-full blur-[100px] opacity-30"></div>
                        <img
                            src="/activities/terapanth_darshan.png"
                            className="relative rounded-[60px] shadow-3xl border-8 border-white w-full h-auto transform transition-transform group-hover:scale-[1.02] duration-[2000ms]"
                            alt="Terapanth Darshan"
                            onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                target.src = 'https://images.unsplash.com/photo-1542382257-80dee8937bc9?auto=format&fit=crop&q=80&w=800';
                            }}
                        />
                    </div>
                </div>
            </div>

            {/* Program Highlights */}
            <section className="py-24 md:py-40 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-24">
                        <h2 className="text-4xl md:text-7xl font-black text-slate-900 tracking-tighter mb-8 leading-none">Profound <span className="text-orange-600 italic font-serif">Wisdom</span></h2>
                        <div className="h-1.5 w-40 bg-orange-600 mx-auto rounded-full"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {[
                            { title: "Aagam Literature", desc: "Detailed study of ancient Jain Aagams and their interpretations in Terapanth." },
                            { title: "Spiritual Assets", desc: "Exploring the history and divine teachings of various Acharyas." },
                            { title: "Cultural Immersion", desc: "Learning how to apply Terapanth values in modern day-to-day living." }
                        ].map((item, i) => (
                            <div key={i} className="bg-slate-50 p-12 rounded-[60px] border border-orange-100/50 hover:bg-white hover:shadow-2xl transition-all group">
                                <h3 className="text-2xl font-black text-slate-900 mb-6 uppercase tracking-widest leading-none group-hover:text-orange-600 transition-colors">{item.title}</h3>
                                <p className="text-slate-500 font-medium leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Impact Scale Section */}
            <section className="py-24 md:py-40 bg-slate-950 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-orange-600/10 rounded-full blur-[100px] -mr-48 -mt-48"></div>
                <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
                    <h2 className="text-4xl md:text-[8rem] font-black mb-20 tracking-tighter leading-none group cursor-default">
                        Master the <br /><span className="text-orange-500 italic font-serif">Aagams</span>
                    </h2>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
                        {[
                            { label: "Graduated Degree", value: "Terapanth Pracheta" },
                            { label: "Course Length", value: "5 Years" },
                            { label: "Total Modules", value: "05" },
                            { label: "Study Access", value: "Global" }
                        ].map((stat, i) => (
                            <div key={i} className="p-10 border border-white/5 bg-white/5 rounded-3xl hover:bg-white/10 transition-all">
                                <p className="text-3xl font-black text-orange-400 mb-2">{stat.value}</p>
                                <p className="font-bold uppercase tracking-widest text-slate-500 text-[10px]">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                    <Link to="/contact" className="bg-orange-600 hover:bg-white hover:text-orange-600 text-white font-black px-16 py-7 md:py-10 rounded-full transition-all transform hover:-translate-y-3 uppercase text-sm md:text-xl tracking-[0.4em] inline-block shadow-2xl">
                        Registration Details
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default TerapanthDarshan;
