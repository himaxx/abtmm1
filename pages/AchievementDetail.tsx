import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ACHIEVEMENTS } from '../constants';

const AchievementDetail = () => {
    const { id } = useParams();
    const achievement = ACHIEVEMENTS.find(a => a.id === id);
    const [selectedImage, setSelectedImage] = React.useState<string | null>(null);

    if (!achievement) {
        return (
            <div className="pt-32 text-center min-h-screen">
                <h1 className="text-4xl font-black mb-4">Achievement Not Found</h1>
                <Link to="/achievements" className="text-red-600 font-bold uppercase tracking-widest">Back to Achievements</Link>
            </div>
        );
    }

    return (
        <div className="bg-white min-h-screen">
            {/* Lightbox Modal */}
            {selectedImage && (
                <div
                    className="fixed inset-0 z-[100] bg-slate-950/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-12 animate-fade-in"
                    onClick={() => setSelectedImage(null)}
                >
                    <button className="absolute top-6 right-6 md:top-10 md:right-10 text-white/50 hover:text-white transition-colors z-[110]">
                        <svg className="w-8 h-8 md:w-12 md:h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                    <div className="relative max-w-7xl w-full h-full flex items-center justify-center">
                        <img
                            src={selectedImage}
                            alt="Full View"
                            className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl animate-zoom-in"
                        />
                    </div>
                </div>
            )}

            <section className="relative h-[50vh] sm:h-[70vh] overflow-hidden group">
                <img src={achievement.image} alt={achievement.title} className="w-full h-full object-cover transition-transform duration-[3000ms] group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-8 md:p-20">
                    <div className="max-w-7xl mx-auto">
                        <div className="flex flex-wrap items-center gap-4 mb-6 md:mb-8 animate-fade-in-up">
                            <span className="px-5 py-2 bg-red-600 text-white text-[10px] md:text-[12px] font-black uppercase tracking-[0.2em] rounded-full shadow-xl shadow-red-900/40">
                                {achievement.impact}
                            </span>
                            <span className="px-5 py-2 bg-white/10 backdrop-blur-md border border-white/20 text-white text-[10px] md:text-[12px] font-black uppercase tracking-[0.2em] rounded-full">
                                {achievement.date}
                            </span>
                        </div>
                        <h1 className="text-4xl sm:text-6xl md:text-8xl font-black text-white tracking-tighter leading-[0.9] drop-shadow-2xl max-w-5xl group-hover:tracking-tight transition-all duration-700">
                            {achievement.pdfUrl ? (
                                <a href={achievement.pdfUrl} target="_blank" rel="noopener noreferrer" className="hover:text-red-500 transition-colors">
                                    {achievement.title}
                                </a>
                            ) : (
                                achievement.title
                            )}
                        </h1>
                    </div>
                </div>
            </section>

            <section className="py-12 md:py-24 max-w-5xl mx-auto px-6 relative">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }}></div>

                <div className="prose prose-lg md:prose-xl prose-slate max-w-none relative z-10">
                    <p className="text-xl md:text-2xl font-medium text-slate-900 leading-relaxed mb-8 md:mb-12 border-l-4 border-red-600 pl-6 md:pl-8 italic">
                        {achievement.description}
                    </p>

                    <div className="space-y-6 md:space-y-8 text-base md:text-lg text-slate-600 leading-relaxed">
                        {achievement.content ? (
                            achievement.content.map((para, i) => (
                                <div key={i} className={para.includes('defining highlight') ? 'bg-red-50 border-l-4 border-red-600 p-8 my-10 rounded-r-3xl' : ''}>
                                    <p className={para.includes('defining highlight') ? 'text-xl md:text-2xl font-black text-slate-900 leading-relaxed italic' : ''}>
                                        {para}
                                    </p>
                                    {para.includes('defining highlight') && (
                                        <div className="flex items-center gap-3 mt-4">
                                            <div className="w-12 h-px bg-red-600"></div>
                                            <span className="text-red-600 font-black uppercase tracking-[0.2em] text-[10px]">Historic Moment</span>
                                        </div>
                                    )}
                                </div>
                            ))
                        ) : (
                            <>
                                <p>This achievement represents a significant milestone in Akhil Bhartiya Terapanth Mahila Mandal's mission of spiritual upliftment and social progress.</p>
                                <p>Under the guidance of the national leadership and with the support of thousands of dedicated members, this initiative showcased the power of collective action and disciplined service. The core focus remained on building a stronger community and fostering values rooted in the Terapanth tradition.</p>
                            </>
                        )}
                    </div>

                    {achievement.stats && (
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8 my-16 md:my-24">
                            {achievement.stats.map((stat, i) => (
                                <div key={i} className="bg-slate-50 border border-slate-100 p-6 md:p-8 rounded-[32px] hover:shadow-xl transition-all duration-500 group">
                                    <div className="text-3xl md:text-4xl mb-4 transform group-hover:scale-110 transition-transform">{stat.icon}</div>
                                    <div className="text-2xl md:text-3xl font-black text-slate-900 mb-1 tracking-tighter">{stat.value}</div>
                                    <div className="text-[10px] md:text-xs font-black text-red-600 uppercase tracking-widest">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    )}

                    <div className="mt-12 md:mt-20 p-8 md:p-12 bg-red-600 rounded-[32px] md:rounded-[48px] shadow-2xl shadow-red-900/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 md:gap-8 overflow-hidden relative group">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
                        <div className="relative z-10">
                            <h4 className="text-[10px] md:text-sm font-black text-white/70 uppercase tracking-widest mb-1 md:mb-2">Impact Highlight</h4>
                            <p className="text-3xl md:text-4xl font-black text-white tracking-tighter">{achievement.impact}</p>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto relative z-10">
                            {achievement.pdfUrl && (
                                <a
                                    href={achievement.pdfUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="bg-white text-red-600 font-black px-8 md:px-10 py-4 md:py-5 rounded-2xl hover:bg-slate-50 transition-all uppercase text-[12px] md:text-sm tracking-widest text-center flex items-center justify-center gap-2"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                                    View Document
                                </a>
                            )}
                            <Link to="/contact" className="bg-slate-950 text-white font-black px-8 md:px-10 py-4 md:py-5 rounded-2xl hover:bg-slate-900 transition-all uppercase text-[12px] md:text-sm tracking-widest text-center group-hover:scale-105 duration-300">
                                Partner with us
                            </Link>
                        </div>
                    </div>

                    {achievement.gallery && achievement.gallery.length > 0 && (
                        <div className="mt-24 md:mt-32">
                            <div className="flex items-center justify-between mb-10 md:mb-16">
                                <h3 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tighter">
                                    Event <span className="text-red-600 italic font-serif">Gallery</span>
                                </h3>
                                <div className="hidden md:flex space-x-2">
                                    <div className="w-2 h-2 rounded-full bg-red-600"></div>
                                    <div className="w-2 h-2 rounded-full bg-slate-200"></div>
                                    <div className="w-2 h-2 rounded-full bg-slate-200"></div>
                                </div>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
                                {achievement.gallery.map((img, index) => (
                                    <div
                                        key={index}
                                        className="relative group aspect-[4/5] bg-slate-100 rounded-[32px] md:rounded-[40px] overflow-hidden cursor-pointer shadow-xl hover:shadow-2xl transition-all duration-700 hover:-translate-y-2 border border-slate-100"
                                        onClick={() => setSelectedImage(img)}
                                    >
                                        <img
                                            src={img}
                                            alt={`Gallery ${index + 1}`}
                                            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end p-8">
                                            <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                                <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-white border border-white/30 mb-4">
                                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
                                                </div>
                                                <p className="text-white font-black uppercase tracking-widest text-[10px]">View Full Image</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                <div className="mt-24 pt-24 border-t border-slate-100">
                    <Link to="/achievements" className="flex items-center gap-4 text-slate-400 hover:text-red-600 transition-colors group">
                        <svg className="w-6 h-6 transform group-hover:-translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        <span className="text-sm font-black uppercase tracking-widest">Back to all achievements</span>
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default AchievementDetail;
