
import React from 'react';
import { Link } from 'react-router-dom';

const Prabuddha: React.FC = () => {
    return (
        <div className="bg-white min-h-screen">
            {/* Intellectual Hero Section */}
            <div className="relative pt-24 pb-20 md:pt-40 md:pb-32 bg-indigo-50 lg:h-screen flex items-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120vw] h-[120vw] bg-indigo-200/20 rounded-full blur-[150px]"></div>
                </div>
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <div className="animate-fade-in-left">
                            <nav className="flex items-center space-x-2 text-slate-400 text-[10px] md:text-xs font-black tracking-widest uppercase mb-12">
                                <Link to="/" className="hover:text-indigo-600 transition-colors">Home</Link>
                                <span>/</span>
                                <Link to="/activities/samriddh-rastra" className="hover:indigo-rose-600 transition-colors">Samriddh Rastra</Link>
                                <span>/</span>
                                <span className="text-indigo-600">Prabuddha</span>
                            </nav>
                            <h1 className="text-6xl md:text-[11rem] font-black text-slate-900 tracking-tighter leading-[0.85] mb-12">
                                Prabuddha
                            </h1>
                            <p className="text-indigo-600 font-black text-xs md:text-2xl uppercase tracking-[0.5em] mb-12 italic font-serif">
                                The Women's Reading Club
                            </p>
                            <p className="text-lg md:text-2xl text-slate-600 font-medium leading-relaxed mb-16 max-w-xl">
                                A premier platform cultivate intellectual growth and continuous learning—nurturing wisdom and awareness through reading and dialogue.
                            </p>
                            <div className="flex flex-wrap gap-6">
                                <button className="bg-indigo-600 hover:bg-slate-900 text-white font-black px-12 py-6 rounded-full shadow-2xl transition-all transform hover:-translate-y-1 uppercase text-xs tracking-widest">
                                    Join the Club
                                </button>
                                <button className="bg-white hover:bg-indigo-50 text-slate-900 font-black px-12 py-6 rounded-full border-2 border-indigo-100 transition-all uppercase text-xs tracking-widest">
                                    Current Reads
                                </button>
                            </div>
                        </div>
                        <div className="relative animate-fade-in-right">
                            <div className="relative z-10 aspect-[3/4] rounded-[80px] overflow-hidden shadow-3xl border-8 border-white group">
                                <img
                                    src="/activities/prabuddha.png"
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                                    alt="Reading Club"
                                    onError={(e) => {
                                        const target = e.target as HTMLImageElement;
                                        target.src = 'https://images.unsplash.com/photo-1491841573634-28140fc7ced7?auto=format&fit=crop&q=80&w=800';
                                    }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/60 via-transparent to-transparent"></div>
                                <div className="absolute bottom-12 left-12 right-12 text-white">
                                    <p className="text-sm font-black uppercase tracking-widest mb-2 opacity-80">Motto</p>
                                    <h3 className="text-3xl font-black tracking-tight italic font-serif">"Read to Lead, Think to Grow"</h3>
                                </div>
                            </div>
                            {/* Decorative element */}
                            <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-600 rounded-3xl -rotate-12 -z-10 shadow-2xl hidden lg:block"></div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Club Features */}
            <section className="py-24 md:py-40">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-20 md:mb-32">
                        <span className="text-indigo-600 font-black tracking-[0.4em] text-xs uppercase mb-6 block">Intellectual Journey</span>
                        <h2 className="text-4xl md:text-7xl font-black text-slate-900 tracking-tighter">Wisdom in <span className="text-indigo-600 italic font-serif">Community</span></h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-16">
                        {[
                            { title: "Curated Reading", desc: "Access to a diverse list of books covering spirituality, Jain philosophy, self-development, and global affairs." },
                            { title: "Monthly Discussions", desc: "Engaging virtual and physical meetups to share insights, debate ideas, and deepen understanding." },
                            { title: "Knowledge Exchange", desc: "Connecting with guest authors and thought leaders from around the world." }
                        ].map((item, i) => (
                            <div key={i} className="p-12 hover:bg-slate-50 transition-all duration-500 rounded-[60px] group border-2 border-transparent hover:border-indigo-100">
                                <div className="text-4xl mb-8 group-hover:-translate-y-2 transition-transform">📚</div>
                                <h3 className="text-2xl font-black text-slate-900 mb-6 uppercase tracking-widest">{item.title}</h3>
                                <p className="text-slate-500 font-medium leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Indigo Impact Banner */}
            <section className="py-24 md:py-40 bg-slate-950 text-white text-center">
                <div className="max-w-4xl mx-auto px-6">
                    <h2 className="text-4xl md:text-[8rem] font-black mb-12 tracking-tighter leading-[0.85]">Awaken the <br /><span className="text-indigo-500 italic font-serif">Intellect</span></h2>
                    <p className="text-slate-400 text-xl md:text-3xl font-medium mb-16 max-w-3xl mx-auto leading-relaxed">
                        Join Prabuddha today and become part of a global community of enlightened women. Open to all members across our 500+ branches.
                    </p>
                    <Link to="/contact" className="bg-indigo-600 hover:bg-white hover:text-indigo-600 text-white font-black px-16 py-7 md:py-9 rounded-full transition-all transform hover:-translate-y-3 uppercase text-sm md:text-xl tracking-[0.4em] inline-block shadow-2xl">
                        Register for Club
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Prabuddha;
