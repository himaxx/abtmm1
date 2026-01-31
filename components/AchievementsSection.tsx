import React from 'react';
import { ACHIEVEMENTS } from '../constants';
import { Link } from 'react-router-dom';

const AchievementsSection = () => {
    const scrollRef = React.useRef<HTMLDivElement>(null);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollRef.current) {
            const scrollAmount = 600;
            scrollRef.current.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth'
            });
        }
    };

    return (
        <section className="bg-white py-12 md:py-16 overflow-hidden relative">
            {/* Soft Ambient Lighting */}
            <div className="absolute top-0 left-1/4 w-[800px] h-[800px] bg-red-50 rounded-full blur-[150px] -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-1/4 w-[800px] h-[800px] bg-slate-50 rounded-full blur-[150px] translate-y-1/2"></div>

            <div className="max-w-[1600px] mx-auto px-6 md:px-12 relative z-10">
                {/* Header content */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 md:mb-10 gap-6">
                    <div className="max-w-2xl">
                        <span className="text-red-600 font-black tracking-[0.3em] text-[10px] md:text-[11px] uppercase mb-3 block">Legacy of Excellence</span>
                        <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tighter leading-tight">
                            Past Achievements <br />
                            <span className="text-red-600 italic font-serif">& Milestones</span>
                        </h2>
                    </div>

                    <div className="flex items-center gap-6">
                        {/* Navigation Controls */}
                        <div className="hidden md:flex items-center gap-3">
                            <button
                                onClick={() => scroll('left')}
                                className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center hover:bg-red-600 hover:border-red-600 hover:text-white transition-all duration-300"
                                aria-label="Previous"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
                                </svg>
                            </button>
                            <button
                                onClick={() => scroll('right')}
                                className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center hover:bg-red-600 hover:border-red-600 hover:text-white transition-all duration-300"
                                aria-label="Next"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                                </svg>
                            </button>
                        </div>
                        <div className="h-10 w-px bg-slate-200 hidden md:block mx-2"></div>
                        <Link to="/achievements" className="text-slate-400 hover:text-red-600 transition-colors flex items-center gap-2 font-bold uppercase text-[11px] tracking-widest group">
                            View All
                            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </Link>
                    </div>
                </div>

                <div
                    ref={scrollRef}
                    className="flex overflow-x-auto pb-8 gap-6 md:gap-8 scroll-hide snap-x snap-mandatory -mx-6 px-6 md:mx-0 md:px-0 scroll-smooth"
                >
                    {ACHIEVEMENTS.map((item, idx) => (
                        <div key={item.id} className="w-[300px] sm:w-[380px] md:w-[420px] flex-shrink-0 snap-center">
                            <Link to={item.path} className="block group">
                                <div className="relative aspect-[16/11] rounded-[32px] md:rounded-[40px] overflow-hidden bg-white border border-slate-100 shadow-xl transition-all duration-700 group-hover:border-red-600/30">
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
                                </div>

                                <div className="mt-6 px-4">
                                    <div className="flex items-center gap-3 mb-2">
                                        <span className="text-red-600 font-extrabold text-[10px] uppercase tracking-[0.2em]">{item.impact}</span>
                                        <div className="h-px w-8 bg-slate-200"></div>
                                    </div>
                                    <h3 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight group-hover:text-red-600 transition-colors duration-300">
                                        {item.title}
                                    </h3>
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
        .scroll-hide::-webkit-scrollbar { display: none; }
        .scroll-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />
        </section>
    );
};

export default AchievementsSection;
