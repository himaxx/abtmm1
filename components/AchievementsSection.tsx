import React from 'react';
import { ACHIEVEMENTS } from '../constants';
import { Link } from 'react-router-dom';

const AchievementsSection = () => {
    return (
        <section className="bg-slate-950 py-16 md:py-32 overflow-hidden relative">
            {/* Ambient background elements */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-600/10 rounded-full blur-[120px] -mr-64 -mt-64"></div>
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-red-600/5 rounded-full blur-[120px] -ml-64 -mb-64"></div>

            <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
                {/* Header content */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-16 gap-6 md:gap-8">
                    <div className="max-w-2xl animate-fade-in-up">
                        <span className="text-red-500 font-black tracking-[0.3em] text-[10px] md:text-[11px] uppercase mb-3 md:mb-4 block">Legacy of Excellence</span>
                        <h2 className="text-3xl sm:text-4xl md:text-6xl font-black text-white tracking-tighter leading-tight">
                            Past Achievements <br />
                            <span className="text-red-600 italic font-serif">& Milestones</span>
                        </h2>
                    </div>
                    <Link to="/achievements" className="text-white/60 hover:text-white transition-colors flex items-center gap-2 font-bold uppercase text-[11px] md:text-[12px] tracking-widest group">
                        View All Achievements
                        <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </Link>
                </div>

                {/* Categories scrollable container */}
                <div className="flex overflow-x-auto pb-12 gap-6 md:gap-8 scroll-hide snap-x snap-mandatory -mx-6 px-6 md:mx-0 md:px-0">
                    {ACHIEVEMENTS.map((item, idx) => (
                        <div key={item.id} className="min-w-[300px] sm:min-w-[400px] md:min-w-[500px] snap-center">
                            <Link to={item.path} className="block group">
                                {/* Image Container - Now crystal clear */}
                                <div className="relative aspect-video rounded-[32px] md:rounded-[48px] overflow-hidden bg-slate-900 border border-white/10 shadow-3xl transition-all duration-700 md:group-hover:-translate-y-2 group-hover:border-red-600/50">
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="absolute inset-0 w-full h-full object-cover opacity-100 transition-transform duration-1000 group-hover:scale-110"
                                    />
                                    {/* Subtle vignette for depth only at edges */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 to-transparent"></div>
                                </div>

                                {/* Content moved below image for best visibility */}
                                <div className="mt-8 px-4">
                                    <div className="flex items-center gap-4 mb-3">
                                        <span className="text-red-500 font-black text-[10px] md:text-[11px] uppercase tracking-[0.2em]">
                                            {item.impact}
                                        </span>
                                        <div className="h-px flex-grow bg-white/10"></div>
                                    </div>

                                    <h3 className="text-2xl md:text-3xl font-black text-white mb-2 tracking-tighter group-hover:text-red-500 transition-all duration-500">
                                        {item.title}
                                    </h3>

                                    <div className="flex items-center gap-4">
                                        <div className="flex items-center gap-2 text-white/30 text-[10px] uppercase font-black tracking-widest group-hover:text-white transition-colors">
                                            View Project
                                            <svg className="w-3 h-3 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                            </svg>
                                        </div>
                                        {item.pdfUrl && (
                                            <div className="flex items-center gap-2 text-red-500 text-[10px] uppercase font-black tracking-widest">
                                                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                                                </svg>
                                                PDF Attachment
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>

            {/* Utility styles for hiding scrollbar */}
            <style dangerouslySetInnerHTML={{
                __html: `
        .scroll-hide::-webkit-scrollbar { display: none; }
        .scroll-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />
        </section>
    );
};

export default AchievementsSection;
