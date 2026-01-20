
import React from 'react';
import { Link } from 'react-router-dom';

const Humsafar: React.FC = () => {
    const challenges = [
        { title: "Unexpected Stress", label: "Tension", icon: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z", color: "from-amber-500 to-orange-600" },
        { title: "Lack of Communication", label: "No Talk", icon: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z", color: "from-blue-500 to-indigo-600" },
        { title: "Quality Time Together", label: "Bonding", icon: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z", color: "from-rose-500 to-pink-600" },
        { title: "Time Constraints", label: "Time", icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z", color: "from-slate-500 to-slate-700" },
        { title: "Constant Nagging", label: "Nagging", icon: "M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z", color: "from-red-500 to-red-700" },
        { title: "Unspoken Feelings", label: "Heart Talk", icon: "M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z", color: "from-purple-500 to-fuchsia-600" },
        { title: "Mobile Addiction", label: "Mobile", icon: "M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z", color: "from-cyan-500 to-blue-600" },
        { title: "Anger Issues", label: "Anger", icon: "M13 10V3L4 14h7v7l9-11h-7z", color: "from-orange-600 to-red-600" },
        { title: "Trust Issues", label: "Mistrust", icon: "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z", color: "from-zinc-600 to-zinc-800" },
        { title: "Different Perspectives", label: "Perspective", icon: "M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z", color: "from-teal-500 to-emerald-600" },
        { title: "Financial Stress", label: "Money", icon: "M12 8c-1.657 0-3 1.343-3 3s1.343 3 3 3 3 1.343 3 3-1.343 3-3 3m0-12a9 9 0 110 18 9 9 0 010-18zm0 0V6m0 12v2", color: "from-green-600 to-teal-700" },
        { title: "External Interference", label: "Interference", icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z", color: "from-violet-500 to-purple-700" },
    ];

    const phases = [
        {
            number: "Phase 01",
            title: "Motivational Zoom",
            description: "Regular Zoom sessions that will provide new energy and direction to your married life.",
            icon: "M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z",
            color: "text-blue-600",
            bgColor: "bg-blue-50",
            borderColor: "group-hover:border-blue-500"
        },
        {
            number: "Phase 02",
            title: "Personal Guidance",
            description: "Personal guidance by experts, where you can find solutions to your problems.",
            icon: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
            color: "text-rose-600",
            bgColor: "bg-rose-50",
            borderColor: "group-hover:border-rose-500"
        },
        {
            number: "Phase 03",
            title: "Practical Activities",
            description: "Activities that will fill your relationship with new colors of communication and love.",
            icon: "M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
            color: "text-emerald-600",
            bgColor: "bg-emerald-50",
            borderColor: "group-hover:border-emerald-500"
        },
        {
            number: "Phase 04",
            title: "Growth Scorecard",
            description: "Track your progress and see how your relationship is improving every day.",
            icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
            color: "text-amber-600",
            bgColor: "bg-amber-50",
            borderColor: "group-hover:border-amber-500"
        }
    ];

    return (
        <div className="bg-white min-h-screen selection:bg-red-100 selection:text-red-900">
            {/* Dynamic Hero Section */}
            <div className="relative bg-white">
                {/* Poster Image Section */}
                <div className="relative w-full overflow-hidden">
                    <img
                        src="/activities/Humsafar/WhatsApp Image 2026-01-08 at 6.36.32 PM.jpeg"
                        alt="Humsafar Poster"
                        className="w-full h-auto object-cover animate-fade-in"
                    />
                    {/* Navigation Breadcrumb - Light Version */}
                    <div className="absolute top-8 left-0 right-0 z-10">
                        <div className="max-w-7xl mx-auto px-6 text-center md:text-left">
                            <nav className="inline-flex items-center space-x-2 text-white/90 bg-black/20 backdrop-blur-md px-4 py-2 rounded-full text-[10px] md:text-xs font-black tracking-widest uppercase mb-4 shadow-lg border border-white/10">
                                <Link to="/" className="hover:text-red-400 transition-colors">Home</Link>
                                <span>/</span>
                                <Link to="/activities/adarsh-parivar" className="hover:text-red-400 transition-colors">Adarsh Parivar</Link>
                                <span>/</span>
                                <span className="text-white">Humsafar</span>
                            </nav>
                        </div>
                    </div>
                </div>

                {/* Main Info Card Section - Positioned Below Image with no overlap */}
                <div className="max-w-5xl mx-auto px-6 pt-12 md:pt-20 relative z-20 pb-16 md:pb-24">
                    <div className="bg-white rounded-[40px] md:rounded-[60px] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] p-8 md:p-16 text-center border border-slate-100 relative overflow-hidden group">
                        {/* Decorative Background for the card */}
                        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-red-600 via-amber-500 to-red-600"></div>
                        <div className="absolute -top-24 -right-24 w-48 h-48 bg-red-50 rounded-full blur-3xl group-hover:bg-red-100 transition-colors"></div>

                        <div className="relative z-30">
                            <h2 className="text-4xl md:text-7xl font-black text-slate-900 mb-2 tracking-tighter leading-tight">Hamsafar</h2>
                            <p className="text-red-600 font-black text-sm md:text-2xl uppercase tracking-[0.2em] mb-8">Marital Life Prosperity & Family Harmony</p>

                            <p className="text-slate-600 text-base md:text-2xl font-medium leading-relaxed max-w-3xl mx-auto mb-12 italic border-x-2 border-red-100 px-6 md:px-12">
                                "When relationships shine and families blossom, <br className="hidden md:block" /> life becomes truly prosperous."
                            </p>

                            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                                <a
                                    href="https://chat.whatsapp.com/ImmZNE2q4gn5XTai6woQZF"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full sm:w-auto bg-red-600 hover:bg-slate-900 text-white font-black px-12 md:px-16 py-5 md:py-6 rounded-3xl shadow-2xl shadow-red-200 transition-all transform hover:-translate-y-2 uppercase text-xs md:text-sm tracking-widest active:scale-95 flex items-center justify-center"
                                >
                                    Register Now
                                </a>
                                <button className="w-full sm:w-auto bg-slate-50 hover:bg-white text-slate-900 font-black px-12 md:px-16 py-5 md:py-6 rounded-3xl border-2 border-slate-100 transition-all uppercase text-xs md:text-sm tracking-widest active:scale-95">
                                    Learn More
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Exciting Challenges Section */}
            <section className="py-24 md:py-40 bg-[#0f172a] relative overflow-hidden">
                {/* Decorative Elements */}
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
                <div className="absolute -top-64 -left-64 w-[600px] h-[600px] bg-red-600/10 rounded-full blur-[120px]"></div>
                <div className="absolute -bottom-64 -right-64 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px]"></div>

                <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-12 mb-20 md:mb-32">
                        <div className="max-w-2xl text-center md:text-left">
                            <span className="text-red-500 font-black tracking-[0.5em] text-[10px] md:text-xs uppercase mb-6 block">Healing Hub</span>
                            <h2 className="text-4xl md:text-7xl font-black text-white tracking-tighter leading-tight">
                                Challenges We <br />
                                <span className="text-red-600 italic font-serif">Solve</span> Together
                            </h2>
                        </div>
                        <div className="flex-shrink-0">
                            <div className="w-24 md:w-32 h-24 md:h-32 rounded-full bg-white/5 border border-white/10 flex items-center justify-center animate-pulse">
                                <svg className="w-10 h-10 md:w-12 md:h-12 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-10">
                        {challenges.map((challenge, idx) => (
                            <div
                                key={idx}
                                className="group relative p-8 md:p-10 bg-white/5 rounded-[40px] border border-white/10 backdrop-blur-md overflow-hidden transition-all duration-700 hover:bg-white/10 hover:border-white/20 hover:-translate-y-4"
                            >
                                {/* Hover Gradient Background */}
                                <div className={`absolute inset-0 bg-gradient-to-br ${challenge.color} opacity-0 group-hover:opacity-10 transition-opacity duration-700`}></div>

                                <div className={`w-14 h-14 md:w-20 md:h-20 bg-gradient-to-br ${challenge.color} rounded-3xl flex items-center justify-center text-white mb-8 shadow-2xl shadow-black/50 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                                    <svg className="w-8 h-8 md:w-10 md:h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d={challenge.icon} />
                                    </svg>
                                </div>
                                <h4 className="text-xl md:text-2xl font-black text-white tracking-tight leading-tight mb-3 group-hover:text-red-500 transition-colors">{challenge.title}</h4>
                                <p className={`inline-block text-[10px] md:text-xs font-black uppercase tracking-[0.3em] ${challenge.color.split(' ')[0].replace('from-', 'text-')} mb-4`}>Issue: {challenge.label}</p>
                                <div className="h-1 w-0 bg-white/20 group-hover:w-full transition-all duration-700"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Exciting Roadmap Section */}
            <section className="py-24 md:py-40 bg-white overflow-hidden relative">
                <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
                    <div className="text-center mb-24 md:mb-32">
                        <span className="text-red-600 font-black tracking-[0.5em] text-[10px] md:text-xs uppercase mb-6 block">Transformation Path</span>
                        <h2 className="text-4xl md:text-8xl font-black text-slate-900 tracking-tighter mb-10">
                            The Master <span className="text-red-600 italic font-serif">Plan</span>
                        </h2>
                        <div className="w-24 h-2 bg-red-600 mx-auto rounded-full mb-10"></div>
                        <p className="text-slate-500 text-xl md:text-3xl font-medium max-w-4xl mx-auto leading-relaxed italic">
                            A structured 12-month journey that will take your marriage to new heights.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16">
                        {phases.map((phase, idx) => (
                            <div
                                key={idx}
                                className="group relative flex flex-col md:flex-row items-center gap-8 md:gap-12 p-8 md:p-12 bg-slate-50 rounded-[40px] md:rounded-[60px] border-2 border-transparent transition-all duration-700 hover:bg-white hover:shadow-[0_40px_100px_-20px_rgba(0,0,0,0.1)] hover:border-slate-100"
                            >
                                <div className={`flex-shrink-0 w-24 h-24 md:w-32 md:h-32 bg-white rounded-3xl md:rounded-[40px] shadow-2xl flex items-center justify-center ${phase.color} transform group-hover:scale-110 group-hover:-rotate-3 transition-all duration-500`}>
                                    <svg className="w-10 h-10 md:w-16 md:h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d={phase.icon} />
                                    </svg>
                                </div>
                                <div className="text-center md:text-left flex-grow">
                                    <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
                                        <span className={`text-[10px] md:text-xs font-black uppercase tracking-[0.4em] ${phase.color}`}>{phase.number}</span>
                                        <div className="h-px w-8 bg-slate-200"></div>
                                    </div>
                                    <h3 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 tracking-tighter">{phase.title}</h3>
                                    <p className="text-slate-500 text-base md:text-xl font-medium leading-relaxed leading-relaxed">
                                        {phase.description}
                                    </p>
                                </div>
                                <div className="hidden md:block absolute top-12 right-12 text-6xl font-black text-slate-100 select-none group-hover:text-red-50 transition-colors">
                                    0{idx + 1}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Exciting Video Section */}
            <section className="py-24 md:py-40 bg-slate-900 overflow-hidden relative">
                <div className="absolute inset-0 bg-[url('/humsafar_ref_3.png')] bg-cover bg-fixed opacity-10"></div>
                <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
                    <div className="bg-white/5 backdrop-blur-2xl rounded-[60px] md:rounded-[100px] border border-white/10 p-10 md:p-24 overflow-hidden relative">
                        <div className="flex flex-col lg:flex-row items-center gap-16 md:gap-24">
                            <div className="w-full lg:w-1/2 space-y-10 order-2 lg:order-1">
                                <div className="inline-flex items-center space-x-4">
                                    <div className="w-2 h-2 rounded-full bg-red-600 animate-ping"></div>
                                    <span className="text-white text-xs font-black uppercase tracking-widest">Experience the Magic</span>
                                </div>
                                <h3 className="text-4xl md:text-7xl font-black text-white tracking-tighter leading-tight">
                                    Humsafar: <br />
                                    <span className="text-red-600 italic font-serif">Masterclass</span>
                                </h3>
                                <p className="text-white/60 text-lg md:text-2xl font-medium leading-relaxed">
                                    Watch how we've helped hundreds of couples rediscover their love and build a foundation that lasts for generations.
                                </p>
                                <button className="inline-flex items-center gap-6 bg-white text-slate-900 font-black px-10 py-5 rounded-3xl hover:bg-red-600 hover:text-white transition-all transform hover:-translate-y-1 uppercase text-xs tracking-widest group">
                                    Join the Webinar
                                    <svg className="w-5 h-5 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                                </button>
                            </div>
                            <div className="w-full lg:w-1/2 order-1 lg:order-2">
                                <div className="relative group cursor-pointer aspect-video md:aspect-square bg-slate-800 rounded-[40px] md:rounded-[60px] overflow-hidden shadow-3xl">
                                    <img
                                        src="/activities/Humsafar/WhatsApp Image 2026-01-08 at 6.36.32 PM.jpeg"
                                        alt="Watch Glimpse"
                                        className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-110 opacity-60"
                                    />
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="w-24 h-24 md:w-32 md:h-32 bg-red-600 text-white rounded-full flex items-center justify-center shadow-2xl transition-all duration-500 group-hover:scale-110 group-hover:rotate-12 group-hover:bg-red-700">
                                            <svg className="w-10 h-10 md:w-12 md:h-12 ml-2" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                                        </div>
                                    </div>
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-12">
                                        <span className="text-white text-xs font-black uppercase tracking-[0.3em]">Watch Full Teaser</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Final CTA Section - Extra Exciting */}
            <section className="py-24 md:py-48 bg-white overflow-hidden relative">
                <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
                    <h2 className="text-5xl md:text-9xl font-black text-slate-900 tracking-tighter mb-12 md:mb-16 leading-[0.9]">
                        Start Your <br />
                        <span className="text-red-600 italic font-serif">Beautiful</span> Journey
                    </h2>
                    <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-20">
                        <a
                            href="https://chat.whatsapp.com/ImmZNE2q4gn5XTai6woQZF"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full md:w-auto bg-slate-900 text-white font-black px-16 py-6 md:py-8 rounded-[40px] hover:bg-red-600 transition-all transform hover:-translate-y-3 uppercase text-sm md:text-lg tracking-[0.3em] inline-block active:scale-95 shadow-3xl flex items-center justify-center"
                        >
                            Register Now
                        </a>
                        <div className="flex items-center gap-6 p-4 bg-slate-50 rounded-[40px] px-10">
                            <div className="flex -space-x-4">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="w-12 h-12 md:w-16 md:h-16 rounded-full border-4 border-white overflow-hidden bg-slate-200">
                                        <img src={`/Carousel/${i}.jpg`} alt="Member" className="w-full h-full object-cover" />
                                    </div>
                                ))}
                            </div>
                            <div className="text-left">
                                <p className="text-slate-900 font-black text-sm md:text-lg tracking-tight">join 5,000+ Couples</p>
                                <p className="text-slate-400 text-[10px] md:text-xs font-bold uppercase tracking-widest">Global Community</p>
                            </div>
                        </div>
                    </div>

                    {/* Visual Back To Top */}
                    <Link to="/activities/adarsh-parivar" className="inline-flex flex-col items-center gap-4 group">
                        <div className="w-16 h-16 rounded-full border-2 border-slate-100 flex items-center justify-center group-hover:bg-red-600 group-hover:border-red-600 transition-all duration-500">
                            <svg className="w-6 h-6 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                        </div>
                        <span className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-400 group-hover:text-red-600 transition-colors">Go Back</span>
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Humsafar;
