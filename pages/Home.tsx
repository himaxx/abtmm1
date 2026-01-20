import React from 'react';
import { Link } from 'react-router-dom';
import AchievementsEngagementsSection from '../components/AchievementsEngagementsSection';
import MediaSection from '../components/MediaSection';

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = React.useState(0);
  const [isPaused, setIsPaused] = React.useState(false);
  const pauseTimeoutRef = React.useRef<NodeJS.Timeout | null>(null);

  // Array of carousel images
  const carouselImages = [
    '/Carousel/1.jpg',
    '/Carousel/2.jpg',
    '/Carousel/3.jpg',
    '/Carousel/4.jpg',
    '/Carousel/5.jpg',
    '/Carousel/6.jpg',
    '/Carousel/7.jpg',
    '/Carousel/8.jpg',
    '/Carousel/9.jpg',
    '/Carousel/10.jpg',
    '/Carousel/11.jpg',
    '/Carousel/12.jpg',
    '/Carousel/13.jpg',
    '/Carousel/14.jpg',
  ];

  const handleInteraction = () => {
    setIsPaused(true);
    if (pauseTimeoutRef.current) {
      clearTimeout(pauseTimeoutRef.current);
    }
    pauseTimeoutRef.current = setTimeout(() => {
      setIsPaused(false);
    }, 10000); // 10 seconds pause
  };

  // Auto-play functionality
  React.useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
    }, 3000); // 3 second interval

    return () => clearInterval(interval);
  }, [carouselImages.length, isPaused]);

  // Navigation handlers
  const goToPrevious = () => {
    handleInteraction();
    setCurrentSlide((prev) => (prev - 1 + carouselImages.length) % carouselImages.length);
  };

  const goToNext = () => {
    handleInteraction();
    setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
  };

  const goToSlide = (index: number) => {
    handleInteraction();
    setCurrentSlide(index);
  };

  return (
    <div className="relative h-[450px] sm:h-[600px] md:h-[750px] bg-slate-900 overflow-hidden group">
      {/* Carousel Images */}
      {carouselImages.map((image, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-110'
            }`}
        >
          <img
            src={image}
            alt={`Slide ${index + 1}`}
            className="w-full h-full object-cover"
          />
        </div>
      ))}

      {/* Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent flex items-center justify-center">
        <div className="text-center text-white px-4 md:px-6 max-w-5xl">
          <span className="inline-block text-[10px] md:text-[12px] font-black tracking-[0.4em] uppercase text-red-500 mb-4 md:mb-6 animate-fade-in opacity-0 [animation-fill-mode:forwards]">Welcome to the portal of</span>
          <h1 className="text-4xl sm:text-5xl md:text-8xl font-black mb-6 md:mb-8 leading-[1.1] md:leading-[0.9] tracking-tighter drop-shadow-2xl animate-slide-up opacity-0 [animation-fill-mode:forwards] [animation-delay:200ms]">
            Akhil Bhartiya <br />
            <span className="text-red-600 italic font-serif font-bold">Terapanth</span> Mahila Mandal
          </h1>
          <p className="text-base md:text-2xl font-medium italic text-slate-300 max-w-2xl mx-auto drop-shadow-lg animate-slide-up opacity-0 [animation-fill-mode:forwards] [animation-delay:400ms]">
            "Stronger Women... Stronger World"
          </p>
          <div className="mt-8 md:mt-12 flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 animate-slide-up opacity-0 [animation-fill-mode:forwards] [animation-delay:600ms]">
            <Link to="/about/abtmm" className="w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white font-black px-8 md:px-10 py-4 md:py-5 rounded-2xl shadow-2xl shadow-red-900/20 transform hover:-translate-y-1 transition-all uppercase text-[12px] md:text-sm tracking-widest">
              Our Journey
            </Link>
            <Link to="/contact" className="w-full sm:w-auto bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 font-black px-8 md:px-10 py-4 md:py-5 rounded-2xl transition-all uppercase text-[12px] md:text-sm tracking-widest">
              Join the movement
            </Link>
          </div>
        </div>
      </div>

      {/* Previous Button - Hidden on mobile for cleaner look */}
      <button
        onClick={goToPrevious}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white p-3 md:p-4 rounded-full transition-all hover:scale-110 z-20 group/btn hidden md:block"
        aria-label="Previous slide"
      >
        <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* Next Button - Hidden on mobile */}
      <button
        onClick={goToNext}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white p-3 md:p-4 rounded-full transition-all hover:scale-110 z-20 group/btn hidden md:block"
        aria-label="Next slide"
      >
        <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2 z-20">
        {carouselImages.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`transition-all ${index === currentSlide
              ? 'w-6 md:w-8 bg-red-600'
              : 'w-1.5 md:w-2 bg-white/40 hover:bg-white/60'
              } h-1.5 md:h-2 rounded-full`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce hidden md:block" style={{ bottom: '80px' }}>
        <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-white rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

const FeatureCards = () => (
  <section className="max-w-[1600px] mx-auto px-6 md:px-12 py-12 md:py-16 relative z-20 overflow-hidden bg-white">
    <div className="flex flex-col md:flex-row items-baseline justify-between mb-8 md:mb-10 gap-4 border-b border-slate-100 pb-8">
      <div>
        <span className="text-red-600 font-black tracking-[0.4em] text-[10px] uppercase mb-2 block">Direct Access</span>
        <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tighter uppercase">Essential <span className="text-red-700 italic font-serif lowercase">Resources</span></h2>
      </div>
      <p className="text-slate-400 font-medium text-sm max-w-xs">Quick links to our primary digital assets and community tools.</p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-1">
      {[
        {
          title: 'Healing & Counselling',
          desc: 'Spiritual guidance for emotional well-being.',
          icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 11v4m-2-2h4" />
            </svg>
          ),
          path: '/activities/sep'
        },
        {
          title: 'Magazine Narilok',
          desc: 'Monthly publication of Jain values.',
          icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          ),
          path: '/downloads'
        },
        {
          title: 'Members Directory',
          desc: 'Network of 75,000+ global members.',
          icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
              <circle cx="9" cy="7" r="4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M23 21v-2a4 4 0 00-3-3.87" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 3.13a4 4 0 010 7.75" />
            </svg>
          ),
          path: '/about/directory'
        }
      ].map((card, idx) => (
        <Link
          key={idx}
          to={card.path}
          className="group relative flex items-center p-8 bg-white hover:bg-slate-50 transition-all duration-500 border border-slate-100 -ml-px first:ml-0 overflow-hidden"
        >
          {/* Minimal Content */}
          <div className="relative z-10 flex items-center gap-6 w-full">
            <div className="w-14 h-14 flex items-center justify-center bg-slate-50 rounded-2xl group-hover:bg-red-600 text-slate-400 group-hover:text-white group-hover:shadow-xl group-hover:shadow-red-200 transition-all duration-500 border border-slate-100 group-hover:border-red-600 relative overflow-hidden">
              <div className="relative z-10 scale-110">{card.icon}</div>
              {/* Subtle background icon reveal */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-10 scale-150 rotate-12 transition-all duration-700">
                {card.icon}
              </div>
            </div>

            <div className="flex-grow">
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1 group-hover:text-red-700 transition-colors">{card.title}</h3>
              <p className="text-[14px] text-slate-900 font-bold leading-tight line-clamp-1">{card.desc}</p>
            </div>

            <div className="shrink-0 opacity-0 group-hover:opacity-100 transition-all duration-500 -translate-x-4 group-hover:translate-x-0">
              <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </div>
          </div>

          {/* Hover Progress Bar */}
          <div className="absolute bottom-0 left-0 h-1 bg-red-600 w-0 group-hover:w-full transition-all duration-700"></div>
        </Link>
      ))}
    </div>
  </section>
);

const AboutSection = () => (
  <section className="py-12 md:py-20 bg-white overflow-hidden relative">
    <div className="max-w-[1600px] mx-auto px-6 md:px-12 relative z-10">
      {/* Centered Intro Branding */}
      <div className="text-center max-w-4xl mx-auto mb-16 md:mb-20 animate-fade-in">
        <span className="text-red-600 font-black tracking-[0.3em] text-[10px] md:text-[11px] uppercase mb-4 block">
          Our Identity & Purpose
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-black text-slate-900 tracking-tighter leading-[1.1] mb-8 md:mb-10">
          Akhil Bhartiya <br className="hidden sm:block" />
          <span className="text-red-600 italic font-serif">Terapanth Mahila Mandal</span>
        </h2>
        <div className="space-y-4 md:space-y-6 text-base md:text-2xl text-slate-600 font-medium leading-relaxed">
          <p>
            ABTMM was established in the year 1966 under the noble guidance of Acharya Sri Tulsi for the holistic development of women. Later, on 16th June 1982, this organisation was registered as an NGO (Non-Government Organisation) and has been operational under the present nomenclature - ABTMM.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-start">
        {/* Left Side - Details & Vision/Mission */}
        <div className="space-y-8 md:space-y-10 animate-fade-in-left">
          <div className="prose prose-base md:prose-lg text-slate-600 font-medium leading-relaxed">
            <p>
              With more than <span className="text-slate-900 font-bold">500 branches</span> through India & Nepal and a family of <span className="text-slate-900 font-bold">75,000+ women</span>, ABTMM is a premier NGO working towards the holistic development of women through specialized training and spiritual workshops.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:gap-8">
            {/* Vision */}
            <div className="relative p-0.5 md:p-1 bg-gradient-to-br from-red-600/20 to-transparent rounded-[32px]">
              <div className="flex flex-col sm:flex-row items-start sm:space-x-6 p-6 md:p-8 rounded-[31px] bg-white border border-slate-100 group hover:shadow-2xl transition-all duration-500">
                <div className="p-3 md:p-4 bg-red-50 rounded-2xl group-hover:bg-red-600 transition-colors shrink-0 mb-4 sm:mb-0">
                  <img src="/Vision.png" alt="Vision" className="w-10 h-10 md:w-12 md:h-12 object-contain group-hover:brightness-0 group-hover:invert transition-all duration-500" />
                </div>
                <div>
                  <h3 className="text-lg md:text-2xl font-black text-slate-900 mb-2 md:mb-3 uppercase tracking-tight">Vision:</h3>
                  <p className="text-[14px] md:text-[15px] text-slate-500 font-medium leading-relaxed line-clamp-2">
                    ABTMM envisions a future where every Terapanthi woman is empowered with knowledge and confidence to lead a life of dignity.
                  </p>
                </div>
              </div>
            </div>

            {/* Mission */}
            <div className="relative p-0.5 md:p-1 bg-gradient-to-br from-amber-500/20 to-transparent rounded-[32px]">
              <div className="flex flex-col sm:flex-row items-start sm:space-x-6 p-6 md:p-8 rounded-[31px] bg-white border border-slate-100 group hover:shadow-2xl transition-all duration-500">
                <div className="p-3 md:p-4 bg-amber-50 rounded-2xl group-hover:bg-amber-500 transition-colors shrink-0 mb-4 sm:mb-0">
                  <img src="/Mission.png" alt="Mission" className="w-10 h-10 md:w-12 md:h-12 object-contain group-hover:brightness-0 group-hover:invert transition-all duration-500" />
                </div>
                <div>
                  <h3 className="text-lg md:text-2xl font-black text-slate-900 mb-2 md:mb-3 uppercase tracking-tight">Mission:</h3>
                  <p className="text-[14px] md:text-[15px] text-slate-500 font-medium leading-relaxed line-clamp-2">
                    To empower every woman through education, skill development, and leadership, blending traditions with modernity.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <Link to="/about/abtmm" className="inline-flex items-center gap-4 text-red-600 font-black uppercase tracking-[0.3em] text-[11px] group">
            Explore Full History
            <div className="w-12 h-px bg-red-600 group-hover:w-24 transition-all duration-500"></div>
          </Link>
        </div>

        <div className="relative lg:sticky lg:top-32 animate-fade-in-right mt-8 lg:mt-0">
          <div className="absolute -inset-4 bg-red-100/50 rounded-[48px] blur-3xl -z-10"></div>
          <div className="bg-white p-2 md:p-3 rounded-[40px] md:rounded-[48px] shadow-3xl border border-slate-100 relative overflow-hidden group">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-red-600 via-amber-500 to-red-600"></div>
            <div className="aspect-video sm:aspect-square bg-slate-50 rounded-[32px] md:rounded-[40px] overflow-hidden relative group/map">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3500000!2d78.96288!3d22.593726!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30635ff06b92b791%3A0xd78c4fa1854213a6!2sIndia!5e0!3m2!1sen!2sin!4v1715400000000!5m2!1sen!2sin"
                className="w-full h-full grayscale hover:grayscale-0 transition-all duration-1000"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                title="Google Map of India"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);


const Home = () => {
  const [scrollY, setScrollY] = React.useState(0);

  React.useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="animate-fade-in bg-white relative">
      {/* Parallax Decorative Background */}
      <HeroSlider />

      <div className="relative z-10 bg-white">
        <AboutSection />

        <div className="bg-white relative overflow-hidden">
          {/* Subtle transition divider */}
          <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-white to-white z-20"></div>

          <div
            style={{
              transform: `translateY(${Math.max(0, 100 - (scrollY - 1000) * 0.2)}px)`,
              transition: 'transform 0.1s linear'
            }}
          >
            <AchievementsEngagementsSection />
          </div>
        </div>

        <MediaSection />

        {/* Feature Cards at the bottom */}
        <FeatureCards />
      </div>
    </div>
  );
};

export default Home;