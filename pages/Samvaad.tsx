
import React from 'react';
import { Link } from 'react-router-dom';

const Samvaad: React.FC = () => {
    return (
        <div className="bg-white min-h-screen">
            {/* Minimalist Premium Hero */}
            <div className="relative py-24 md:py-40 overflow-hidden">
                <div className="absolute inset-0 bg-slate-50 opacity-40"></div>
                <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
                    <nav className="flex items-center justify-center space-x-2 text-slate-400 text-[10px] md:text-xs font-black tracking-widest uppercase mb-12 animate-fade-in">
                        <Link to="/" className="hover:text-red-600 transition-colors">Home</Link>
                        <span>/</span>
                        <Link to="/activities/adarsh-parivar" className="hover:text-red-600 transition-colors">Adarsh Parivar</Link>
                        <span>/</span>
                        <span className="text-red-600">Samvaad</span>
                    </nav>
                    <h1 className="text-6xl md:text-[10rem] font-black text-slate-900 tracking-tighter leading-none mb-10 animate-slide-up">
                        Samvaad
                    </h1>
                    <p className="text-red-600 font-black text-sm md:text-2xl uppercase tracking-[0.4em] mb-12 animate-slide-up [animation-delay:200ms]">
                        Foundation of Relationships
                    </p>
                    <div className="max-w-2xl mx-auto mb-20">
                        <p className="text-lg md:text-2xl text-slate-600 font-medium leading-relaxed italic animate-slide-up [animation-delay:400ms]">
                            "A training program on non-violent communication that nurtures harmony, empathy, and understanding in every bond."
                        </p>
                    </div>
                    <div className="animate-slide-up [animation-delay:600ms]">
                        <img
                            src="/samvaad_program.png"
                            alt="Samvaad Program"
                            className="w-full max-w-5xl mx-auto rounded-[60px] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] border-8 border-white"
                        />
                    </div>
                </div>
            </div>

            {/* Program Blocks */}
            <section className="py-24 md:py-40 bg-slate-950 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-red-600/5 rounded-full blur-[150px] -mr-96 -mt-96"></div>
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <div>
                            <span className="text-red-500 font-black tracking-[0.4em] text-xs uppercase mb-8 block">Methodology</span>
                            <h2 className="text-4xl md:text-7xl font-black mb-10 tracking-tighter leading-tight">The Art of <br /><span className="text-red-600 italic font-serif">Deep Listening</span></h2>
                            <div className="space-y-8">
                                {[
                                    { title: "Compassionate Expression", desc: "Learning to share your needs without blame or judgment." },
                                    { title: "Empathic Receiving", desc: "Hearing the feelings and needs behind any message." },
                                    { title: "Conflict Resolution", desc: "Transforming arguments into connections through understanding." }
                                ].map((item, i) => (
                                    <div key={i} className="flex gap-6 group">
                                        <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center font-black text-red-600 group-hover:bg-red-600 group-hover:text-white transition-all">
                                            {i + 1}
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold mb-2 group-hover:text-red-500 transition-colors uppercase tracking-tight">{item.title}</h3>
                                            <p className="text-slate-400 font-medium leading-relaxed">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="relative">
                            <div className="aspect-square bg-white rounded-[80px] p-2 overflow-hidden shadow-3xl shadow-red-600/20">
                                <img src="/Carousel/6.jpg" className="w-full h-full object-cover rounded-[72px]" alt="Workshop" />
                            </div>
                            <div className="absolute -bottom-10 -left-10 bg-red-600 p-12 rounded-[40px] shadow-2xl animate-bounce-slow">
                                <p className="text-white font-black text-3xl leading-none">95%</p>
                                <p className="text-white/80 text-[10px] font-black uppercase tracking-widest mt-2">Better Harmony</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Newsletter/Action */}
            <section className="py-24 md:py-40">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <h2 className="text-4xl md:text-7xl font-black text-slate-900 tracking-tighter mb-10">Transform Your <span className="text-red-600 italic font-serif">Communication</span></h2>
                    <p className="text-slate-500 text-lg md:text-2xl font-medium leading-relaxed mb-16 px-10">
                        Join our next intake for the Samvaad workshop and learn techniques that will stay with you forever.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <Link to="/contact" className="w-full sm:w-auto bg-red-600 hover:bg-slate-900 text-white font-black px-12 py-6 rounded-3xl shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-2 uppercase text-xs tracking-[0.2em]">
                            Book Workshop Now
                        </Link>
                        <button className="w-full sm:w-auto bg-slate-50 hover:bg-white text-slate-800 font-black px-12 py-6 rounded-3xl border-2 border-slate-100 transition-all uppercase text-xs tracking-[0.2em]">
                            View Sample Session
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Samvaad;
