
import React from 'react';
import { Link } from 'react-router-dom';

const Niramay: React.FC = () => {
    return (
        <div className="bg-white min-h-screen">
            {/* Elegant Wellness Hero */}
            <div className="relative pt-24 md:pt-44 pb-20 md:pb-32 bg-rose-50/40">
                <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <div className="animate-fade-in-left">
                        <nav className="flex items-center space-x-2 text-slate-400 text-[10px] md:text-xs font-black tracking-widest uppercase mb-12">
                            <Link to="/" className="hover:text-rose-600 transition-colors">Home</Link>
                            <span>/</span>
                            <Link to="/activities/samriddh-rastra" className="hover:text-rose-600 transition-colors">Samriddh Rastra</Link>
                            <span>/</span>
                            <span className="text-rose-600">Niramay</span>
                        </nav>
                        <h1 className="text-6xl md:text-[10rem] font-black text-slate-900 tracking-tighter leading-[0.85] mb-12">
                            Niramay
                        </h1>
                        <p className="text-rose-500 font-black text-sm md:text-2xl uppercase tracking-[0.4em] mb-12 italic font-serif opacity-90">
                            Women's Holistic Health
                        </p>
                        <p className="text-lg md:text-2xl text-slate-500 font-medium leading-relaxed mb-16 max-w-xl">
                            A dedicated effort to enhance awareness about women's health issues through education, preventive care, and open dialogue.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link to="/contact" className="bg-rose-600 hover:bg-slate-900 text-white font-black px-12 py-5 rounded-2xl shadow-xl transition-all transform hover:-translate-y-1 uppercase text-xs tracking-widest">
                                Book Health Check-up
                            </Link>
                            <button className="bg-white hover:bg-rose-50 text-slate-900 font-black px-12 py-5 rounded-2xl border-2 border-slate-100 transition-all uppercase text-xs tracking-widest">
                                Wellness Resources
                            </button>
                        </div>
                    </div>
                    <div className="relative animate-fade-in-right">
                        <div className="absolute -inset-10 bg-rose-200/50 rounded-full blur-[100px] opacity-30"></div>
                        <div className="bg-white p-4 rounded-[60px] shadow-3xl border border-rose-100">
                            <img
                                src="/activities/niramay.png"
                                className="w-full h-auto rounded-[46px] object-cover aspect-video lg:aspect-square"
                                alt="Wellness"
                                onError={(e) => {
                                    const target = e.target as HTMLImageElement;
                                    target.src = 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800';
                                }}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Program Foundations */}
            <section className="py-24 md:py-40">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-24 md:mb-32">
                        <h2 className="text-4xl md:text-7xl font-black text-slate-900 tracking-tighter mb-8 leading-none">Prioritizing <span className="text-rose-600 italic font-serif text-3xl md:text-6xl">Your Well-being</span></h2>
                        <p className="text-slate-500 text-lg md:text-2xl font-medium max-w-3xl mx-auto leading-relaxed">
                            Niramay focuses on the three pillars of health: Physical Vitality, Mental Clarity, and Spiritual Peace.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {[
                            { title: "Physical Health", icon: "💪", desc: "Routine screenings, nutrition workshops, and menstrual hygiene education." },
                            { title: "Mental Wellness", icon: "🧠", desc: "Stress management sessions, counseling, and mindful living practices." },
                            { title: "Anemia Awareness", icon: "🩸", desc: "Dedicated campaigns to fight nutritional deficiencies among women." }
                        ].map((item, i) => (
                            <div key={i} className="p-12 bg-white rounded-[60px] border border-slate-100 hover:shadow-2xl transition-all duration-500 text-center group">
                                <div className="text-6xl mb-8 group-hover:scale-125 transition-transform duration-500">{item.icon}</div>
                                <h3 className="text-2xl font-black text-slate-900 mb-6 uppercase tracking-widest">{item.title}</h3>
                                <p className="text-slate-500 font-medium leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Impact & Call to Action */}
            <section className="py-24 md:py-40 bg-slate-900 overflow-hidden relative">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-rose-600/10 rounded-full blur-[100px] -mr-64 -mt-64"></div>
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="bg-white/5 backdrop-blur-3xl p-12 md:p-24 rounded-[80px] border border-white/10 text-white text-center">
                        <h2 className="text-4xl md:text-7xl font-black mb-10 tracking-tighter leading-none">Healthy Women, <br /><span className="text-rose-500 italic font-serif">Healthy World</span></h2>
                        <p className="text-slate-400 text-lg md:text-2xl font-medium mb-16 max-w-2xl mx-auto leading-relaxed">
                            Join over 1 million women who have benefited from our national health check-up camps.
                        </p>
                        <Link to="/contact" className="bg-rose-600 hover:bg-white hover:text-rose-600 text-white font-black px-16 py-6 md:py-8 rounded-full transition-all transform hover:-translate-y-2 uppercase text-xs md:text-lg tracking-widest inline-block shadow-2xl">
                            Associate for Social Cause
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Niramay;
