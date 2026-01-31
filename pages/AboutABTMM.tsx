
import React from 'react';
import { Link } from 'react-router-dom';

const PerpetualPrograms = () => (
  <section className="py-24 bg-white relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
      <div className="text-center mb-16 md:mb-24">
        <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tighter mb-4">Our Perpetual <span className="text-red-600 italic font-serif">Programs</span></h2>
        <p className="text-slate-500 font-medium max-w-2xl mx-auto">ABTMM primarily concentrates its efforts into 4 Perpetual Programs at the national level.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          {
            title: 'SAKSHAM NARI VIKSIT SAMAJ',
            desc: 'This initiative focuses on enabling every Terapanthi woman to explore her potential, gain economic independence, and take pride in her heritage while embracing modern avenues of growth.',
            image: '/activities/Saksham Nari Viksit Samaj Yojana.jpeg',
            color: 'border-amber-200',
            bg: 'bg-amber-50/30'
          },
          {
            title: 'SAMRIDDH RASHTRA YOJANA',
            desc: 'To provide the basic amenities to the needy and downtrodden. To improve the living standards of all strata of society thereby paving way for prosperous nation.',
            image: '/activities/Samriddh Rastra Yojana.jpeg',
            color: 'border-blue-200',
            bg: 'bg-blue-50/30'
          },
          {
            title: 'ADARSH PARIVAR',
            desc: 'To educate and train the society to live in harmony and peace. Guidance is provided for Healthy Family - Healthy Society.',
            image: '/activities/AdarshParivarYojna logo.png',
            color: 'border-green-200',
            bg: 'bg-green-50/30'
          },
          {
            title: 'ACHARYA TULSI SHIKSHA PARIYOJANA',
            desc: 'Conduct Tattvagyaan / Terapanth Darshan / Tattva Vigya / Jain Scholar courses through which higher and deeper knowledge about Jainism is imparted.',
            image: '/activities/Acharya Tulsi.jpeg',
            color: 'border-rose-200',
            bg: 'bg-rose-50/30'
          }
        ].map((program, idx) => (
          <div key={idx} className={`p-8 bg-white rounded-[40px] border-2 ${program.color} shadow-xl shadow-slate-200/50 flex flex-col items-center text-center group hover:-translate-y-4 transition-all duration-700 relative overflow-hidden`}>
            <div className={`absolute inset-0 ${program.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
            <div className="relative z-10">
              <div className="w-24 h-24 mb-8 rounded-full overflow-hidden border-4 border-white shadow-2xl p-2 bg-white transform group-hover:scale-110 transition-transform duration-500">
                <img src={program.image} alt={program.title} className="w-full h-full object-contain" />
              </div>
              <h3 className="text-sm font-black text-slate-900 mb-4 tracking-tight leading-tight uppercase group-hover:text-red-600 transition-colors">
                {program.title}
              </h3>
              <p className="text-slate-500 text-[13px] font-medium leading-relaxed">
                {program.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const AboutABTMM = () => {
  return (
    <div className="bg-white min-h-screen">
      {/* Light Crazy Interactive Hero Section */}
      <div className="relative pt-24 md:pt-32 pb-16 md:pb-24 bg-slate-50 overflow-hidden">
        {/* Animated Background Shapes */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-red-100/30 rounded-full blur-[150px] -mr-96 -mt-32 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-[700px] h-[700px] bg-amber-100/20 rounded-full blur-[150px] -ml-64 -mb-32"></div>

        <div className="max-w-[1600px] mx-auto px-6 md:px-12 relative z-10">
          <div className="flex flex-col items-center text-center">
            <nav className="flex items-center space-x-2 text-slate-400 text-[10px] md:text-xs font-black tracking-widest uppercase mb-8">
              <Link to="/" className="hover:text-red-600 transition-colors">Home</Link>
              <span>/</span>
              <span className="text-red-600">Our Identity</span>
            </nav>
            <h1 className="text-6xl md:text-[9rem] font-black text-slate-900 tracking-tighter leading-[0.8] mb-12 group cursor-default">
              ABTMM <br />
              <span className="text-red-600 italic font-serif inline-block hover:scale-105 transition-transform duration-500">History</span>
            </h1>

            {/* Crazy Interactive Main Image (16:9) - Wider max-width */}
            <div className="w-full max-w-7xl mx-auto mt-10 perspective-1000">
              <div className="relative aspect-video rounded-[40px] md:rounded-[60px] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] group transform-gpu hover:rotate-x-1 hover:rotate-y-1 transition-transform duration-700 ease-out border-[12px] border-white bg-white">
                <img
                  src="/activities/about us/abtmm.jpg"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  alt="ABTMM Group Photo"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-6 translate-y-20 group-hover:translate-y-0 transition-transform duration-700 delay-100 pointer-events-none w-full justify-center">
                  <span className="bg-white/95 backdrop-blur-md px-8 py-4 rounded-full text-slate-900 font-black text-xs md:text-sm uppercase tracking-widest shadow-2xl">
                    Rooted in Heritage
                  </span>
                  <span className="bg-red-600/95 backdrop-blur-md px-8 py-4 rounded-full text-white font-black text-xs md:text-sm uppercase tracking-widest shadow-2xl">
                    Empowered by Values
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Narrative Section - Wider Container */}
      <section className="py-24 md:py-40 bg-white overflow-hidden">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 md:gap-24 items-center">
            <div className="lg:col-span-7 space-y-12">
              <div className="inline-flex items-center space-x-4 px-6 py-3 bg-red-50 rounded-2xl border border-red-100 group">
                <span className="w-3 h-3 bg-red-600 rounded-full group-hover:scale-150 transition-transform"></span>
                <span className="text-red-600 font-bold uppercase tracking-widest text-xs">A Journey of Decades</span>
              </div>

              <h2 className="text-5xl md:text-8xl font-black text-slate-900 tracking-tighter leading-[0.9]">
                Holistic <span className="text-red-600 italic font-serif">Education</span> <br />
                Empowering <span className="text-red-600 italic font-serif">Identity</span>
              </h2>

              <div className="prose prose-2xl text-slate-600 font-medium leading-relaxed space-y-8 max-w-none">
                <p className="text-xl md:text-2xl">
                  Founded in <span className="text-slate-900 font-bold">1966</span> at Ladnun under the visionary leadership of <span className="text-red-600 font-bold italic font-serif text-3xl">Acharya Sri Tulsi</span>, ABTMM has been a transformative force for Terapanthi women.
                </p>
                <div className="relative pl-12 border-l-8 border-red-50 group py-4">
                  <div className="absolute top-0 left-[-8px] bottom-0 w-2 bg-red-600 scale-y-0 group-hover:scale-y-100 transition-transform duration-700 origin-top"></div>
                  <p className="text-slate-900 font-black text-3xl md:text-4xl mb-6 italic leading-tight uppercase tracking-tighter">"Operational as a registered NGO since June 16, 1982."</p>
                  <p className="text-lg md:text-xl">As the premier national organization for women, we navigate the delicate balance between timeless spiritual values and the demands of the modern world.</p>
                </div>
                <p className="text-xl md:text-2xl">
                  Today, with our registered office at <span className="text-slate-900 font-bold">Rohini, Jain Vishva Bharati</span>, we continue to inspire 75,000+ members through specialized training and community engagement.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-6 md:gap-10">
              {[
                { label: 'Established', value: '1966', icon: '🏛️' },
                { label: 'NGO Status', value: '1982', icon: '📋' },
                { label: 'Total Branches', value: '500+', icon: '📍' },
                { label: 'Members', value: '75K+', icon: '🤝' }
              ].map((stat, i) => (
                <div key={i} className="p-10 md:p-12 bg-slate-50 rounded-[50px] border-2 border-slate-100 hover:bg-white hover:shadow-3xl transition-all duration-500 group flex flex-col items-center text-center">
                  <div className="text-5xl mb-8 transform group-hover:scale-125 transition-transform duration-500">{stat.icon}</div>
                  <div className="text-4xl md:text-5xl font-black text-slate-900 mb-2 tracking-tighter">{stat.value}</div>
                  <div className="text-xs font-black uppercase tracking-widest text-red-600 italic">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <PerpetualPrograms />

      {/* Vision Mission Branding */}
      <section className="py-24 md:py-40 bg-slate-50">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {[
              {
                title: "Vision",
                icon: "/Vision.png",
                color: "from-red-600/20",
                desc: "ABTMM envisions a future where every Terapanthi woman is empowered with knowledge, skills, and confidence, rooted in core Jain values of compassion and ethics."
              },
              {
                title: "Mission",
                icon: "/Mission.png",
                color: "from-amber-500/20",
                desc: "To empower every woman through education, health awareness, and leadership—blending traditions with modernity for holistic growth."
              }
            ].map((box, i) => (
              <div key={i} className={`relative p-1 bg-gradient-to-br ${box.color} to-transparent rounded-[48px] overflow-hidden group`}>
                <div className="bg-white p-12 rounded-[44px] h-full border border-slate-100 group-hover:shadow-3xl transition-all duration-700">
                  <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center mb-8 group-hover:bg-red-600 transition-colors duration-500">
                    <img src={box.icon} alt={box.title} className="w-10 h-10 object-contain group-hover:brightness-0 group-hover:invert transition-all" />
                  </div>
                  <h3 className="text-3xl font-black text-slate-900 mb-6 uppercase tracking-tight">{box.title}</h3>
                  <p className="text-slate-500 text-lg font-medium leading-relaxed">
                    {box.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Footer CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <Link to="/contact" className="group relative inline-flex items-center gap-6 bg-slate-900 text-white px-12 py-6 rounded-full overflow-hidden transition-all hover:scale-105">
            <div className="absolute inset-0 bg-red-600 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500"></div>
            <span className="relative z-10 font-black uppercase tracking-widest text-sm">Become a Part of History</span>
            <svg className="relative z-10 w-6 h-6 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
          </Link>
        </div>
      </section>

      {/* Global Style for 3D Transform */}
      <style dangerouslySetInnerHTML={{
        __html: `
        .perspective-1000 { perspective: 1000px; }
        .rotate-x-2 { transform: rotateX(2deg); }
        .rotate-y-2 { transform: rotateY(2deg); }
      `}} />
    </div>
  );
};

export default AboutABTMM;
