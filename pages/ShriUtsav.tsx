
import React from 'react';
import { Link } from 'react-router-dom';

const ShriUtsav: React.FC = () => {
    return (
        <div className="bg-white min-h-screen">
            {/* Vibrant Hero Section */}
            <div className="relative py-20 md:py-32 overflow-hidden bg-rose-50/30">
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center">
                        <div className="animate-fade-in-left">
                            <nav className="flex items-center space-x-2 text-slate-400 text-[10px] md:text-xs font-black tracking-widest uppercase mb-8">
                                <Link to="/" className="hover:text-rose-600 transition-colors">Home</Link>
                                <span>/</span>
                                <Link to="/activities/saksham-naari" className="hover:text-rose-600 transition-colors">Saksham Naari</Link>
                                <span>/</span>
                                <span className="text-rose-600">Shri Utsav</span>
                            </nav>
                            <span className="inline-block px-4 py-1.5 bg-rose-100 text-rose-600 rounded-full text-[10px] font-black uppercase tracking-widest mb-6">Entrepreneurship Empowerment</span>
                            <h1 className="text-5xl md:text-8xl font-black text-slate-900 tracking-tighter leading-none mb-8">
                                Shri <br />
                                <span className="text-rose-600 italic font-serif">Utsav</span>
                            </h1>
                            <p className="text-lg md:text-2xl text-slate-600 font-medium leading-relaxed mb-10 max-w-xl">
                                A premier platform for women-led home enterprises to showcase their creativity, skills, and products to a wider audience.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <button className="bg-rose-600 hover:bg-slate-900 text-white font-black px-12 py-5 rounded-2xl shadow-xl hover:shadow-rose-200 transition-all transform hover:-translate-y-1 uppercase text-xs tracking-widest">
                                    Register Exhibition
                                </button>
                                <button className="bg-white hover:bg-rose-50 text-slate-900 font-black px-12 py-5 rounded-2xl border-2 border-slate-100 transition-all uppercase text-xs tracking-widest">
                                    Event Calendar
                                </button>
                            </div>
                        </div>
                        <div className="relative animate-fade-in-right">
                            <div className="absolute -inset-10 bg-rose-200/40 rounded-full blur-3xl -z-10"></div>
                            <div className="bg-white p-4 rounded-[60px] shadow-3xl border border-rose-100/50">
                                <img
                                    src="/activities/shri_utsav.png"
                                    className="w-full h-auto rounded-[46px] object-cover aspect-[4/5]"
                                    alt="Shri Utsav Exhibition"
                                    onError={(e) => {
                                        const target = e.target as HTMLImageElement;
                                        target.src = 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800';
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Features & Benefits */}
            <section className="py-24 md:py-40">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-20 md:mb-32">
                        <h2 className="text-4xl md:text-7xl font-black text-slate-900 tracking-tighter mb-8">Empowering <span className="text-rose-600 italic font-serif">Creative Minds</span></h2>
                        <p className="text-slate-500 text-lg md:text-2xl font-medium max-w-3xl mx-auto leading-relaxed">
                            Shri Utsav isn't just an exhibition; it's a movement to bring home-based talents into the mainstream economy.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
                        {[
                            { title: "Market Access", desc: "Connect directly with thousands of potential customers within and outside the community." },
                            { title: "Brand Identity", desc: "Professional stall setups and marketing support to help you build your enterprise brand." },
                            { title: "Networking", desc: "Meet other women entrepreneurs, share experiences, and explore collaborative opportunities." }
                        ].map((item, i) => (
                            <div key={i} className="group p-12 bg-white rounded-[40px] border border-slate-100 hover:border-rose-200 hover:shadow-2xl transition-all duration-500">
                                <div className="w-16 h-16 bg-rose-50 rounded-2xl flex items-center justify-center text-rose-600 mb-8 group-hover:scale-110 transition-transform">
                                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
                                </div>
                                <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tight uppercase tracking-widest">{item.title}</h3>
                                <p className="text-slate-500 font-medium leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Impact Section */}
            <section className="py-20 md:py-32 bg-slate-900 overflow-hidden relative">
                <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="bg-white/5 backdrop-blur-xl rounded-[60px] border border-white/10 p-12 md:p-24 text-white">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                            <div>
                                <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter">Economic <br /><span className="text-rose-500 italic font-serif">Financial Independence</span></h2>
                                <p className="text-slate-400 text-lg md:text-xl font-medium mb-12 leading-relaxed">
                                    Over the years, Shri Utsav has helped hundreds of women transition from hobbyists to successful business owners. Our goal is to see every woman as a contributor to the national economy.
                                </p>
                                <div className="grid grid-cols-2 gap-8">
                                    <div>
                                        <p className="text-rose-500 text-4xl font-black mb-2">200+</p>
                                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">Exhibitions Held</p>
                                    </div>
                                    <div>
                                        <p className="text-rose-500 text-4xl font-black mb-2">5,000+</p>
                                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">Beneficiaries</p>
                                    </div>
                                </div>
                            </div>
                            <div className="relative">
                                <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800" className="rounded-[40px] shadow-2xl" alt="Empowerment" />
                                <div className="absolute -bottom-8 -right-8 bg-rose-600 p-10 rounded-3xl shadow-3xl">
                                    <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer CTA */}
            <section className="py-24 md:py-40 text-center">
                <div className="max-w-4xl mx-auto px-6">
                    <h2 className="text-4xl md:text-8xl font-black text-slate-900 tracking-tighter mb-10 leading-[0.9]">
                        Ready to showcase your <span className="text-rose-600 italic font-serif">Talent?</span>
                    </h2>
                    <Link to="/contact" className="bg-rose-600 hover:bg-slate-900 text-white font-black px-16 py-6 md:py-8 rounded-3xl transition-all transform hover:-translate-y-2 uppercase text-sm md:text-lg tracking-widest inline-block shadow-3xl shadow-rose-200">
                        Register for Next Event
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default ShriUtsav;
