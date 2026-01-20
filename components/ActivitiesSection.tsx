import React, { useState } from 'react';
import { ONGOING_ACTIVITIES, UPCOMING_ACTIVITIES } from '../constants';
import { Link } from 'react-router-dom';

const ActivitiesSection = () => {
    const [activeTab, setActiveTab] = useState<'ongoing' | 'upcoming'>('ongoing');
    const scrollRef = React.useRef<HTMLDivElement>(null);

    const currentActivities = (activeTab === 'ongoing' ? ONGOING_ACTIVITIES : UPCOMING_ACTIVITIES)
        .filter(activity => !['adarsh-parivar', 'saksham-naari', 'shiksha'].includes(activity.id));

    const scroll = (direction: 'left' | 'right') => {
        if (scrollRef.current) {
            const scrollAmount = 500;
            scrollRef.current.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth'
            });
        }
    };

    return (
        <section className="py-12 md:py-16 bg-slate-50 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

            <div className="max-w-[1600px] mx-auto px-6 md:px-12 relative z-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-12 gap-8">
                    <div className="max-w-2xl">
                        <span className="text-red-600 font-black tracking-[0.3em] text-[10px] md:text-[11px] uppercase mb-4 block">Action & Engagement</span>
                        <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tighter leading-tight">
                            Current <br />
                            <span className="text-red-600 italic font-serif">Engagements</span>
                        </h2>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center gap-6">
                        {/* Tab Switcher */}
                        <div className="flex bg-white p-1.5 rounded-2xl shadow-lg border border-slate-100">
                            <button
                                onClick={() => setActiveTab('ongoing')}
                                className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'ongoing' ? 'bg-red-600 text-white shadow-lg shadow-red-200' : 'text-slate-400 hover:text-slate-600'}`}
                            >
                                Ongoing
                            </button>
                            <button
                                onClick={() => setActiveTab('upcoming')}
                                className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'upcoming' ? 'bg-red-600 text-white shadow-lg shadow-red-200' : 'text-slate-400 hover:text-slate-600'}`}
                            >
                                Upcoming
                            </button>
                        </div>

                        {/* Navigation Controls */}
                        <div className="hidden md:flex items-center gap-3">
                            <button
                                onClick={() => scroll('left')}
                                className="w-11 h-11 rounded-full border border-slate-200 flex items-center justify-center bg-white hover:bg-red-600 hover:border-red-600 hover:text-white transition-all duration-300"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
                                </svg>
                            </button>
                            <button
                                onClick={() => scroll('right')}
                                className="w-11 h-11 rounded-full border border-slate-200 flex items-center justify-center bg-white hover:bg-red-600 hover:border-red-600 hover:text-white transition-all duration-300"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

                <div
                    ref={scrollRef}
                    className="flex overflow-x-auto pb-8 gap-6 md:gap-8 scroll-hide snap-x snap-mandatory -mx-6 px-6 md:mx-0 md:px-0 scroll-smooth"
                >
                    {currentActivities.map((activity, idx) => (
                        <div
                            key={activity.id}
                            className="w-[300px] sm:w-[380px] md:w-[420px] flex-shrink-0 snap-center group bg-white rounded-[40px] overflow-hidden border border-slate-100 shadow-xl transition-all duration-500 hover:-translate-y-2"
                        >
                            <div className="aspect-[16/11] overflow-hidden relative bg-slate-50 flex items-center justify-center">
                                <img
                                    src={activity.image}
                                    alt={activity.title}
                                    className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>

                                {'date' in activity ? (
                                    <div className="absolute top-6 right-6 bg-red-600 text-white px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest shadow-lg">
                                        {activity.date as string}
                                    </div>
                                ) : (
                                    <div className="absolute top-6 right-6 bg-black text-white px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest">
                                        Active
                                    </div>
                                )}
                            </div>

                            <div className="p-8">
                                <h3 className="text-xl md:text-2xl font-black text-slate-900 mb-3 tracking-tight group-hover:text-red-600 transition-colors">
                                    {activity.title}
                                </h3>
                                <p className="text-slate-500 text-sm font-medium leading-relaxed mb-8 line-clamp-2">
                                    {activity.description}
                                </p>

                                <Link
                                    to={activity.path}
                                    className="flex items-center gap-3 text-red-600 text-[10px] font-black uppercase tracking-[0.2em] group/link"
                                >
                                    Learn More
                                    <div className="w-8 h-px bg-red-600 group-hover/link:w-12 transition-all"></div>
                                </Link>
                            </div>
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

export default ActivitiesSection;
