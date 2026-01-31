
import React from 'react';
import { Link } from 'react-router-dom';

const TattvaGyan: React.FC = () => {
    return (
        <div className="bg-white min-h-screen">
            {/* Academic Hero Section */}
            <div className="relative pt-24 md:pt-44 pb-20 md:pb-32 bg-amber-50/50 overflow-hidden">
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-center">
                        <div className="animate-fade-in-left">
                            <nav className="flex items-center space-x-2 text-slate-400 text-[10px] md:text-xs font-black tracking-widest uppercase mb-12">
                                <Link to="/" className="hover:text-amber-600 transition-colors">Home</Link>
                                <span>/</span>
                                <Link to="/activities/shiksha" className="hover:text-amber-600 transition-colors">Shiksha Pariyojana</Link>
                                <span>/</span>
                                <span className="text-amber-600">Tattva Gyan</span>
                            </nav>
                            <h1 className="text-6xl md:text-[10rem] font-black text-slate-900 tracking-tighter leading-[0.85] mb-12">
                                Tattva <br />
                                <span className="text-amber-600 italic font-serif">Gyan</span>
                            </h1>
                            <div className="flex items-center gap-6 mb-12">
                                <div className="px-6 py-2 bg-amber-600 text-white rounded-full text-xs font-black uppercase tracking-widest shadow-xl">6 Year Course</div>
                                <div className="text-amber-600 text-xs font-black uppercase tracking-widest">Tattva Pracheta Degree</div>
                            </div>
                            <p className="text-xl md:text-3xl text-slate-600 font-medium leading-relaxed mb-16 max-w-xl">
                                To enhance and imbibe in-depth knowledge of Jainism through ancient literatures and various books/publications.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <button className="bg-amber-600 hover:bg-slate-900 text-white font-black px-12 py-6 rounded-2xl shadow-xl transition-all transform hover:-translate-y-1 uppercase text-xs tracking-widest">
                                    Apply for Admission
                                </button>
                                <button className="bg-white hover:bg-amber-50 text-slate-900 font-black px-12 py-6 rounded-2xl border-2 border-amber-100 transition-all uppercase text-xs tracking-widest">
                                    Course Syllabus
                                </button>
                            </div>
                        </div>
                        <div className="relative animate-fade-in-right">
                            <div className="relative aspect-square">
                                <div className="absolute inset-0 bg-amber-200 rounded-full blur-[100px] opacity-30"></div>
                                <div className="relative bg-white p-4 rounded-[60px] shadow-3xl border border-amber-100">
                                    <img
                                        src="/activities/tattva_gyan.png"
                                        className="w-full h-full object-cover rounded-[50px]"
                                        alt="Tattva Gyan"
                                        onError={(e) => {
                                            const target = e.target as HTMLImageElement;
                                            target.src = 'https://images.unsplash.com/photo-1532012197367-9b597de7d3d2?auto=format&fit=crop&q=80&w=800';
                                        }}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Curriculum Structure */}
            <section className="py-24 md:py-40 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
                        <div className="space-y-12">
                            <h2 className="text-4xl md:text-7xl font-black text-slate-900 tracking-tighter leading-tight">
                                Academic <br /> <span className="text-amber-600 italic font-serif">Structure</span>
                            </h2>
                            <p className="text-slate-500 text-lg md:text-xl font-medium leading-relaxed italic">
                                "The first year acts as a foundation. Students are promoted annually based on their rigorous examination results, leading to the prestigious Tattva Pracheta title."
                            </p>
                            <div className="bg-amber-50 p-12 rounded-[50px] border border-amber-100">
                                <div className="grid grid-cols-2 gap-10">
                                    <div>
                                        <p className="text-amber-600 text-4xl font-black mb-2">06</p>
                                        <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Modules (1/year)</p>
                                    </div>
                                    <div>
                                        <p className="text-amber-600 text-4xl font-black mb-2">92</p>
                                        <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Study Centers</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="bg-slate-900 text-white p-12 md:p-20 rounded-[80px] space-y-10 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-amber-600/10 rounded-full blur-[80px]"></div>
                            <h3 className="text-3xl font-black uppercase tracking-widest text-amber-500 italic">Requirements</h3>
                            <div className="space-y-8">
                                {[
                                    { title: "Eligibility", desc: "Any person willing to learn Terapanth and Jainology can appear." },
                                    { title: "Passing Criteria", desc: "Minimum 50% marks required in the final annual examination." },
                                    { title: "Resources", desc: "ABTMM provides specialized course books and pictorial videos." }
                                ].map((item, i) => (
                                    <div key={i} className="flex gap-8 group">
                                        <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center font-black text-amber-500 group-hover:bg-amber-600 group-hover:text-white transition-all">
                                            {i + 1}
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-bold mb-2 uppercase tracking-tight">{item.title}</h4>
                                            <p className="text-slate-400 font-medium">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Newsletter/Action CTA */}
            <section className="py-24 md:py-40 bg-amber-600 text-white text-center">
                <div className="max-w-4xl mx-auto px-6">
                    <h2 className="text-4xl md:text-8xl font-black mb-12 tracking-tighter leading-none">Begin Your <br /><span className="italic font-serif">Spiritual Study</span></h2>
                    <p className="text-amber-100 text-xl md:text-3xl font-medium mb-16 max-w-3xl mx-auto leading-relaxed">
                        Download the Admission Form today and submit it to your nearest ABTMM branch to enroll in the upcoming academic session.
                    </p>
                    <Link to="/contact" className="bg-slate-900 text-white font-black px-16 py-7 md:py-9 rounded-full hover:bg-white hover:text-amber-600 transition-all transform hover:-translate-y-3 uppercase text-sm md:text-xl tracking-[0.3em] inline-block shadow-3xl">
                        Admission Inquiry
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default TattvaGyan;
