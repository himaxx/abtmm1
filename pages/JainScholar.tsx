
import React from 'react';
import { Link } from 'react-router-dom';

const JainScholar: React.FC = () => {
    return (
        <div className="bg-white min-h-screen">
            {/* Academic Elegance Hero */}
            <div className="relative pt-24 md:pt-44 pb-20 md:pb-32 bg-rose-50/50 overflow-hidden lg:h-screen flex items-center">
                <div className="absolute inset-0 z-0">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100vw] h-[100vw] bg-rose-200/20 rounded-full blur-[150px]"></div>
                </div>
                <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <div className="animate-fade-in-left">
                            <nav className="flex items-center space-x-2 text-slate-400 text-[10px] md:text-xs font-black tracking-widest uppercase mb-12">
                                <Link to="/" className="hover:text-rose-600 transition-colors">Home</Link>
                                <span>/</span>
                                <Link to="/activities/shiksha" className="hover:text-rose-600 transition-colors">Shiksha Pariyojana</Link>
                                <span>/</span>
                                <span className="text-rose-600">Jain Scholar</span>
                            </nav>
                            <h1 className="text-6xl md:text-[11rem] font-black text-slate-900 tracking-tighter leading-[0.85] mb-12">
                                Jain <br />
                                <span className="text-rose-600 italic font-serif">Scholar</span>
                            </h1>
                            <p className="text-rose-600 font-black text-sm md:text-2xl uppercase tracking-[0.5em] mb-12 italic font-serif">
                                Advanced Academic Program
                            </p>
                            <p className="text-xl md:text-3xl text-slate-600 font-medium leading-relaxed mb-16 max-w-xl">
                                An intensive 5-year curriculum launched in 2021 to provide detailed knowledge of Terapanth spiritual assets, literature, and Aagams.
                            </p>
                            <div className="flex flex-wrap gap-6">
                                <button className="bg-rose-600 hover:bg-slate-900 text-white font-black px-12 py-6 rounded-2xl shadow-2xl transition-all transform hover:-translate-y-1 uppercase text-xs tracking-widest">
                                    Apply for Scholarship
                                </button>
                                <button className="bg-white hover:bg-rose-50 text-slate-900 font-black px-12 py-6 rounded-2xl border-2 border-rose-100 transition-all uppercase text-xs tracking-widest">
                                    Research Papers
                                </button>
                            </div>
                        </div>
                        <div className="relative animate-fade-in-right group order-1 lg:order-2">
                            <div className="relative aspect-[4/5] rounded-[80px] overflow-hidden shadow-3xl border-8 border-white">
                                <img
                                    src="/activities/jain_scholar.png"
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[3000ms]"
                                    alt="Jain Scholar"
                                    onError={(e) => {
                                        const target = e.target as HTMLImageElement;
                                        target.src = 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=800';
                                    }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-rose-900/60 via-transparent to-transparent"></div>
                                <div className="absolute bottom-16 left-12 right-12">
                                    <h3 className="text-white text-3xl font-black italic font-serif mb-4">"Seeking the ultimate truth through rigorous research."</h3>
                                    <div className="w-20 h-2 bg-rose-500 rounded-full"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Program Foundations */}
            <section className="py-24 md:py-40">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                        {[
                            { title: "Research Ethos", icon: "🔍", desc: "Scientific approach to decoding ancient spiritual texts." },
                            { title: "Critical Thought", icon: "🧠", desc: "Encouraging deep inquiry into Jain philosophy." },
                            { title: "Global Context", icon: "🌍", desc: "Placing Jain teachings in the modern academic landscape." },
                            { title: "Spiritual Growth", icon: "🧘", desc: "Integrating scholarly knowledge with personal practice." }
                        ].map((item, i) => (
                            <div key={i} className="text-center group">
                                <div className="text-6xl mb-8 group-hover:scale-125 transition-transform duration-500">{item.icon}</div>
                                <h4 className="text-xl font-black text-slate-900 mb-4 uppercase tracking-widest">{item.title}</h4>
                                <p className="text-slate-500 font-medium leading-relaxed text-sm">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Final Scholar CTA */}
            <section className="py-24 md:py-40 bg-slate-900 overflow-hidden relative">
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="bg-rose-600 rounded-[80px] p-12 md:p-24 text-white text-center relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white rounded-full blur-[150px] -mr-64 -mt-64 opacity-20 group-hover:opacity-40 transition-opacity"></div>
                        <h2 className="text-4xl md:text-8xl font-black mb-12 tracking-tighter leading-none">Become a <br /><span className="italic font-serif">Voice of Wisdom</span></h2>
                        <p className="text-rose-100 text-xl md:text-3xl font-medium mb-16 max-w-3xl mx-auto leading-relaxed">
                            Join the elite circle of Jain Scholars and contribute to the global propagation of our heritage.
                        </p>
                        <Link to="/contact" className="bg-white text-rose-600 font-black px-16 py-7 md:py-9 rounded-full hover:bg-slate-900 hover:text-white transition-all transform hover:-translate-y-3 uppercase text-sm md:text-xl tracking-[0.4em] inline-block shadow-2xl">
                            Request Interview
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default JainScholar;
