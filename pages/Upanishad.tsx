
import React from 'react';
import { Link } from 'react-router-dom';

const Upanishad: React.FC = () => {
    return (
        <div className="bg-white min-h-screen">
            {/* Heritage Hero */}
            <div className="relative pt-24 md:pt-44 pb-20 md:pb-32 bg-rose-50/50 overflow-hidden">
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-white to-transparent"></div>
                <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
                    <nav className="flex items-center justify-center space-x-2 text-slate-400 text-[10px] md:text-xs font-black tracking-widest uppercase mb-12">
                        <Link to="/" className="hover:text-rose-600 transition-colors">Home</Link>
                        <span>/</span>
                        <Link to="/activities" className="hover:text-rose-600 transition-colors">Activities</Link>
                        <span>/</span>
                        <span className="text-rose-600">Upanishad</span>
                    </nav>
                    <h1 className="text-6xl md:text-[11rem] font-black text-slate-900 tracking-tighter leading-none mb-12">
                        Upanishad
                    </h1>
                    <p className="text-rose-600 font-black text-sm md:text-2xl uppercase tracking-[0.4em] mb-12 italic font-serif">
                        Kanya Mandal Initiative
                    </p>
                    <p className="text-xl md:text-3xl text-slate-600 font-medium leading-relaxed mb-16 max-w-2xl mx-auto">
                        Intergenerational bonding initiative where girls visit elders to learn empathy, values, and the wisdom of our heritage.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
                        <div className="p-10 bg-white rounded-3xl shadow-xl border border-rose-100 transform -rotate-2 hover:rotate-0 transition-all">
                            <p className="text-4xl mb-4 text-center">🍵</p>
                            <h3 className="font-black text-slate-900 uppercase tracking-tight mb-2">Tea & Talk</h3>
                            <p className="text-slate-500 text-sm font-medium">Stories and wisdom shared over tea with community elders.</p>
                        </div>
                        <div className="p-10 bg-white rounded-3xl shadow-xl border border-rose-100 transform rotate-1 hover:rotate-0 transition-all">
                            <p className="text-4xl mb-4 text-center">📜</p>
                            <h3 className="font-black text-slate-900 uppercase tracking-tight mb-2">Living History</h3>
                            <p className="text-slate-500 text-sm font-medium">Preserving family and community traditions through interaction.</p>
                        </div>
                        <div className="p-10 bg-white rounded-3xl shadow-xl border border-rose-100 transform -rotate-1 hover:rotate-0 transition-all">
                            <p className="text-4xl mb-4 text-center">🤝</p>
                            <h3 className="font-black text-slate-900 uppercase tracking-tight mb-2">Mutual Respect</h3>
                            <p className="text-slate-500 text-sm font-medium">Building bridges of understanding between generations.</p>
                        </div>
                    </div>
                    <Link to="/contact" className="bg-rose-600 hover:bg-slate-900 text-white font-black px-16 py-6 md:py-8 rounded-full shadow-2xl transition-all transform hover:-translate-y-1 uppercase text-sm tracking-widest inline-block">
                        Join the Kanya Mandal
                    </Link>
                </div>
            </div>

            {/* Scale Section */}
            <section className="py-24 md:py-40 bg-slate-900 text-white text-center">
                <div className="max-w-4xl mx-auto px-6">
                    <h2 className="text-4xl md:text-7xl font-black mb-12 tracking-tighter leading-tight">Preserving <br /><span className="text-rose-500 italic font-serif">Our Legacy</span></h2>
                    <p className="text-slate-400 text-xl md:text-2xl font-medium mb-16 max-w-2xl mx-auto leading-relaxed">
                        Every visit is a lesson in compassion. Thousands of our Kanya Mandal members participate in Upanishad, ensuring our values live on.
                    </p>
                    <div className="grid grid-cols-2 gap-10">
                        <div>
                            <p className="text-5xl font-black text-rose-500">500+</p>
                            <p className="font-bold uppercase tracking-widest text-[10px] text-slate-500">Elder Visits Monthly</p>
                        </div>
                        <div>
                            <p className="text-5xl font-black text-rose-500">10k+</p>
                            <p className="font-bold uppercase tracking-widest text-[10px] text-slate-500">Active Participants</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Upanishad;
