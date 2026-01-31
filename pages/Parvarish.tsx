
import React from 'react';
import { Link } from 'react-router-dom';

const Parvarish: React.FC = () => {
    const sessions = [
        { title: "Mindful Parenting", time: "Morning Batch", desc: "Techniques to stay calm and present while parenting." },
        { title: "Value Education", time: "Evening Batch", desc: "How to introduce Jain values in daily activities." },
        { title: "Modern Challenges", time: "Weekend Batch", desc: "Dealing with screen time and societal pressures." }
    ];

    return (
        <div className="bg-slate-50 min-h-screen">
            {/* Elegant Hero */}
            <div className="bg-white border-b border-slate-100">
                <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center">
                    <div className="animate-fade-in-left">
                        <nav className="flex items-center space-x-2 text-slate-400 text-[10px] md:text-xs font-black tracking-widest uppercase mb-8">
                            <Link to="/" className="hover:text-red-600 transition-colors">Home</Link>
                            <span>/</span>
                            <Link to="/activities/adarsh-parivar" className="hover:text-red-600 transition-colors">Adarsh Parivar</Link>
                            <span>/</span>
                            <span className="text-red-600">Parvarish</span>
                        </nav>
                        <h1 className="text-5xl md:text-8xl font-black text-slate-900 tracking-tighter leading-none mb-8">
                            Parvarish <br />
                            <span className="text-sky-500 italic font-serif text-3xl md:text-6xl">Value-Based Parenting</span>
                        </h1>
                        <p className="text-base md:text-xl text-slate-600 font-medium leading-relaxed mb-10 max-w-xl">
                            Guiding parents to raise children with strong values, emotional balance, and moral understanding in a harmonious home environment.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <button className="bg-sky-500 hover:bg-slate-900 text-white font-black px-10 py-5 rounded-2xl transition-all shadow-lg shadow-sky-200 uppercase text-xs tracking-widest">
                                Enrol Today
                            </button>
                            <button className="bg-white hover:bg-slate-50 text-slate-900 font-black px-10 py-5 rounded-2xl border-2 border-slate-100 transition-all uppercase text-xs tracking-widest">
                                View Curriculum
                            </button>
                        </div>
                    </div>
                    <div className="relative animate-fade-in-right">
                        <div className="absolute -inset-10 bg-sky-100/50 rounded-full blur-3xl -z-10"></div>
                        <img
                            src="/parvarish_program.png"
                            alt="Parvarish Program"
                            className="w-full h-auto rounded-[40px] md:rounded-[60px] shadow-2xl border-4 border-white"
                        />
                    </div>
                </div>
            </div>

            {/* Program Structure */}
            <section className="py-20 md:py-32">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
                        <div className="max-w-2xl">
                            <span className="text-sky-600 font-black tracking-widest text-xs uppercase block mb-4">Training Modules</span>
                            <h2 className="text-3xl md:text-6xl font-black text-slate-900 tracking-tighter">Raising the <span className="text-sky-500 italic font-serif">Future</span></h2>
                        </div>
                        <p className="text-slate-500 font-medium max-w-sm">A comprehensive training program designed for parents of children across all age groups.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {sessions.map((session, idx) => (
                            <div key={idx} className="bg-white p-12 rounded-[48px] border border-slate-100 hover:shadow-2xl transition-all group overflow-hidden relative">
                                <div className="absolute top-0 right-0 p-8 text-sky-100 font-black text-6xl group-hover:text-sky-500/10 transition-colors">0{idx + 1}</div>
                                <div className="relative z-10">
                                    <span className="text-[10px] font-black uppercase text-sky-500 tracking-widest mb-4 block">{session.time}</span>
                                    <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">{session.title}</h3>
                                    <p className="text-slate-500 font-medium mb-8 leading-relaxed">{session.desc}</p>
                                    <div className="w-12 h-1.5 bg-sky-500 rounded-full"></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Parenting Tips / Quote */}
            <section className="bg-sky-500 py-32 overflow-hidden relative">
                <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
                    <svg className="w-20 h-20 text-white/20 mx-auto mb-10" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21L14.017 18C14.017 16.8954 14.9125 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H16.017C14.9125 8 14.017 7.10457 14.017 6V5C14.017 3.89543 14.9125 3 16.017 3H21.017C22.1216 3 23.017 3.89543 23.017 5V19C23.017 20.1046 22.1216 21 21.017 21H14.017ZM3.01711 21L3.01711 18C3.01711 16.8954 3.91255 16 5.01711 16H8.01711C8.56939 16 9.01711 15.5523 9.01711 15V9C9.01711 8.44772 8.56939 8 8.01711 8H5.01711C3.91255 8 3.01711 7.10457 3.01711 6V5C3.01711 3.89543 3.91255 3 5.01711 3H10.0171C11.1217 3 12.0171 3.89543 12.0171 5V19C12.0171 20.1046 11.1217 21 10.0171 21H3.01711Z" /></svg>
                    <h2 className="text-3xl md:text-5xl font-black text-white italic tracking-tight leading-tight mb-16">
                        "Your children will become what you are; so be what you want them to be."
                    </h2>
                    <Link to="/contact" className="bg-white text-sky-600 font-black px-16 py-6 rounded-3xl hover:bg-slate-900 hover:text-white transition-all transform hover:-translate-y-2 uppercase text-sm tracking-widest shadow-2xl">
                        Become a Better Parent
                    </Link>
                </div>
                <div className="absolute top-0 left-0 w-full h-full opacity-10">
                    <div className="absolute top-10 left-10 w-96 h-96 bg-white rounded-full blur-[100px]"></div>
                    <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-[100px]"></div>
                </div>
            </section>
        </div>
    );
};

export default Parvarish;
