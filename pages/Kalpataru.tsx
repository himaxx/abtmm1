
import React from 'react';
import { Link } from 'react-router-dom';

const Kalpataru: React.FC = () => {
    return (
        <div className="bg-white min-h-screen">
            {/* Tech-Focused Hero */}
            <div className="relative pt-24 pb-20 md:pt-40 md:pb-32 bg-slate-950 overflow-hidden">
                <div className="absolute top-0 right-0 w-[1000px] h-[1000px] bg-pink-600/10 rounded-full blur-[150px] -mr-96 -mt-96"></div>
                <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
                    <nav className="flex items-center justify-center space-x-2 text-white/40 text-[10px] md:text-xs font-black tracking-widest uppercase mb-12 animate-fade-in">
                        <Link to="/" className="hover:text-pink-500 transition-colors">Home</Link>
                        <span>/</span>
                        <Link to="/activities/saksham-naari" className="hover:text-pink-500 transition-colors">Saksham Naari</Link>
                        <span>/</span>
                        <span className="text-pink-500">Kalpataru</span>
                    </nav>
                    <h1 className="text-6xl md:text-[12rem] font-black text-white tracking-tighter leading-none mb-10 animate-slide-up">
                        Kalpataru
                    </h1>
                    <p className="text-pink-500 font-black text-sm md:text-2xl uppercase tracking-[0.5em] mb-12 animate-slide-up [animation-delay:200ms]">
                        The Digital Marketplace
                    </p>
                    <div className="max-w-3xl mx-auto mb-20">
                        <p className="text-xl md:text-3xl text-slate-400 font-medium leading-relaxed italic animate-slide-up [animation-delay:400ms]">
                            "Connecting buyers and sellers within the community—promoting women's economic growth through an exclusive online platform."
                        </p>
                    </div>
                    <div className="animate-slide-up [animation-delay:600ms]">
                        <div className="relative max-w-5xl mx-auto">
                            <div className="absolute -inset-4 bg-pink-600/20 rounded-[40px] blur-3xl opacity-50"></div>
                            <img
                                src="/activities/kalpataru_marketplace.png"
                                className="relative rounded-[40px] shadow-3xl border border-white/10 w-full h-auto"
                                alt="Digital Marketplace"
                                onError={(e) => {
                                    const target = e.target as HTMLImageElement;
                                    target.src = 'https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=1200';
                                }}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Marketplace Benefits */}
            <section className="py-24 md:py-40 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <div className="space-y-12">
                            <h2 className="text-4xl md:text-7xl font-black text-slate-900 tracking-tighter leading-tight">
                                Empowering <br /> <span className="text-pink-600 italic font-serif">Digital Commerce</span>
                            </h2>
                            <div className="space-y-8">
                                {[
                                    { title: "Exclusive Community", desc: "A trusted environment specifically for Terapanthi women entrepreneurs and buyers." },
                                    { title: "Zero Commission", desc: "Keep 100% of your earnings to fuel your business growth and independence." },
                                    { title: "Marketing Reach", desc: "Get featured across ABTMM's global network of 75,000+ members." }
                                ].map((item, i) => (
                                    <div key={i} className="flex gap-8 group">
                                        <div className="flex-shrink-0 w-16 h-16 rounded-3xl bg-pink-50 flex items-center justify-center text-pink-600 text-2xl group-hover:bg-pink-600 group-hover:text-white transition-all duration-500">
                                            {i + 1}
                                        </div>
                                        <div>
                                            <h3 className="text-2xl font-black mb-2 uppercase tracking-tight text-slate-900">{item.title}</h3>
                                            <p className="text-slate-500 font-medium leading-relaxed">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="relative">
                            <div className="bg-slate-50 p-6 md:p-12 rounded-[80px] shadow-2xl relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-pink-200 rounded-full blur-[80px] -mr-32 -mt-32 opacity-30 group-hover:opacity-70 transition-opacity"></div>
                                <div className="space-y-6 relative z-10">
                                    <div className="bg-white p-6 rounded-3xl shadow-lg border border-pink-100 flex items-center gap-6 transform transition-transform hover:-translate-x-4">
                                        <div className="w-12 h-12 rounded-2xl bg-pink-500 text-white flex items-center justify-center">🛍️</div>
                                        <div>
                                            <p className="font-black text-slate-900">New Sale</p>
                                            <p className="text-slate-400 text-sm font-bold">Handmade Saree</p>
                                        </div>
                                    </div>
                                    <div className="bg-white p-6 rounded-3xl shadow-lg border border-pink-100 flex items-center gap-6 transform transition-transform hover:translate-x-4">
                                        <div className="w-12 h-12 rounded-2xl bg-indigo-500 text-white flex items-center justify-center">📈</div>
                                        <div>
                                            <p className="font-black text-slate-900">Traffic Up</p>
                                            <p className="text-slate-400 text-sm font-bold">2.4k Visited Today</p>
                                        </div>
                                    </div>
                                    <div className="bg-white p-6 rounded-3xl shadow-lg border border-pink-100 flex items-center gap-6 transform transition-transform hover:-translate-x-4">
                                        <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-white flex items-center justify-center">💳</div>
                                        <div>
                                            <p className="font-black text-slate-900">Payout Sent</p>
                                            <p className="text-slate-400 text-sm font-bold">Successfully credited</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Launch Banner */}
            <section className="py-24 md:py-40 bg-pink-600 text-white text-center">
                <div className="max-w-4xl mx-auto px-6">
                    <h2 className="text-4xl md:text-8xl font-black mb-10 tracking-tighter leading-none">Ready to go <br /><span className="italic font-serif">Global?</span></h2>
                    <p className="text-pink-100 text-xl md:text-3xl font-medium mb-16 max-w-3xl mx-auto leading-relaxed">
                        Setting up your shop on Kalpataru is fast, free, and puts your products in front of the right audience immediately.
                    </p>
                    <Link to="/contact" className="bg-slate-900 text-white font-black px-16 py-6 md:py-8 rounded-full hover:bg-white hover:text-pink-600 transition-all transform hover:-translate-y-2 uppercase text-sm md:text-lg tracking-[0.3em] inline-block shadow-2xl">
                        Become a Seller
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Kalpataru;
