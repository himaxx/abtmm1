
import React from 'react';
import { Link } from 'react-router-dom';

const ShikshaPariyojana = () => {
    const milestones = [
        { year: "2004", detail: "Set up rules and regulations for conducting examination" },
        { year: "2006", detail: "Course curriculum of 6 years for Tattva Gyan Course and 5 years for Terapanth Darshan started" },
        { year: "2007", detail: "Initiatives taken to make Tatva Pracheta (Spiritual motivators) and Terapanth Pracheta (Terapanth promoters)" },
        { year: "2007", detail: "Started publishing Course books to help participants get proper knowledge" },
        { year: "2009", detail: "Started Examination facilities for Munishri, Sadhvishri and Samaniji" },
        { year: "2017", detail: "Tattva Vigya advance course launched" },
        { year: "2021", detail: "Jain Scholar course was launched" }
    ];

    const courses = [
        {
            title: "Tattva Gyan",
            duration: "6 years",
            modules: "6 (one each year)",
            objective: "To enhance and imbibe in-depth knowledge of Jainism through ancient literatures and various books/ publications.",
            eligibility: "Any person willing to learn Terapanth and Jainology can appear for first year and later be promoted based on exam results.",
            degree: "Tattva Pracheta",
            image: "activities/tattva_gyan.png",
            color: "bg-amber-600",
            path: "/activities/tattva-gyan"
        },
        {
            title: "Terapanth Darshan",
            duration: "5 years",
            modules: "5 (one each year)",
            objective: "To impart detailed knowledge of Terapanth and its spiritual assets and literature and also the profound wisdom of Aagams.",
            eligibility: "Any person believing in Jainism and willing to learn Terapanth and Jainology can appear for first year.",
            degree: "Terapanth Pracheta",
            image: "activities/terapanth_darshan.png",
            color: "bg-orange-600",
            path: "/activities/terapanth-darshan"
        },
        {
            title: "Tattva Vigya",
            duration: "3 years",
            modules: "5 (one each year)",
            objective: "Advanced curriculum aiming to impart detailed knowledge of Terapanth and its spiritual assets.",
            eligibility: "Any person believing in Jainism and willing to learn Terapanth and Jainology can appear for first year.",
            degree: "Terapanth Pracheta",
            image: "activities/tattva_vigya.png",
            color: "bg-red-600",
            path: "/activities/tattva-vigya"
        },
        {
            title: "Jain Scholar",
            duration: "5 years",
            modules: "5 (one each year)",
            objective: "Detailed knowledge of Terapanth and its spiritual assets and literature and the profound wisdom of Aagams.",
            eligibility: "Any person believing in Jainism and willing to learn Terapanth and Jainology.",
            degree: "Terapanth Pracheta",
            image: "activities/jain_scholar.png",
            color: "bg-rose-600",
            path: "/activities/jain-scholar"
        }
    ];

    const features = [
        {
            title: "Board Games",
            description: "Revising and learning tattvas through interactive board games. Two games viz. Karm Ghaati-Aghaati and Kalutattvashatak (Level 1 & 2) launched in 2022.",
            icon: "🎲",
            image: "activities/board_games.png"
        },
        {
            title: "English Pictorial Videos",
            description: "Simple-to-understand pictorial videos about the basic fundamentals of Jainism, making it easy for the common man to understand various facets.",
            icon: "🎥",
            image: "activities/pictorial_videos.png"
        },
        {
            title: "Jaindharmostu Mangalam",
            description: "Propounded in 2010 to make people understand the basic and scientific nature of Jainism and how to imbibe its aspects in day-to-day life.",
            icon: "🙏",
            image: "activities/jaindharmostu_mangalam.png"
        }
    ];

    return (
        <div className="bg-slate-50 min-h-screen">
            {/* Hero Header */}
            <div className="relative bg-[#1e293b] py-8 md:py-16 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-amber-600/20 to-orange-600/20 opacity-40"></div>
                <div className="max-w-[1600px] mx-auto px-6 md:px-12 relative z-10">
                    <nav className="flex items-center space-x-2 text-white/60 text-[10px] md:text-sm mb-6 md:mb-8 font-bold tracking-widest uppercase">
                        <Link to="/" className="hover:text-white transition-colors">Home</Link>
                        <span>/</span>
                        <Link to="/activities" className="hover:text-white transition-colors">Activities</Link>
                        <span>/</span>
                        <span className="text-amber-500">Acharya Tulsi Shiksha Pariyojana</span>
                    </nav>
                    <h1 className="text-3xl sm:text-5xl md:text-7xl font-black text-white tracking-tighter leading-tight animate-slide-up">
                        Acharya Tulsi <br />
                        <span className="text-amber-500 italic font-serif">Shiksha Pariyojana</span>
                    </h1>
                </div>
            </div>

            {/* Intro Section */}
            <section className="py-10 md:py-16 max-w-[1600px] mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center">
                    <div className="space-y-6 md:space-y-8">
                        <div className="inline-flex items-center space-x-4 px-5 py-2.5 md:px-6 md:py-3 bg-amber-600/10 rounded-2xl border border-amber-600/20">
                            <span className="w-2 md:w-3 h-2 md:h-3 bg-amber-600 rounded-full animate-pulse"></span>
                            <span className="text-amber-600 font-bold uppercase tracking-widest text-[10px] md:text-xs">Educational Scheme</span>
                        </div>
                        <p className="text-xl md:text-3xl font-medium text-slate-800 leading-snug">
                            ABTMM started Acharya Tulsi Educational scheme in year 2001 with auspicious blessings of Acharya Shree.
                        </p>
                        <p className="text-base md:text-lg text-slate-600 leading-relaxed font-normal">
                            This scheme promotes Jainology and spirituality, propagating Terapanth Philosophy to the community. This training wing is proud to have a fabulous response with its ever-growing admissions and initiative feedbacks.
                        </p>
                    </div>
                    <div className="relative">
                        <div className="absolute -inset-4 bg-amber-100 rounded-[32px] md:rounded-[48px] blur-3xl -z-10 opacity-60"></div>
                        <div className="bg-white p-3 md:p-4 rounded-[32px] md:rounded-[48px] shadow-3xl border border-slate-100 overflow-hidden transform md:hover:scale-[1.02] transition-transform duration-500">
                            <div className="bg-amber-50 p-6 rounded-[24px] md:rounded-[40px] flex items-center justify-center">
                                <img
                                    src="/activities/Acharya Tulsi.jpeg"
                                    alt="Acharya Tulsi"
                                    className="w-full max-w-[200px] md:max-w-[280px] h-auto object-contain drop-shadow-xl transform md:hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Milestones Section */}
            <section className="py-12 md:py-20 bg-amber-50">
                <div className="max-w-[1600px] mx-auto px-6 md:px-12">
                    <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tighter mb-12 md:mb-16">
                        Historic <span className="text-amber-600 italic font-serif">Milestones</span>
                    </h2>
                    <div className="relative border-l-2 border-amber-200 ml-4 md:ml-6 pl-8 md:pl-12 space-y-10 md:space-y-16">
                        {milestones.map((milestone, idx) => (
                            <div key={idx} className="relative">
                                <div className="absolute -left-[41px] md:-left-[57px] top-0 w-4 h-4 md:w-6 md:h-6 bg-white border-4 border-amber-600 rounded-full z-10"></div>
                                <div className="text-xl md:text-2xl font-black text-amber-600 mb-2">{milestone.year}</div>
                                <div className="text-base md:text-xl text-slate-700 font-medium max-w-3xl leading-relaxed">
                                    {milestone.detail}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Courses Section */}
            <section className="py-10 md:py-16 max-w-[1600px] mx-auto px-6 md:px-12">
                <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tighter mb-12 md:mb-16">
                    Course <span className="text-amber-600 italic font-serif">Structure</span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                    {courses.map((course, idx) => (
                        <div key={idx} className="bg-white rounded-3xl md:rounded-[40px] p-8 md:p-12 shadow-xl border border-slate-100 flex flex-col hover:shadow-2xl transition-all group">
                            <div className="flex items-center justify-between mb-8">
                                <h3 className="text-2xl md:text-4xl font-black text-slate-900">{course.title}</h3>
                                <span className={`${course.color} text-white px-4 py-2 rounded-xl text-xs md:text-sm font-bold uppercase tracking-widest`}>
                                    {course.duration}
                                </span>
                            </div>
                            <div className="space-y-6 flex-grow">
                                <div>
                                    <div className="text-[10px] md:text-xs font-bold text-amber-600 uppercase tracking-widest mb-1">Objective</div>
                                    <p className="text-slate-600 text-sm md:text-base leading-relaxed">{course.objective}</p>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <div className="text-[10px] md:text-xs font-bold text-amber-600 uppercase tracking-widest mb-1">Modules</div>
                                        <p className="text-slate-800 font-bold text-sm md:text-base">{course.modules}</p>
                                    </div>
                                    <div>
                                        <div className="text-[10px] md:text-xs font-bold text-amber-600 uppercase tracking-widest mb-1">Degree</div>
                                        <p className="text-slate-800 font-bold text-sm md:text-base">{course.degree}</p>
                                    </div>
                                </div>
                                <div>
                                    <div className="text-[10px] md:text-xs font-bold text-amber-600 uppercase tracking-widest mb-1">Eligibility</div>
                                    <p className="text-slate-600 text-xs md:text-sm">{course.eligibility}</p>
                                </div>
                            </div>
                            <div className="mt-10 flex flex-col gap-4">
                                <Link to={course.path} className={`block text-center w-full ${course.color} hover:brightness-110 text-white font-black py-4 rounded-xl md:rounded-2xl transition-all transform hover:-translate-y-1 uppercase text-xs md:text-sm tracking-widest`}>
                                    Learn More
                                </Link>
                                <Link to="/contact" className={`block text-center w-full bg-slate-50 text-slate-900 border border-slate-200 font-black py-4 rounded-xl md:rounded-2xl transition-all transform hover:-translate-y-1 uppercase text-xs md:text-sm tracking-widest`}>
                                    Apply Now
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Specialized Programs */}
            <section className="py-12 md:py-24 bg-slate-900 text-white">
                <div className="max-w-[1600px] mx-auto px-6 md:px-12">
                    <h2 className="text-3xl md:text-5xl font-black tracking-tighter mb-12 md:mb-16">
                        Innovative <span className="text-amber-500 italic font-serif">Learning</span>
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
                        {features.map((feature, idx) => (
                            <div key={idx} className="bg-white/5 border border-white/10 p-8 md:p-10 rounded-3xl hover:bg-white/10 transition-all">
                                <div className="text-4xl md:text-5xl mb-6">{feature.icon}</div>
                                <h3 className="text-xl md:text-2xl font-black mb-4">{feature.title}</h3>
                                <p className="text-slate-400 text-sm md:text-base leading-relaxed font-medium">
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Info Footer */}
            <section className="py-10 md:py-16 max-w-[1600px] mx-auto px-6 md:px-12">
                <div className="bg-amber-100 rounded-3xl md:rounded-[48px] p-8 md:p-12 border border-amber-200">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
                        <div className="space-y-4">
                            <h3 className="text-2xl md:text-3xl font-black text-slate-900">Admission Process</h3>
                            <p className="text-slate-700 text-sm md:text-lg leading-relaxed">
                                Course Admission Form (PDF available on website) has to be downloaded, printed and filled-in. The form should be given to your local branch of ABTMM, which will send it to the central examination committee.
                            </p>
                        </div>
                        <div className="grid grid-cols-2 gap-4 md:gap-6">
                            <div className="bg-white p-6 rounded-2xl shadow-sm">
                                <div className="text-2xl md:text-3xl font-black text-amber-600 mb-1">50%</div>
                                <div className="text-[10px] md:text-xs font-bold text-slate-500 uppercase tracking-widest">Passing Marks</div>
                            </div>
                            <div className="bg-white p-6 rounded-2xl shadow-sm">
                                <div className="text-2xl md:text-3xl font-black text-amber-600 mb-1">92</div>
                                <div className="text-[10px] md:text-xs font-bold text-slate-500 uppercase tracking-widest">Study Centres</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ShikshaPariyojana;
