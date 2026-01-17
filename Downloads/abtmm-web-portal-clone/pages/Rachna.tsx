
import React from 'react';
import { Link } from 'react-router-dom';

const Rachna: React.FC = () => {
    return (
        <div className="bg-white min-h-screen">
            {/* Artistic Hero Section */}
            <div className="relative py-20 md:py-32 overflow-hidden">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-sky-100 rounded-full blur-[120px] -mr-64 -mt-64 opacity-60"></div>
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-center">
                        <div className="order-2 lg:order-1 animate-fade-in-left">
                            <nav className="flex items-center space-x-2 text-slate-400 text-[10px] md:text-xs font-black tracking-widest uppercase mb-8">
                                <Link to="/" className="hover:text-sky-600 transition-colors">Home</Link>
                                <span>/</span>
                                <Link to="/activities/saksham-naari" className="hover:text-sky-600 transition-colors">Saksham Naari</Link>
                                <span>/</span>
                                <span className="text-sky-600">Rachna</span>
                            </nav>
                            <h1 className="text-6xl md:text-[9rem] font-black text-slate-900 tracking-tighter leading-[0.85] mb-8">
                                Rachna
                            </h1>
                            <p className="text-sky-600 font-black text-sm md:text-2xl uppercase tracking-[0.4em] mb-10 italic font-serif">A Dimension of Skill Development</p>
                            <p className="text-lg md:text-2xl text-slate-600 font-medium leading-relaxed mb-12 max-w-xl">
                                Dedicated to training and developing skills that align with changing times—enhancing abilities in arts, crafts, technology, and management.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <Link to="/contact" className="bg-sky-600 hover:bg-slate-900 text-white font-black px-12 py-5 rounded-full shadow-2xl transition-all transform hover:-translate-y-1 uppercase text-xs tracking-widest">
                                    Browse Courses
                                </Link>
                                <button className="bg-slate-50 hover:bg-white text-slate-900 font-black px-12 py-5 rounded-full border-2 border-slate-100 transition-all uppercase text-xs tracking-widest">
                                    Success Stories
                                </button>
                            </div>
                        </div>
                        <div className="order-1 lg:order-2 relative animate-fade-in-right">
                            <div className="relative aspect-square">
                                <div className="absolute inset-0 bg-sky-500 rounded-[80px] rotate-6 scale-95 opacity-20"></div>
                                <div className="absolute inset-0 bg-white rounded-[80px] shadow-3xl border border-sky-100 overflow-hidden transform transition-transform hover:scale-[1.02] duration-700">
                                    <img
                                        src="/activities/rachna_skill_dev.png"
                                        className="w-full h-full object-cover"
                                        alt="Skill Development"
                                        onError={(e) => {
                                            const target = e.target as HTMLImageElement;
                                            target.src = 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=800';
                                        }}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Practical Modules */}
            <section className="py-24 md:py-40 bg-slate-50">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex flex-col md:flex-row items-end justify-between gap-12 mb-20 md:mb-32">
                        <div className="max-w-2xl">
                            <span className="text-sky-600 font-black tracking-widest text-xs uppercase block mb-4">Training Spectrum</span>
                            <h2 className="text-4xl md:text-7xl font-black text-slate-900 tracking-tighter">Mastering <br /> <span className="text-sky-600 italic font-serif">Modern Skills</span></h2>
                        </div>
                        <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 max-w-sm">
                            <p className="text-slate-500 font-medium italic">"Empowering women to transform their inherent talents into sustainable opportunities."</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { title: "Traditional Arts", icon: "🎨", desc: "Painting, embroidery, and indigenous crafts." },
                            { title: "Digital Literacy", icon: "💻", desc: "Basic computing, social media marketing, and e-commerce." },
                            { title: "Management", icon: "📊", desc: "Financial planning, time management, and leadership." },
                            { title: "Fashion Design", icon: "✂️", desc: "Textile knowledge, stitching, and modern styling." }
                        ].map((item, i) => (
                            <div key={i} className="bg-white p-10 rounded-[50px] border border-slate-100 hover:shadow-2xl transition-all duration-500 group text-center">
                                <div className="text-5xl mb-8 group-hover:scale-125 transition-transform duration-500">{item.icon}</div>
                                <h3 className="text-xl font-black text-slate-900 mb-4 uppercase tracking-tighter">{item.title}</h3>
                                <p className="text-slate-400 font-medium text-sm leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Showcase Section */}
            <section className="py-24 md:py-40">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="bg-sky-600 rounded-[60px] md:rounded-[100px] p-12 md:p-24 text-white text-center relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-[100px] -mr-48 -mt-48"></div>
                        <div className="relative z-10">
                            <h2 className="text-4xl md:text-7xl font-black mb-8 tracking-tighter capitalize">Unlock your creative potential</h2>
                            <p className="text-sky-100 text-lg md:text-2xl font-medium max-w-3xl mx-auto mb-16 leading-relaxed">
                                Join the Rachna initiative today and start your journey towards excellence. Our expert-led workshops are designed for all age groups and skill levels.
                            </p>
                            <Link to="/contact" className="bg-white text-sky-600 font-black px-16 py-6 md:py-8 rounded-full hover:bg-slate-900 hover:text-white transition-all transform hover:-translate-y-2 uppercase text-sm md:text-lg tracking-widest inline-block shadow-2xl">
                                Apply for Workshop
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Rachna;
