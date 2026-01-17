import React, { useState } from 'react';
import { ONGOING_ACTIVITIES, UPCOMING_ACTIVITIES } from '../constants';
import { Link } from 'react-router-dom';

const ActivitiesSection = () => {
    const [activeTab, setActiveTab] = useState<'ongoing' | 'upcoming'>('ongoing');

    const currentActivities = activeTab === 'ongoing' ? ONGOING_ACTIVITIES : UPCOMING_ACTIVITIES;

    return (
        <section className="py-20 md:py-32 bg-slate-50 relative overflow-hidden">
            {/* Background Accents */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

            <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-20 gap-8">
                    <div className="max-w-2xl animate-fade-in-up">
                        <span className="text-red-600 font-black tracking-[0.3em] text-[10px] md:text-[11px] uppercase mb-4 block">Action & Engagement</span>
                        <h2 className="text-3xl sm:text-4xl md:text-6xl font-black text-slate-900 tracking-tighter leading-tight">
                            Current <br />
                            <span className="text-red-600 italic font-serif">Engagements</span>
                        </h2>
                    </div>

                    {/* Tab Switcher */}
                    <div className="flex bg-white p-1.5 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 self-start">
                        <button
                            onClick={() => setActiveTab('ongoing')}
                            className={`px-6 md:px-8 py-3 rounded-xl text-[11px] md:text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'ongoing' ? 'bg-red-600 text-white shadow-lg shadow-red-200' : 'text-slate-400 hover:text-slate-600'}`}
                        >
                            Ongoing
                        </button>
                        <button
                            onClick={() => setActiveTab('upcoming')}
                            className={`px-6 md:px-8 py-3 rounded-xl text-[11px] md:text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'upcoming' ? 'bg-red-600 text-white shadow-lg shadow-red-200' : 'text-slate-400 hover:text-slate-600'}`}
                        >
                            Upcoming
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
                    {currentActivities.map((activity, idx) => (
                        <div
                            key={activity.id}
                            className="group bg-white rounded-[32px] overflow-hidden border border-slate-100 shadow-xl shadow-slate-200/40 hover:shadow-2xl hover:shadow-red-200/30 transition-all duration-500 hover:-translate-y-2 animate-fade-in-up"
                            style={{ animationDelay: `${idx * 100}ms` }}
                        >
                            <div className="aspect-[4/3] overflow-hidden relative bg-slate-50 p-6 flex items-center justify-center">
                                <img
                                    src={activity.image}
                                    alt={activity.title}
                                    className="max-w-full max-h-full object-contain transition-transform duration-1000 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>

                                {'date' in activity ? (
                                    <div className="absolute top-4 right-4 bg-red-600 text-white px-4 py-1.5 rounded-full text-[9px] md:text-[10px] font-black uppercase tracking-widest shadow-xl transform group-hover:scale-110 transition-transform duration-500">
                                        {activity.date as string}
                                    </div>
                                ) : (
                                    <div className="absolute top-4 right-4 bg-slate-900/40 backdrop-blur-md text-white px-4 py-1.5 rounded-full text-[9px] md:text-[10px] font-black uppercase tracking-widest border border-white/10">
                                        Active Now
                                    </div>
                                )}
                            </div>

                            <div className="p-8">
                                <h3 className="text-xl md:text-2xl font-black text-slate-900 mb-4 tracking-tight group-hover:text-red-600 transition-colors line-clamp-1">
                                    {activity.title}
                                </h3>
                                <p className="text-slate-500 text-[14px] md:text-base font-medium leading-relaxed mb-8 line-clamp-2">
                                    {activity.description}
                                </p>

                                <Link
                                    to={activity.path}
                                    className="flex items-center gap-3 text-red-600 text-[11px] font-black uppercase tracking-[0.2em] group/link"
                                >
                                    Learn More
                                    <div className="w-8 h-px bg-red-600 group-hover/link:w-12 transition-all"></div>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ActivitiesSection;
