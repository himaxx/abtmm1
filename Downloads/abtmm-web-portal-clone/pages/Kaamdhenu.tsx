
import React from 'react';
import { Link } from 'react-router-dom';

const Kaamdhenu: React.FC = () => {
    return (
        <div className="bg-white min-h-screen">
            {/* Heritage Hero Section */}
            <div className="relative py-20 md:py-32 overflow-hidden bg-red-50/50">
                <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
                    <nav className="flex items-center justify-center space-x-2 text-slate-400 text-[10px] md:text-xs font-black tracking-widest uppercase mb-12 animate-fade-in">
                        <Link to="/" className="hover:text-red-600 transition-colors">Home</Link>
                        <span>/</span>
                        <Link to="/activities/saksham-naari" className="hover:text-red-600 transition-colors">Saksham Naari</Link>
                        <span>/</span>
                        <span className="text-red-600">Kaamdhenu</span>
                    </nav>
                    <div className="inline-block p-4 bg-white rounded-full shadow-xl mb-10 transform -rotate-3 border-2 border-red-100">
                        <img src="/abtmm logo.png" className="w-12 h-12" alt="Logo" />
                    </div>
                    <h1 className="text-6xl md:text-[10rem] font-black text-slate-900 tracking-tighter leading-none mb-10">
                        Kaamdhenu
                    </h1>
                    <p className="text-red-600 font-black text-sm md:text-2xl uppercase tracking-[0.4em] mb-12 italic font-serif">
                        Celebrating Jain Cuisine
                    </p>
                    <p className="text-lg md:text-2xl text-slate-600 font-medium leading-relaxed max-w-3xl mx-auto mb-16 italic border-y-2 border-red-100 py-10">
                        "Highlighting the principles of health, non-violence, and tradition embedded in the richness and purity of Jain food culture."
                    </p>
                    <div className="animate-slide-up">
                        <div className="relative aspect-video max-w-5xl mx-auto rounded-[60px] overflow-hidden shadow-3xl border-8 border-white group">
                            <img
                                src="/activities/kaamdhenu_cuisine.png"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2000ms]"
                                alt="Jain Cuisine"
                                onError={(e) => {
                                    const target = e.target as HTMLImageElement;
                                    target.src = 'https://images.unsplash.com/photo-1546539782-6fc53145308f?auto=format&fit=crop&q=80&w=1200';
                                }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-red-600/40 to-transparent"></div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content & Workshops */}
            <section className="py-24 md:py-40">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <div className="space-y-10">
                            <span className="text-red-600 font-black tracking-widest text-xs uppercase block mb-4">Values & Tradition</span>
                            <h2 className="text-4xl md:text-7xl font-black text-slate-900 tracking-tighter leading-tight">
                                Pure Soul, <br /> <span className="text-red-600 italic font-serif">Pure Food</span>
                            </h2>
                            <p className="text-slate-500 text-lg md:text-xl font-medium leading-relaxed">
                                Kaamdhenu promotes the ancient wisdom of Jain culinary arts, focusing on AHIMSA (non-violence) and SATVIK (purity) living. We bring these values to the modern kitchen through education and events.
                            </p>
                            <div className="space-y-6">
                                {[
                                    { title: "Ahimsak Cooking Workshops", desc: "Teaching techniques to prepare delicious meals without harming life." },
                                    { title: "Sattvik Nutrition", desc: "Understanding the health benefits of a balanced Jain diet." },
                                    { title: "Heritage Recipes", desc: "Preserving and documenting traditional recipes for future generations." }
                                ].map((item, i) => (
                                    <div key={i} className="flex gap-6 items-start">
                                        <div className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center text-white font-black text-sm flex-shrink-0">
                                            ✓
                                        </div>
                                        <div>
                                            <h3 className="font-black text-slate-900 uppercase tracking-tight">{item.title}</h3>
                                            <p className="text-slate-500 text-sm font-medium">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-6">
                            <img src="https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=600" className="rounded-[40px] aspect-square object-cover" alt="Food 1" />
                            <img src="https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?auto=format&fit=crop&q=80&w=600" className="rounded-[40px] mt-12 aspect-square object-cover" alt="Food 2" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Newsletter CTA */}
            <section className="py-24 md:py-40 bg-slate-950 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/10 rounded-full blur-[100px] -mr-48 -mt-48"></div>
                <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
                    <h2 className="text-4xl md:text-8xl font-black mb-10 tracking-tighter leading-none">Bring purity to <br /><span className="text-red-600 italic font-serif">Your Kitchen</span></h2>
                    <p className="text-slate-400 text-xl md:text-2xl font-medium mb-16 max-w-2xl mx-auto leading-relaxed">
                        Join our culinary circle to receive Satvik recipes, workshop dates, and nutrition tips.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <Link to="/contact" className="bg-red-600 hover:bg-white hover:text-red-600 text-white font-black px-12 py-6 rounded-3xl transition-all transform hover:-translate-y-2 uppercase text-xs tracking-widest inline-block shadow-2xl">
                            Register for Workshop
                        </Link>
                        <button className="bg-white/5 hover:bg-white/10 text-white font-black px-12 py-6 rounded-3xl border border-white/10 transition-all uppercase text-xs tracking-widest">
                            Browse Satvik Recipes
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Kaamdhenu;
