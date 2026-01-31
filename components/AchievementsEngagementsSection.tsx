import React, { useState } from 'react';
import { ACHIEVEMENTS, ONGOING_ACTIVITIES, UPCOMING_ACTIVITIES } from '../constants';
import { Link } from 'react-router-dom';

const AchievementsEngagementsSection = () => {
    const [activeTab, setActiveTab] = useState<'achievements' | 'ongoing' | 'upcoming'>('achievements');
    const [isTransitioning, setIsTransitioning] = useState(false);
    const scrollRef = React.useRef<HTMLDivElement>(null);

    const handleTabChange = (newTab: 'achievements' | 'ongoing' | 'upcoming') => {
        if (newTab === activeTab) return;

        setIsTransitioning(true);
        setTimeout(() => {
            setActiveTab(newTab);
            if (scrollRef.current) {
                scrollRef.current.scrollLeft = 0;
            }
            setTimeout(() => {
                setIsTransitioning(false);
            }, 50);
        }, 300);
    };

    const scroll = (direction: 'left' | 'right') => {
        if (scrollRef.current) {
            const scrollAmount = 600;
            scrollRef.current.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth'
            });
        }
    };

    const currentData = activeTab === 'achievements' ? ACHIEVEMENTS : activeTab === 'ongoing' ? ONGOING_ACTIVITIES : UPCOMING_ACTIVITIES;

    return (
        <section className="py-12 md:py-20 bg-white relative overflow-hidden">
            {/* Soft Ambient Lighting */}
            <div className="absolute top-0 left-1/4 w-[800px] h-[800px] bg-red-50 rounded-full blur-[150px] -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-1/4 w-[800px] h-[800px] bg-slate-50 rounded-full blur-[150px] translate-y-1/2"></div>

            <div className="max-w-[1600px] mx-auto px-4 sm:px-6 md:px-12 relative z-10">
                {/* Header content */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 md:mb-10 gap-6 md:gap-8">
                    <div className={`max-w-2xl transition-all duration-500 ${isTransitioning ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
                        <span className="text-red-600 font-black tracking-[0.2em] md:tracking-[0.3em] text-[9px] md:text-[11px] uppercase mb-3 md:mb-4 block">
                            {activeTab === 'achievements' ? 'Legacy of Excellence' : activeTab === 'ongoing' ? 'Active Initiatives' : 'Coming Soon'}
                        </span>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 tracking-tighter leading-tight uppercase">
                            {activeTab === 'achievements' ? (
                                <>
                                    Achievements <br />
                                    <span className="text-red-600 italic font-serif lowercase">&amp; Milestones</span>
                                </>
                            ) : activeTab === 'ongoing' ? (
                                <>
                                    Current <br />
                                    <span className="text-red-600 italic font-serif lowercase">Engagements</span>
                                </>
                            ) : (
                                <>
                                    Upcoming <br />
                                    <span className="text-red-600 italic font-serif lowercase">Initiatives</span>
                                </>
                            )}
                        </h2>
                    </div>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-6 w-full sm:w-auto">
                        {/* Tab Switcher */}
                        <div className="flex bg-slate-50 p-1 sm:p-1.5 rounded-2xl sm:rounded-3xl border border-slate-100 shadow-inner w-full sm:w-auto">
                            <button
                                onClick={() => handleTabChange('achievements')}
                                className={`flex-1 sm:flex-none px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl text-[9px] sm:text-[10px] md:text-[11px] font-black uppercase tracking-wider sm:tracking-widest transition-all duration-500 ${activeTab === 'achievements'
                                        ? 'bg-red-600 text-white shadow-xl shadow-red-200'
                                        : 'text-slate-400 hover:text-slate-600'
                                    }`}
                            >
                                Past
                            </button>
                            <button
                                onClick={() => handleTabChange('ongoing')}
                                className={`flex-1 sm:flex-none px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl text-[9px] sm:text-[10px] md:text-[11px] font-black uppercase tracking-wider sm:tracking-widest transition-all duration-500 ${activeTab === 'ongoing'
                                        ? 'bg-red-600 text-white shadow-xl shadow-red-200'
                                        : 'text-slate-400 hover:text-slate-600'
                                    }`}
                            >
                                Current
                            </button>
                            <button
                                onClick={() => handleTabChange('upcoming')}
                                className={`flex-1 sm:flex-none px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl text-[9px] sm:text-[10px] md:text-[11px] font-black uppercase tracking-wider sm:tracking-widest transition-all duration-500 ${activeTab === 'upcoming'
                                        ? 'bg-red-600 text-white shadow-xl shadow-red-200'
                                        : 'text-slate-400 hover:text-slate-600'
                                    }`}
                            >
                                Upcoming
                            </button>
                        </div>

                        {/* Navigation Controls */}
                        <div className="hidden md:flex items-center gap-3">
                            <button
                                onClick={() => scroll('left')}
                                className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center bg-white hover:bg-red-600 hover:border-red-600 hover:text-white transition-all duration-500 shadow-lg hover:shadow-red-200 group"
                                aria-label="Previous"
                            >
                                <svg className="w-5 h-5 transform group-hover:-translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
                                </svg>
                            </button>
                            <button
                                onClick={() => scroll('right')}
                                className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center bg-white hover:bg-red-600 hover:border-red-600 hover:text-white transition-all duration-500 shadow-lg hover:shadow-red-200 group"
                                aria-label="Next"
                            >
                                <svg className="w-5 h-5 transform group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Carousel Container */}
                <div
                    ref={scrollRef}
                    className={`flex overflow-x-auto pb-12 gap-6 md:gap-8 scroll-hide snap-x snap-mandatory -mx-6 px-6 md:mx-0 md:px-0 scroll-smooth transition-opacity duration-500 ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}
                >
                    {currentData.map((item, idx) => (
                        <div
                            key={item.id}
                            className={`w-[300px] sm:w-[380px] md:w-[420px] flex-shrink-0 snap-center transition-all duration-700 ${isTransitioning ? 'opacity-0 translate-y-8' : 'opacity-100 translate-y-0'
                                }`}
                            style={{
                                transitionDelay: isTransitioning ? '0ms' : `${idx * 100}ms`
                            }}
                        >
                            <Link to={item.path} className="block group">
                                <div className="relative aspect-[16/11] rounded-[32px] md:rounded-[40px] overflow-hidden bg-white border border-slate-100 shadow-xl transition-all duration-700 group-hover:shadow-2xl group-hover:border-red-600/30 group-hover:-translate-y-2">
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

                                    {/* Badge for category */}
                                    <div className="absolute top-4 right-4 z-10">
                                        <span className={`px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-wider backdrop-blur-md border ${activeTab === 'achievements'
                                            ? 'bg-amber-500/90 text-white border-amber-400/50'
                                            : activeTab === 'ongoing'
                                                ? 'bg-green-500/90 text-white border-green-400/50'
                                                : 'bg-blue-500/90 text-white border-blue-400/50'
                                            }`}>
                                            {activeTab === 'achievements' ? 'Achievement' : activeTab === 'ongoing' ? 'Ongoing' : 'Upcoming'}
                                        </span>
                                    </div>
                                </div>

                                <div className="mt-6 px-2">
                                    {/* Date for upcoming activities */}
                                    {'date' in item && item.date && (
                                        <div className="flex items-center gap-2 mb-3">
                                            <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                            </svg>
                                            <span className="text-blue-600 font-bold text-xs uppercase tracking-wider">{item.date}</span>
                                        </div>
                                    )}
                                    {/* Impact for achievements */}
                                    {'impact' in item && item.impact && (
                                        <div className="flex items-center gap-3 mb-3">
                                            <span className="text-red-600 font-extrabold text-[10px] uppercase tracking-[0.2em]">{item.impact}</span>
                                            <div className="h-px flex-1 bg-gradient-to-r from-red-600/50 to-transparent"></div>
                                        </div>
                                    )}
                                    <h3 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight group-hover:text-red-600 transition-colors duration-300 mb-3 leading-tight">
                                        {item.title}
                                    </h3>
                                    <p className="text-sm text-slate-600 leading-relaxed line-clamp-2 group-hover:text-slate-700 transition-colors">
                                        {item.description}
                                    </p>

                                    {/* Hover Arrow */}
                                    <div className="mt-4 flex items-center gap-2 text-red-600 opacity-0 group-hover:opacity-100 transform translate-x-0 group-hover:translate-x-2 transition-all duration-500">
                                        <span className="text-xs font-black uppercase tracking-wider">Explore</span>
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                        </svg>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>

                {/* View All Link */}
                <div className="mt-8 flex justify-center">
                    <Link
                        to={activeTab === 'achievements' ? '/achievements' : '/activities'}
                        className="inline-flex items-center gap-3 px-8 py-4 bg-slate-50 hover:bg-red-600 text-slate-700 hover:text-white rounded-full font-black uppercase text-[11px] tracking-widest transition-all duration-500 border border-slate-200 hover:border-red-600 shadow-lg hover:shadow-red-200 group"
                    >
                        View All {activeTab === 'achievements' ? 'Achievements' : 'Activities'}
                        <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </Link>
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

export default AchievementsEngagementsSection;
