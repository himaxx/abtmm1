import React from 'react';

const SkillUp: React.FC = () => {
    const focusAreas = [
        {
            title: 'Writing',
            description: 'Strengthening thoughts through powerful and effective expression.',
            details: 'Apne thoughts ko strong expression dene ke liye',
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
            )
        },
        {
            title: 'Voice Over',
            description: 'Turning your voice into an opportunity for professional growth.',
            details: 'Awaaz ko opportunity mein badalne ke liye',
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                </svg>
            )
        },
        {
            title: 'Financial Skills',
            description: 'Building financial awareness and independence for self-reliance.',
            details: 'Financial awareness aur independence ke liye',
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            )
        },
        {
            title: 'GEM Portal',
            description: 'Mastering the Government E-Marketplace to unlock new business ventures.',
            details: 'Government e-marketplace ko samajhne ke liye',
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
            )
        },
        {
            title: 'Zentangle Art',
            description: 'A perfect blend of creativity and mindfulness through structured patterns.',
            details: 'Creativity aur mindfulness ka perfect blend',
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
            )
        },
        {
            title: 'Diverse Skills',
            description: 'Expanding horizons through multiple and modern skill development.',
            details: 'Multiple aur modern skill development',
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
            )
        }
    ];

    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <section className="relative pt-20 pb-16 overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
                    <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-red-50 rounded-full blur-[120px] opacity-60"></div>
                    <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-orange-50 rounded-full blur-[120px] opacity-60"></div>
                </div>

                <div className="max-w-[1600px] mx-auto px-6 md:px-12">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="opacity-0 animate-[fadeIn_0.8s_ease-out_forwards]">
                            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-red-50 border border-red-100 mb-6">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600"></span>
                                </span>
                                <span className="text-[10px] font-black uppercase tracking-widest text-red-600">Empower. Enhance. Excel.</span>
                            </div>

                            <h1 className="text-6xl md:text-7xl font-black text-gray-900 leading-[0.95] tracking-tighter mb-8 tracking-tighter">
                                Skill Up: <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-500">
                                    Craft to Career
                                </span>
                            </h1>

                            <p className="text-lg text-gray-600 leading-relaxed mb-10 max-w-xl">
                                Skill Up: Craft to Career ek empowering initiative hai jo talent ko career mein convert karne ka platform deta hai. Yeh program participants ko practical aur creative skills ke saath self-reliant banane par focus karta hai.
                            </p>

                            <div className="flex flex-wrap gap-4">
                                <a
                                    href="https://chat.whatsapp.com/HUA70e1wZOZ4HVvD3Ldm54"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-8 py-4 bg-red-600 text-white rounded-2xl font-bold hover:bg-red-700 transition-all shadow-xl shadow-red-200 hover:-translate-y-1 flex items-center justify-center"
                                >
                                    Enquire Now
                                </a>
                                <div className="flex -space-x-3 items-center">
                                    {[1, 2, 3, 4].map((i) => (
                                        <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center overflow-hidden">
                                            <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="participant" />
                                        </div>
                                    ))}
                                    <span className="ml-4 text-sm font-bold text-gray-400">+500 People Joined</span>
                                </div>
                            </div>
                        </div>

                        <div className="relative opacity-0 animate-[scaleIn_1s_ease-out_0.2s_forwards]">
                            <div className="aspect-[16/10] rounded-[40px] overflow-hidden shadow-2xl relative group">
                                <img
                                    src="/activities/Skill Up_Alpha.png"
                                    alt="Skill Up Initiative"
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            </div>

                            {/* Floating Cards */}
                            <div className="absolute -bottom-8 -left-8 p-6 bg-white rounded-3xl shadow-2xl border border-gray-100 max-w-[200px] animate-[float_4s_easeInOut_infinite]">
                                <p className="text-xs font-black uppercase tracking-widest text-red-600 mb-2">Impact</p>
                                <p className="text-2xl font-black text-gray-900 tracking-tighter">Skill Driven</p>
                                <p className="text-[10px] text-gray-400 mt-1 uppercase font-bold">Career Conversion</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Focus Areas Grid */}
            <section className="py-20 bg-gray-50/50">
                <div className="max-w-[1600px] mx-auto px-6 md:px-12">
                    <div className="mb-16">
                        <h2 className="text-4xl font-black text-gray-900 tracking-tight mb-4 text-center">Key Focus Areas</h2>
                        <div className="w-20 h-1.5 bg-red-600 mx-auto rounded-full"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {focusAreas.map((area, index) => (
                            <div
                                key={area.title}
                                className="group p-8 bg-white border border-gray-100 rounded-[32px] hover:shadow-2xl hover:shadow-red-900/5 transition-all duration-500 relative overflow-hidden opacity-0 translate-y-4 animate-[fadeUp_0.5s_ease-out_forwards]"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <div className="absolute top-0 right-0 w-32 h-32 bg-red-50 rounded-bl-full -mr-16 -mt-16 group-hover:scale-110 transition-transform duration-500"></div>

                                <div className="w-14 h-14 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-red-600 group-hover:text-white transition-colors duration-500 shadow-inner">
                                    {area.icon}
                                </div>

                                <h3 className="text-2xl font-black text-gray-900 mb-4 tracking-tight group-hover:text-red-600 transition-colors">
                                    {area.title}
                                </h3>

                                <p className="text-gray-500 leading-relaxed text-sm mb-4">
                                    {area.description}
                                </p>

                                <p className="text-[12px] font-bold text-red-600 uppercase tracking-widest italic opacity-70">
                                    "{area.details}"
                                </p>

                                <div className="mt-8 pt-6 border-t border-gray-50 flex items-center justify-between">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-300">Phase 0{index + 1}</span>
                                    <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-red-600 group-hover:text-white transition-all cursor-pointer">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Organizer Section */}
            <section className="py-24 relative overflow-hidden">
                <div className="max-w-[1600px] mx-auto px-6 md:px-12">
                    <div className="bg-[#0f172a] rounded-[40px] p-12 md:p-20 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-full h-full opacity-10">
                            <div className="absolute w-full h-full bg-[radial-gradient(circle_at_50%_50%,#dc2626_0%,transparent_50%)]"></div>
                        </div>

                        <div className="relative z-10 text-center max-w-4xl mx-auto">
                            <h2 className="text-[12px] font-black uppercase tracking-[0.4em] text-red-500 mb-8">Organized By</h2>
                            <img
                                src="/abtmm logo.png"
                                alt="ABTMM Logo"
                                className="h-24 mx-auto mb-10 brightness-0 invert opacity-90"
                            />
                            <p className="text-3xl md:text-5xl font-black text-white tracking-tighter mb-8 leading-tight">
                                Akhil Bhartiya <br />
                                <span className="text-red-500">Terapanth Mahila Mandal</span>
                            </p>
                            <p className="text-white/40 text-lg leading-relaxed mb-12 italic font-serif">
                                "Talent aur career ke beech ka gap bridge karte huye growth ke naye raaste kholna."
                            </p>
                            <div className="flex justify-center flex-wrap gap-8">
                                <div className="text-center">
                                    <p className="text-2xl font-black text-white">Vision</p>
                                    <p className="text-red-500 text-sm font-bold uppercase tracking-widest">Self-Reliance</p>
                                </div>
                                <div className="w-px h-12 bg-white/10 hidden md:block"></div>
                                <div className="text-center">
                                    <p className="text-2xl font-black text-white">Mission</p>
                                    <p className="text-red-500 text-sm font-bold uppercase tracking-widest">Skill Empowerment</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <style dangerouslySetInnerHTML={{
                __html: `
        @keyframes fadeIn {
          from { opacity: 0; transform: translateX(-30px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      `}} />
        </div>
    );
};

export default SkillUp;
