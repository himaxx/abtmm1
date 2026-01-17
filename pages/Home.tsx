import React from 'react';
import { Link } from 'react-router-dom';
import AchievementsSection from '../components/AchievementsSection';
import ActivitiesSection from '../components/ActivitiesSection';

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
  <section className="max-w-7xl mx-auto px-6 md:px-12 py-24 md:py-32 relative z-20">
    <div className="text-center mb-16 md:mb-20">
      <span className="text-red-600 font-black tracking-[0.4em] text-[10px] md:text-[11px] uppercase mb-4 block">Quick Access</span>
      <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tighter">Essential <span className="text-red-600 italic font-serif">Resources</span></h2>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
      {[
        {
          title: 'HEALING & COUNSELLING',
          desc: 'Expert spiritual guidance and SEP programs for emotional well-being.',
          image: '/CTA/Healing & Counselling.png',
          color: 'from-indigo-600/90 to-blue-700/90',
          icon: '🧘',
          path: '/activities/sep'
        },
        {
          title: 'MAGAZINE NARILOK',
          desc: 'Our monthly publication celebrating the spirit of womanhood and Jain values.',
          image: '/CTA/narilok.png',
          color: 'from-red-600/90 to-rose-700/90',
          icon: '📖',
          path: '/downloads'
        },
        {
          title: 'MEMBERS DIRECTORY',
          desc: 'Connect with a global network of 75,000+ members and 500+ branches.',
          image: "/CTA/Member's Directory.png",
          color: 'from-emerald-600/90 to-teal-700/90',
          icon: '👥',
          path: '/about/directory'
        }
      ].map((card, idx) => (
        <Link key={idx} to={card.path} className="group relative rounded-[40px] overflow-hidden shadow-2xl shadow-slate-200 aspect-[4/5] transform md:hover:-translate-y-4 transition-all duration-700">
          {/* Background Image */}
          <img src={card.image} className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt={card.title} />

          {/* Gradient Overlay */}
          <div className={`absolute inset-0 bg-gradient-to-t ${card.color} opacity-90 transition-opacity duration-500`}></div>

          {/* Content */}
          <div className="absolute inset-0 p-10 flex flex-col justify-end text-white">
            <div className="text-4xl mb-6 transform group-hover:-translate-y-2 transition-transform duration-500">{card.icon}</div>
            <h3 className="text-2xl font-black mb-4 tracking-tight leading-tight uppercase">{card.title}</h3>
            <p className="text-white/80 font-medium text-sm leading-relaxed mb-8 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
              {card.desc}
            </p>
            <div className="flex items-center gap-3 text-[11px] font-black uppercase tracking-[0.25em]">
              Explore Section
              <div className="w-8 h-px bg-white/50 group-hover:w-16 transition-all duration-500"></div>
            </div>
          </div>

          {/* Decorative Ring */}
          <div className="absolute top-8 right-8 w-16 h-16 border border-white/20 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-700">
            <svg className="w-6 h-6 transform -rotate-45" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </div>
        </Link>
      ))}
    </div>
  </section>
);

const AboutSection = () => (
  <section className="py-16 md:py-32 bg-white overflow-hidden relative">
    <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
      {/* Centered Intro Branding */}
      <div className="text-center max-w-4xl mx-auto mb-16 md:mb-20 animate-fade-in">
        <span className="text-red-600 font-black tracking-[0.3em] text-[10px] md:text-[11px] uppercase mb-4 block">
          Our Identity & Purpose
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-black text-slate-900 tracking-tighter leading-[1.1] mb-8 md:mb-10">
          Akhil Bhartiya <br className="hidden sm:block" />
          <span className="text-red-600 italic font-serif">Terapanth Mahila Mandal</span>
        </h2>
        <div className="space-y-4 md:space-y-6 text-base md:text-xl text-slate-600 font-medium leading-relaxed">
          <p>
            Akhil Bhartiya Terapanth Mahila Mandal (ABTMM) is a premier NGO working towards the upliftment and empowerment of ladies throughout India and Nepal. Rooted in the noble principles of Jain Terapanth, we serve under the divine directives of His Holiness Acharya Mahashramanji.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-start">
        {/* Left Side - Details & Vision/Mission */}
        <div className="space-y-8 md:space-y-10 animate-fade-in-left">
          <div className="prose prose-base md:prose-lg text-slate-600 font-medium leading-relaxed">
            <p>
              With more than <span className="text-slate-900 font-bold">500 branches</span> through India & Nepal and a family of <span className="text-slate-900 font-bold">75,000+ women</span>, our aim is to ensure every woman leads a life of dignity and self-identity. We achieve this through specialized training, self-help groups, and spiritual workshops.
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
                  <p className="text-[14px] md:text-[15px] text-slate-500 font-medium leading-relaxed">
                    ABTMM envisions a future where every Terapanthi woman is empowered with knowledge, skills, and confidence to strengthen her family and uplift society, rooted in the core Jain values of compassion and harmony.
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
                  <p className="text-[14px] md:text-[15px] text-slate-500 font-medium leading-relaxed">
                    To empower every woman through education, skill development, health awareness, and leadership—blending traditions with modernity for holistic social and spiritual growth.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative lg:sticky lg:top-32 animate-fade-in-right mt-8 lg:mt-0">
          <div className="absolute -inset-4 bg-red-100/50 rounded-[48px] blur-3xl -z-10"></div>
          <div className="bg-white p-2 md:p-3 rounded-[40px] md:rounded-[48px] shadow-3xl border border-slate-100 relative overflow-hidden group">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-red-600 via-amber-500 to-red-600"></div>
            <div className="aspect-video sm:aspect-square bg-slate-50 rounded-[32px] md:rounded-[40px] overflow-hidden relative group/map">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3500000!2d78.96288!3d22.593726!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30635ff06b92b791%3A0xd78c4fa1854213a6!2sIndia!5e0!3m2!1sen!2sin!4v1715400000000!5m2!1sen!2sin"
                className="w-full h-full"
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

        <div className="bg-slate-950 relative overflow-hidden">
          {/* Subtle transition divider */}
          <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-white to-transparent z-20"></div>

          <div
            style={{
              transform: `translateY(${Math.max(0, 100 - (scrollY - 1000) * 0.2)}px)`,
              transition: 'transform 0.1s linear'
            }}
          >
            <AchievementsSection />
          </div>
        </div>

        <ActivitiesSection />

        {/* Feature Cards at the bottom */}
        <FeatureCards />
      </div>
    </div>
  );
};

export default Home;