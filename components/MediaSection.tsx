import React, { useState } from 'react';

const MediaSection = () => {
    const [activeTab, setActiveTab] = useState<'images' | 'videos'>('images');
    const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
    const scrollRef = React.useRef<HTMLDivElement>(null);
    const [isHovering, setIsHovering] = useState(false);

    const images = [
        '/Photos/1.jpg',
        '/Photos/2.jpg',
        '/Photos/3.jpg',
        '/Photos/4.jpeg',
    ];

    const videos = [
        { id: 1, url: '/videos/13 दिनों की अनवरत गूंज.mp4', title: '13 दिनों की अनवरत गूंज', thumbnail: '/videos/thumbnail_1.png' },
        { id: 2, url: '/videos/श्रद्धा – विराट महिला सम्मेलन.mp4', title: 'श्रद्धा – विराट महिला सम्मेलन', thumbnail: '/videos/thumbnail_2.png' },
        { id: 3, url: '/videos/"अंकुरम" का शुभारंभ.mp4', title: '"अंकुरम" का शुभारंभ', thumbnail: '/videos/thumbnail_3.png' },
    ];

    const scroll = (direction: 'left' | 'right') => {
        if (scrollRef.current) {
            const scrollAmount = 500;
            scrollRef.current.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth'
            });
        }
    };

    // Auto-scroll for images only
    React.useEffect(() => {
        if (activeTab === 'images' && !isHovering && scrollRef.current) {
            const interval = setInterval(() => {
                if (scrollRef.current) {
                    // Scroll smoothly to the right
                    scrollRef.current.scrollBy({
                        left: 2,
                        behavior: 'auto'
                    });
                }
            }, 20); // Smooth continuous scroll

            return () => clearInterval(interval);
        }
    }, [activeTab, isHovering]);

    // Center the scroll position on mount for images infinite effect
    React.useEffect(() => {
        if (scrollRef.current && activeTab === 'images') {
            const { scrollWidth } = scrollRef.current;
            scrollRef.current.scrollLeft = scrollWidth / 3;
        }
    }, [activeTab]);

    return (
        <section className="py-12 md:py-20 bg-white relative overflow-hidden">
            {/* Video Modal */}
            {selectedVideo && (
                <div
                    className="fixed inset-0 z-[100] bg-slate-950/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-12 animate-fade-in"
                    onClick={() => setSelectedVideo(null)}
                >
                    <button className="absolute top-6 right-6 md:top-10 md:right-10 text-white/50 hover:text-white transition-colors z-[110]">
                        <svg className="w-8 h-8 md:w-12 md:h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                    <div className="relative max-w-5xl w-full aspect-video rounded-3xl overflow-hidden shadow-2xl animate-zoom-in" onClick={e => e.stopPropagation()}>
                        <video
                            src={selectedVideo}
                            controls
                            autoPlay
                            className="w-full h-full object-contain bg-black"
                        />
                    </div>
                </div>
            )}

            {/* Ambient Background Glow */}
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-red-50 rounded-full blur-[100px] opacity-50"></div>
            <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-slate-50 rounded-full blur-[100px] opacity-50"></div>

            <div className="max-w-[1600px] mx-auto px-6 md:px-12 relative z-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-16 gap-8">
                    <div className="max-w-2xl">
                        <span className="text-red-600 font-black tracking-[0.4em] text-[10px] md:text-[11px] uppercase mb-4 block drop-shadow-sm">Visual Journey</span>
                        <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tighter leading-tight uppercase">
                            Media <br />
                            <span className="text-red-600 italic font-serif lowercase">Highlights</span>
                        </h2>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center gap-6">
                        {/* Tab Switcher */}
                        <div className="flex bg-slate-50 p-1.5 rounded-3xl border border-slate-100 shadow-inner">
                            <button
                                onClick={() => setActiveTab('images')}
                                className={`px-8 py-3 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all duration-500 ${activeTab === 'images' ? 'bg-red-600 text-white shadow-xl shadow-red-200' : 'text-slate-400 hover:text-slate-600'}`}
                            >
                                Photos
                            </button>
                            <button
                                onClick={() => setActiveTab('videos')}
                                className={`px-8 py-3 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all duration-500 ${activeTab === 'videos' ? 'bg-red-600 text-white shadow-xl shadow-red-200' : 'text-slate-400 hover:text-slate-600'}`}
                            >
                                Videos
                            </button>
                        </div>

                        {/* Navigation Controls */}
                        <div className="hidden md:flex items-center gap-4">
                            <button
                                onClick={() => scroll('left')}
                                className="w-14 h-14 rounded-full border border-slate-200 flex items-center justify-center bg-white hover:bg-red-600 hover:border-red-600 hover:text-white transition-all duration-500 shadow-lg hover:shadow-red-200 group"
                            >
                                <svg className="w-6 h-6 transform group-hover:-translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
                                </svg>
                            </button>
                            <button
                                onClick={() => scroll('right')}
                                className="w-14 h-14 rounded-full border border-slate-200 flex items-center justify-center bg-white hover:bg-red-600 hover:border-red-600 hover:text-white transition-all duration-500 shadow-lg hover:shadow-red-200 group"
                            >
                                <svg className="w-6 h-6 transform group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

                <div
                    ref={scrollRef}
                    className="flex overflow-x-auto pb-12 gap-6 md:gap-10 scroll-hide snap-x snap-mandatory -mx-6 px-6 md:mx-0 md:px-0 scroll-smooth"
                    onMouseEnter={() => setIsHovering(true)}
                    onMouseLeave={() => setIsHovering(false)}
                    onScroll={() => {
                        if (scrollRef.current && activeTab === 'images') {
                            const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
                            // Reset to middle if reaching ends for infinite effect
                            if (scrollLeft <= 0) {
                                scrollRef.current.scrollLeft = scrollWidth / 3;
                            } else if (scrollLeft >= (scrollWidth * 2) / 3) {
                                scrollRef.current.scrollLeft = scrollWidth / 3;
                            }
                        }
                    }}
                >
                    {activeTab === 'images' ? (
                        // Triple the images for seamless infinite scroll
                        [...images, ...images, ...images].map((img, idx) => (
                            <div
                                key={idx}
                                className="w-[300px] sm:w-[500px] md:w-[600px] flex-shrink-0 snap-center group relative aspect-[16/10] rounded-[40px] md:rounded-[60px] overflow-hidden shadow-2xl transition-all duration-1000 md:hover:-translate-y-4 hover:rotate-1 border border-slate-100/50"
                            >
                                <img
                                    src={img}
                                    alt={`Media ${idx + 1}`}
                                    className="w-full h-full object-cover transition-transform duration-[3000ms] group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
                            </div>
                        ))
                    ) : (
                        // Videos without infinite scroll - just the original array
                        videos.map((vid, idx) => (
                            <div
                                key={idx}
                                className="w-[300px] sm:w-[500px] md:w-[600px] flex-shrink-0 snap-center group relative aspect-[16/10] rounded-[40px] md:rounded-[60px] overflow-hidden shadow-2xl transition-all duration-1000 md:hover:-translate-y-4 hover:rotate-1 border border-slate-100 bg-slate-950 flex items-center justify-center cursor-pointer"
                                onClick={() => setSelectedVideo(vid.url)}
                            >
                                <img
                                    src={vid.thumbnail}
                                    alt={vid.title}
                                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-[3000ms] group-hover:scale-110"
                                />
                                <div className="relative z-10 flex flex-col items-center gap-6">
                                    <div className="w-24 h-24 rounded-full bg-red-600/90 text-white flex items-center justify-center shadow-3xl backdrop-blur-sm transform group-hover:scale-125 group-hover:bg-red-600 transition-all duration-700">
                                        <svg className="w-10 h-10 ml-1.5" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M8 5v14l11-7z" />
                                        </svg>
                                    </div>
                                </div>
                                {/* Title Always Visible */}
                                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/95 via-slate-900/80 to-transparent p-6 md:p-8">
                                    <h3 className="text-white font-bold text-lg md:text-2xl text-center leading-tight drop-shadow-2xl">
                                        {vid.title}
                                    </h3>
                                </div>
                                <div className="absolute inset-0 bg-red-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
                            </div>
                        ))
                    )}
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

export default MediaSection;
