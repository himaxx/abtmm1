
import React from 'react';
import { Link } from 'react-router-dom';

const SamriddhRashtra = () => {
    const projects = [
        {
            title: "Srijan",
            subtitle: "Women’s Contribution to Public Development",
            description: "Encouraging women’s active involvement in social, civic, and public welfare projects, Srijan promotes community-building and leadership in societal growth.",
            image: "activities/srijan.png",
            color: "bg-emerald-600",
            lightColor: "bg-emerald-50",
            path: "/activities/srijan"
        },
        {
            title: "Aarogyam",
            subtitle: "Cervical Cancer Awareness & Early Detection",
            description: "A flagship national initiative focused on Cervical Cancer awareness and early detection through free Pap smear tests. We aim to empower women with knowledge and preventive care to combat this health challenge.",
            image: "activities/AAROGYAM/WhatsApp Image 2026-01-08 at 6.26.24 PM.jpeg",
            gallery: [
                "activities/AAROGYAM/WhatsApp Image 2026-01-08 at 6.26.23 PM (1).jpeg",
                "activities/AAROGYAM/WhatsApp Image 2026-01-08 at 6.26.23 PM.jpeg",
                "activities/AAROGYAM/WhatsApp Image 2026-01-08 at 6.26.24 PM (1).jpeg"
            ],
            color: "bg-teal-500",
            lightColor: "bg-teal-50",
            path: "/activities/aarogyam"
        },
        {
            title: "Niramay",
            subtitle: "Women’s Health Awareness Initiative",
            description: "A dedicated effort to enhance awareness about women’s health issues through education, preventive care, open dialogue and health check-ups — ensuring that every woman prioritizes her physical and emotional well-being.",
            image: "activities/niramay.png",
            color: "bg-rose-500",
            lightColor: "bg-rose-50",
            path: "/activities/niramay"
        },
        {
            title: "Rohini",
            subtitle: "Bridging the Gap",
            description: "A specialized initiative within the Samriddh Rashtra Yojana focused on rural development and empowering women at the grassroots level.",
            image: "activities/rohini.png",
            color: "bg-orange-500",
            lightColor: "bg-orange-50",
            path: "/activities/rohini"
        },
        {
            title: "Prabuddha",
            subtitle: "The Women’s Reading Club",
            description: "A platform to cultivate intellectual growth and continuous learning, Prabuddha encourages reading, discussion, and exchange of ideas — nurturing wisdom and awareness among Women.",
            image: "activities/prabuddha.png",
            color: "bg-indigo-600",
            lightColor: "bg-indigo-50",
            path: "/activities/prabuddha"
        }
    ];

    const stats = [
        { label: "Health Check-up Camps", value: "1,53,826", icon: "🏥" },
        { label: "Persons Benefited", value: "55,87,635", icon: "👥" },
        { label: "Free Eye Operations", value: "63,752", icon: "👁️" },
        { label: "Spectacles Distributed", value: "35,678", icon: "👓" },
        { label: "Artificial Limbs & Wheelchairs", value: "19,205", icon: "🦽" },
        { label: "BPL Medical Insurance", value: "6,377", icon: "🛡️" },
        { label: "Sewing Training Centres", value: "137", icon: "🧵" },
        { label: "Computer Centres", value: "65", icon: "💻" }
    ];

    return (
        <div className="bg-slate-50 min-h-screen">
            {/* Hero Header */}
            <div className="relative bg-[#0f172a] py-8 md:py-16 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/20 to-teal-600/20 opacity-40"></div>
                <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
                    <nav className="flex items-center space-x-2 text-white/60 text-[10px] md:text-sm mb-6 md:mb-8 font-bold tracking-widest uppercase">
                        <Link to="/" className="hover:text-white transition-colors">Home</Link>
                        <span>/</span>
                        <Link to="/activities" className="hover:text-white transition-colors">Activities</Link>
                        <span>/</span>
                        <span className="text-emerald-500">Samriddh Rashtra Yojana</span>
                    </nav>
                    <h1 className="text-3xl sm:text-5xl md:text-7xl font-black text-white tracking-tighter leading-tight animate-slide-up">
                        Samriddh <br />
                        <span className="text-emerald-500 italic font-serif">Rashtra Yojana</span>
                    </h1>
                </div>
            </div>

            {/* Intro Section */}
            <section className="py-12 md:py-20 max-w-7xl mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center">
                    <div className="space-y-6 md:space-y-8">
                        <div className="inline-flex items-center space-x-4 px-5 py-2.5 md:px-6 md:py-3 bg-emerald-600/10 rounded-2xl border border-emerald-600/20">
                            <span className="w-2 md:w-3 h-2 md:h-3 bg-emerald-600 rounded-full animate-pulse"></span>
                            <span className="text-emerald-600 font-bold uppercase tracking-widest text-[10px] md:text-xs">National Development</span>
                        </div>
                        <p className="text-xl md:text-3xl font-medium text-slate-800 leading-snug">
                            Samriddh Rashtra Yojana fosters holistic national development through active participation of women.
                        </p>
                        <p className="text-base md:text-lg text-slate-600 leading-relaxed font-normal">
                            This initiative seeks to integrate wellness, knowledge, and community service — creating a strong foundation for a healthy, aware, and progressive nation. ABTMM believes that every small effort yields in long run and help societies to move towards awareness of healthy living.
                        </p>
                    </div>
                    <div className="relative">
                        <div className="absolute -inset-4 bg-emerald-100 rounded-[32px] md:rounded-[48px] blur-3xl -z-10 opacity-60"></div>
                        <div className="bg-white p-3 md:p-4 rounded-[32px] md:rounded-[48px] shadow-3xl border border-slate-100 overflow-hidden transform md:hover:scale-[1.02] transition-transform duration-500">
                            <div className="bg-emerald-50 p-6 rounded-[24px] md:rounded-[40px] flex items-center justify-center">
                                <img
                                    src="/activities/Samriddh Rastra Yojana.jpeg"
                                    alt="Samriddh Rashtra Logo"
                                    className="w-full max-w-[200px] md:max-w-[280px] h-auto object-contain drop-shadow-xl transform md:hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Statistics Section */}
            <section className="py-12 md:py-20 bg-slate-900 overflow-hidden relative">
                <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                    <div className="absolute -top-24 -left-24 w-96 h-96 bg-emerald-500 rounded-full blur-[120px]"></div>
                    <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-teal-500 rounded-full blur-[120px]"></div>
                </div>
                <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
                    <div className="text-center mb-12 md:mb-16">
                        <h2 className="text-3xl md:text-5xl font-black text-white tracking-tighter">
                            Impact at <span className="text-emerald-500 italic font-serif">Scale</span>
                        </h2>
                        <p className="text-slate-400 mt-4 max-w-2xl mx-auto font-medium">
                            Our systematic approach to rural development and health awareness has touched millions of lives.
                        </p>
                    </div>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
                        {stats.map((stat, idx) => (
                            <div key={idx} className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 md:p-8 rounded-2xl md:rounded-3xl hover:bg-white/10 transition-all group">
                                <div className="text-3xl md:text-4xl mb-4 group-hover:scale-110 transition-transform">{stat.icon}</div>
                                <div className="text-2xl md:text-4xl font-black text-white mb-2 tracking-tight">{stat.value}</div>
                                <div className="text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-widest">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Aao Chalen Gaon Ki Ore Text */}
            <section className="py-12 md:py-20 max-w-7xl mx-auto px-6 md:px-12">
                <div className="bg-white border border-slate-100 rounded-[32px] md:rounded-[48px] p-8 md:p-16 shadow-xl">
                    <h2 className="text-2xl md:text-4xl font-black text-slate-900 mb-6 md:mb-8">
                        Aao Chalen <span className="text-emerald-600 italic font-serif">Gaon Ki Ore</span>
                    </h2>
                    <div className="space-y-6 text-slate-600 text-base md:text-lg leading-relaxed">
                        <p>
                            Samriddh Rashtra Yojana effectively works towards economically and socially dependent rural population. Various mode of education, vocational training, small scale enterprises set up training, medical services through regular medical camps, life and medical insurance awareness, student scholarships benefit the rural strata of the nation and helps building a stronger country.
                        </p>
                        <p>
                            In the past, ABTMM had organised more than two lakhs free health check-up camps benefitting more than million people. Countless Free eye check-up camps conducted and spectacles distributed to the needy. Many eye surgeries have been performed free of cost to the patients.
                        </p>
                        <p>
                            We encourage and invite all ABTMM local branches members and other organisations to associate with ABTMM for this noble social cause and make it a grand success.
                        </p>
                    </div>
                </div>
            </section>

            {/* Projects Grid */}
            <section className="py-12 md:py-20 max-w-7xl mx-auto px-6 md:px-12">
                <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tighter mb-12 md:mb-16">
                    Core <span className="text-emerald-600 italic font-serif">Projects</span>
                </h2>

                <div className="space-y-20 md:space-y-32">
                    {projects.map((project, idx) => (
                        <div key={idx} id={project.title.toLowerCase().replace(/\s+/g, '-')} className={`flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-10 lg:gap-24 items-center`}>
                            {/* Project Image */}
                            <div className="w-full lg:w-1/2 group relative">
                                <div className={`absolute -inset-3 md:-inset-4 ${project.color}/10 rounded-[32px] md:rounded-[48px] blur-2xl group-hover:blur-3xl transition-all duration-500 opacity-60`}></div>
                                <div className="bg-white p-2 md:p-3 rounded-[32px] md:rounded-[40px] shadow-2xl border border-slate-100">
                                    <div className="aspect-[4/3] rounded-[24px] md:rounded-[32px] overflow-hidden">
                                        <img
                                            src={`/${project.image}`}
                                            alt={project.title}
                                            className="w-full h-full object-cover transform md:group-hover:scale-110 transition-transform duration-700"
                                        />
                                    </div>
                                </div>

                                {/* Mini Gallery Overlay if available */}
                                {(project as any).gallery && (
                                    <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex gap-3 p-3 bg-white/90 backdrop-blur-md rounded-2xl shadow-xl border border-slate-100 opacity-0 md:group-hover:opacity-100 transition-all duration-500 delay-100">
                                        {(project as any).gallery.map((img: string, i: number) => (
                                            <div key={i} className="w-12 h-12 rounded-xl overflow-hidden border border-slate-200">
                                                <img src={`/${img}`} className="w-full h-full object-cover" alt="Gallery" />
                                            </div>
                                        ))}
                                    </div>
                                )}
                                {/* Number Indicator */}
                                <div className={`absolute -top-4 md:-top-6 ${idx % 2 === 0 ? '-left-4' : '-right-4'} md:${idx % 2 === 0 ? '-left-6' : '-right-6'} w-12 md:w-16 h-12 md:h-16 ${project.color} text-white rounded-xl md:rounded-2xl shadow-xl flex items-center justify-center text-xl md:text-2xl font-black z-20`}>
                                    {idx + 1}
                                </div>
                            </div>

                            {/* Project Content */}
                            <div className="w-full lg:w-1/2 space-y-4 md:space-y-6">
                                <div className={`inline-block px-4 py-1.5 md:py-2 ${project.lightColor} ${project.color.replace('bg-', 'text-')} rounded-lg md:rounded-xl text-[10px] md:text-sm font-black uppercase tracking-widest`}>
                                    Project Focus
                                </div>
                                <h3 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight leading-[1.1]">
                                    {project.title} <br />
                                    <span className={`text-[11px] md:text-[13px] uppercase tracking-[0.3em] font-bold ${project.color.replace('bg-', 'text-')}`}>
                                        {project.subtitle}
                                    </span>
                                </h3>
                                <p className="text-base md:text-lg text-slate-500 font-medium leading-relaxed">
                                    {project.description}
                                </p>
                                <div className="pt-2 md:pt-4 flex flex-wrap items-center gap-4 md:gap-6">
                                    <Link
                                        to={project.path}
                                        className={`w-full sm:w-auto ${project.color} hover:brightness-110 text-white font-black px-8 py-4 rounded-xl md:rounded-2xl shadow-lg transition-all transform md:hover:-translate-y-1 active:scale-95 uppercase text-[11px] md:text-[12px] tracking-widest text-center`}
                                    >
                                        View Details
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-12 md:py-24 bg-white">
                <div className="max-w-7xl mx-auto px-6 md:px-12">
                    <div className="bg-emerald-950 rounded-[32px] md:rounded-[48px] p-10 md:p-20 text-center relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-600/10 rounded-full blur-[100px] -mr-48 -mt-48"></div>
                        <h2 className="text-3xl md:text-6xl font-black text-white mb-6 md:mb-8 tracking-tighter leading-tight relative z-10">
                            Build a stronger nation <br />
                            with <span className="text-emerald-500 italic font-serif">ABTMM</span>
                        </h2>
                        <p className="text-slate-400 text-base md:text-xl font-medium max-w-2xl mx-auto mb-10 md:mb-12 relative z-10">
                            Become a part of our noble social cause and help us create a healthy, aware, and progressive society.
                        </p>
                        <div className="relative z-10">
                            <Link to="/contact" className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white font-black px-10 md:px-12 py-4 md:py-5 rounded-xl md:rounded-2xl shadow-2xl shadow-emerald-900/40 transform md:hover:-translate-y-1 transition-all inline-block uppercase text-[12px] md:text-sm tracking-widest">
                                Get Involved Now
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default SamriddhRashtra;
