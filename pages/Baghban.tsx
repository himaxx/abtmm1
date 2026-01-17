
import React from 'react';
import { Link } from 'react-router-dom';

const Baghban: React.FC = () => {
    return (
        <div className="bg-white min-h-screen">
            {/* Elegant Background Hero */}
            <div className="relative h-[70vh] md:h-[90vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="/baghban_program.png"
                        alt="Baghban Hero"
                        className="w-full h-full object-cover animate-fade-in"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
                </div>

                <div className="relative z-10 text-center text-white px-6 max-w-5xl">
                    <nav className="flex items-center justify-center space-x-2 text-white/60 text-[10px] md:text-xs font-black tracking-[0.3em] uppercase mb-12">
                        <Link to="/" className="hover:text-amber-400 transition-colors">Home</Link>
                        <span>/</span>
                        <Link to="/activities/adarsh-parivar" className="hover:text-amber-400 transition-colors">Adarsh Parivar</Link>
                        <span>/</span>
                        <span className="text-white">Baghban</span>
                    </nav>
                    <h1 className="text-5xl md:text-9xl font-black tracking-tighter leading-none mb-8">
                        Baghban
                    </h1>
                    <p className="text-amber-400 font-black text-sm md:text-2xl uppercase tracking-[0.5em] mb-12">
                        Honoring the Pillars of Family
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6 animate-slide-up">
                        <Link to="/contact" className="bg-amber-600 hover:bg-white hover:text-amber-600 text-white font-black px-12 py-5 rounded-2xl shadow-2xl transition-all transform hover:-translate-y-1 active:scale-95 uppercase text-xs tracking-widest">
                            Join Initiative
                        </Link>
                        <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 font-black px-12 py-5 rounded-2xl transition-all uppercase text-xs tracking-widest">
                            Our Initiatives
                        </button>
                    </div>
                </div>
            </div>

            {/* Content Section */}
            <section className="py-24 md:py-40">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <div className="order-2 lg:order-1">
                        <img
                            src="/Carousel/8.jpg"
                            alt="Elders Care"
                            className="w-full rounded-[60px] shadow-3xl transform rotate-3 hover:rotate-0 transition-transform duration-700"
                        />
                    </div>
                    <div className="order-1 lg:order-2 space-y-10">
                        <div className="inline-block px-4 py-1.5 bg-amber-50 text-amber-600 rounded-lg text-xs font-black uppercase tracking-widest">Bridging Generations</div>
                        <h2 className="text-4xl md:text-7xl font-black text-slate-900 tracking-tighter leading-tight">
                            Respect, Love & <br /> <span className="text-amber-600 italic font-serif">Gratitude</span>
                        </h2>
                        <div className="space-y-6 text-slate-500 text-lg md:text-xl font-medium leading-relaxed">
                            <p>
                                Baghban is dedicated to revitalizing the spirit of family care and respect for elders through modern and meaningful initiatives.
                            </p>
                            <p>
                                We aim to strengthen intergenerational bonds, promote gratitude, and foster a culture of love and service within families, ensuring our elders live with the dignity they deserve.
                            </p>
                        </div>
                        <div className="grid grid-cols-2 gap-8 pt-6">
                            <div className="p-6 bg-slate-50 rounded-3xl">
                                <p className="text-amber-600 font-black text-3xl mb-1">500+</p>
                                <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Families Linked</p>
                            </div>
                            <div className="p-6 bg-slate-50 rounded-3xl">
                                <p className="text-amber-600 font-black text-3xl mb-1">5,000+</p>
                                <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Elders Enrolled</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Initiatives Grid */}
            <section className="py-20 bg-slate-900">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        {[
                            { title: "Seva Workshops", desc: "Training for the youth on how to care for the elderly with empathy." },
                            { title: "Digital Connect", desc: "Helping elders stay connected with technology and global family members." },
                            { title: "Health & Yoga", desc: "Specialized wellness sessions designed specifically for our seniors." }
                        ].map((item, idx) => (
                            <div key={idx} className="p-10 bg-white/5 rounded-[40px] border border-white/10 hover:bg-white/10 transition-all group">
                                <h3 className="text-white text-2xl font-black mb-4 tracking-tight group-hover:text-amber-500 transition-colors uppercase tracking-tight">{item.title}</h3>
                                <p className="text-slate-400 font-medium leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Large Quote CTA */}
            <section className="py-32 md:py-48 text-center bg-white">
                <div className="max-w-4xl mx-auto px-6">
                    <h2 className="text-3xl md:text-6xl font-black text-slate-900 tracking-tighter mb-16 leading-tight">
                        "Elders are the <span className="text-amber-600 italic font-serif">roots</span> that hold the family tree together."
                    </h2>
                    <Link to="/contact" className="bg-amber-600 hover:bg-slate-900 text-white font-black px-16 py-6 rounded-3xl transition-all transform hover:-translate-y-2 uppercase text-sm tracking-widest shadow-3xl">
                        Support Our Elders
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Baghban;
