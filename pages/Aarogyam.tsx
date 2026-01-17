
import React from 'react';
import { Link } from 'react-router-dom';

const Aarogyam: React.FC = () => {
    const galleryItems = [
        "activities/AAROGYAM/WhatsApp Image 2026-01-08 at 6.26.23 PM (1).jpeg",
        "activities/AAROGYAM/WhatsApp Image 2026-01-08 at 6.26.23 PM.jpeg",
        "activities/AAROGYAM/WhatsApp Image 2026-01-08 at 6.26.24 PM (1).jpeg",
        "activities/AAROGYAM/WhatsApp Image 2026-01-08 at 6.26.24 PM.jpeg"
    ];

    return (
        <div className="bg-white min-h-screen">
            {/* Health-Focused Hero */}
            <div className="relative pt-24 md:pt-40 lg:pt-56 pb-20 md:pb-32 bg-teal-50 overflow-hidden">
                <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-teal-200/30 rounded-full blur-[120px] -mr-[25vw] -mt-[25vw]"></div>
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="max-w-4xl">
                        <nav className="flex items-center space-x-2 text-slate-400 text-[10px] md:text-xs font-black tracking-widest uppercase mb-12">
                            <Link to="/" className="hover:text-teal-600 transition-colors">Home</Link>
                            <span>/</span>
                            <Link to="/activities/samriddh-rastra" className="hover:text-teal-600 transition-colors">Samriddh Rastra</Link>
                            <span>/</span>
                            <span className="text-teal-600">Aarogyam</span>
                        </nav>
                        <h1 className="text-6xl md:text-[11rem] font-black text-slate-900 tracking-tighter leading-[0.85] mb-12">
                            Aarogyam
                        </h1>
                        <p className="text-teal-600 font-black text-sm md:text-2xl uppercase tracking-[0.4em] mb-12 italic font-serif">
                            Fighting Cervical Cancer Together
                        </p>
                        <p className="text-xl md:text-3xl text-slate-600 font-medium leading-relaxed mb-16 max-w-2xl border-l-8 border-teal-500 pl-10">
                            A flagship national initiative focused on Cervical Cancer awareness and early detection through free Pap smear tests.
                        </p>
                        <div className="flex flex-wrap gap-6">
                            <button className="bg-teal-600 hover:bg-slate-900 text-white font-black px-12 py-6 rounded-3xl shadow-2xl transition-all transform hover:-translate-y-1 uppercase text-xs tracking-widest">
                                Book Free Test
                            </button>
                            <button className="bg-white hover:bg-teal-50 text-slate-900 font-black px-12 py-6 rounded-3xl border-2 border-teal-100 transition-all uppercase text-xs tracking-widest">
                                Awareness Guide
                            </button>
                        </div>
                    </div>
                </div>
                {/* Floating Image */}
                <div className="hidden lg:block absolute bottom-0 right-0 w-1/3 h-full overflow-hidden">
                    <img
                        src="/activities/AAROGYAM/WhatsApp Image 2026-01-08 at 6.26.24 PM.jpeg"
                        className="w-full h-full object-cover object-left opacity-80"
                        alt="Aarogyam Hero"
                    />
                </div>
            </div>

            {/* Campaign Details */}
            <section className="py-24 md:py-40">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                        <div className="order-2 lg:order-1 grid grid-cols-2 gap-6">
                            {galleryItems.slice(0, 4).map((img, i) => (
                                <div key={i} className={`rounded-[40px] overflow-hidden shadow-2xl ${i % 2 !== 0 ? 'mt-12' : 'mb-12'}`}>
                                    <img src={`/${img}`} className="w-full h-full object-cover aspect-square hover:scale-110 transition-transform duration-700" alt="Gallery" />
                                </div>
                            ))}
                        </div>
                        <div className="order-1 lg:order-2 space-y-12">
                            <h2 className="text-4xl md:text-7xl font-black text-slate-900 tracking-tighter leading-tight">
                                Early Detection <br /> <span className="text-teal-600 italic font-serif">Saves Lives</span>
                            </h2>
                            <div className="space-y-10">
                                <p className="text-slate-500 text-lg md:text-xl font-medium leading-relaxed">
                                    Cervical cancer is one of the leading causes of death among women in India, yet it is almost entirely preventable with early screening. Aarogyam brings life-saving tests to the doorsteps of those who need it most.
                                </p>
                                <div className="space-y-6">
                                    {[
                                        { title: "Free Pap Smear Camps", desc: "Regular camps held across 500+ branches with professional medical staff." },
                                        { title: "Expert Consultations", desc: "Access to leading oncologists and gynecologists for follow-up care." },
                                        { title: "National Awareness", desc: "Educational workshops to break social stigmas around screening." }
                                    ].map((item, i) => (
                                        <div key={i} className="flex gap-8 group bg-teal-50/50 p-8 rounded-3xl border border-teal-100/50 hover:bg-teal-50 transition-colors">
                                            <div className="w-12 h-12 rounded-2xl bg-teal-600 text-white flex items-center justify-center font-black text-lg group-hover:scale-110 transition-transform">
                                                ★
                                            </div>
                                            <div>
                                                <h3 className="font-black text-slate-900 uppercase tracking-tight mb-2 text-xl">{item.title}</h3>
                                                <p className="text-slate-500 font-medium leading-relaxed">{item.desc}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Scale Section */}
            <section className="bg-slate-900 py-24 md:py-40 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-teal-500/10 rounded-full blur-[150px] -mr-96 -mt-96"></div>
                <div className="max-w-7xl mx-auto px-6 relative z-10 text-center text-white">
                    <h2 className="text-4xl md:text-[7rem] font-black mb-20 tracking-tighter leading-none">Making an <br /><span className="text-teal-500 italic font-serif">Impact</span></h2>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
                        {[
                            { label: "Camps Held", value: "2,500+" },
                            { label: "Tests Conducted", value: "1,25,000+" },
                            { label: "Lives Guided", value: "5,00,000+" },
                            { label: "Partner Labs", value: "85+" }
                        ].map((stat, i) => (
                            <div key={i} className="p-10 bg-white/5 border border-white/10 rounded-[40px] hover:bg-white/10 transition-all">
                                <p className="text-5xl font-black text-teal-400 mb-4 tracking-tighter">{stat.value}</p>
                                <p className="font-bold uppercase tracking-[0.2em] text-slate-400 text-xs">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                    <Link to="/contact" className="bg-teal-600 hover:bg-slate-950 text-white font-black px-16 py-7 md:py-9 rounded-full transition-all transform hover:-translate-y-3 uppercase text-sm md:text-xl tracking-[0.3em] inline-block shadow-3xl shadow-teal-900/40 border border-teal-500/30">
                        Join the Movement
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Aarogyam;
