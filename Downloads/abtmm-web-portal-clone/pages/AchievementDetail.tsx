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

            <section className="relative h-[40vh] sm:h-[60vh] overflow-hidden">
                <img src={achievement.image} alt={achievement.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
                <div className="absolute bottom-8 md:bottom-16 left-0 right-0">
                    <div className="max-w-7xl mx-auto px-6 md:px-12">
                        <span className="px-4 md:px-5 py-1.5 md:py-2 bg-red-600 text-white text-[9px] md:text-[10px] font-black uppercase tracking-widest rounded-full mb-4 md:mb-6 inline-block">
                            {achievement.impact}
                        </span>
                        <h1 className="text-3xl sm:text-5xl md:text-7xl font-black text-white tracking-tighter leading-tight drop-shadow-2xl">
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

            <section className="py-12 md:py-24 max-w-4xl mx-auto px-6">
                <div className="prose prose-lg md:prose-xl prose-slate max-w-none">
                    <p className="text-xl md:text-2xl font-medium text-slate-900 leading-relaxed mb-8 md:mb-12 border-l-4 border-red-600 pl-6 md:pl-8 italic">
                        {achievement.description}
                    </p>

                    <div className="space-y-6 md:space-y-8 text-base md:text-lg text-slate-600 leading-relaxed">
                        <p>This achievement represents a significant milestone in Akhil Bhartiya Terapanth Mahila Mandal's mission of spiritual upliftment and social progress.</p>
                        <p>Under the guidance of the national leadership and with the support of thousands of dedicated members, this initiative showcased the power of collective action and disciplined service. Whether it was a spiritual gathering or a social welfare drive, the core focus remained on building a stronger community and fostering values rooted in the Terapanth tradition.</p>
                    </div>

                    <div className="mt-12 md:mt-20 p-8 md:p-12 bg-slate-50 rounded-[32px] md:rounded-[48px] border border-slate-100 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 md:gap-8">
                        <div>
                            <h4 className="text-[10px] md:text-sm font-black text-red-600 uppercase tracking-widest mb-1 md:mb-2">Impact Highlight</h4>
                            <p className="text-2xl md:text-3xl font-black text-slate-900">{achievement.impact}</p>
                        </div>
                        {achievement.date && (
                            <div>
                                <h4 className="text-[10px] md:text-sm font-black text-red-600 uppercase tracking-widest mb-1 md:mb-2">Event Date</h4>
                                <p className="text-2xl md:text-3xl font-black text-slate-900">{achievement.date}</p>
                            </div>
                        )}
                        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                            {achievement.pdfUrl && (
                                <a
                                    href={achievement.pdfUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="bg-slate-900 text-white font-black px-8 md:px-10 py-4 md:py-5 rounded-2xl hover:bg-slate-800 transition-all uppercase text-[12px] md:text-sm tracking-widest text-center flex items-center justify-center gap-2"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                                    View Document
                                </a>
                            )}
                            <Link to="/contact" className="bg-red-600 text-white font-black px-8 md:px-10 py-4 md:py-5 rounded-2xl hover:bg-red-700 transition-all uppercase text-[12px] md:text-sm tracking-widest text-center">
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
