
import React from 'react';

const AboutABTMM = () => {
  return (
    <div className="pt-6 md:pt-8 pb-12 md:pb-16 max-w-7xl mx-auto px-6 md:px-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
        <div className="lg:col-span-2 space-y-10 md:space-y-12">
          <section>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 md:mb-8 border-b-2 border-red-600 pb-4 tracking-tight">About ABTMM</h1>
            <div className="prose prose-base md:prose-lg text-gray-700 space-y-4 md:space-y-6">
              <p>
                Akhil Bhartiya Terapanth Mahila Mandal (ABTMM) is a premier non-governmental organization (NGO) exclusively for the women of the Jain Terapanth community. Founded with the mission to provide a platform for women to showcase their skills and contribute meaningfully to society, ABTMM has grown into a powerful network spanning across India and Nepal.
              </p>
              <p>
                The organization operates under the spiritual guidance of the Jain Terapanth saints. It focuses on several key areas including education, health, social welfare, and spiritual growth. By organizing workshops, seminars, and community outreach programs, ABTMM ensures that every member has the opportunity to lead a life of dignity and self-reliance.
              </p>
            </div>
          </section>

          <section className="bg-white p-6 md:p-8 rounded-xl shadow-inner border border-gray-100">
            <h2 className="text-xl md:text-2xl font-bold mb-4 md:mb-6 text-red-600 italic">Our Philosophy</h2>
            <p className="text-gray-600 leading-relaxed text-base md:text-lg">
              "Stronger Women... Stronger World" isn't just a motto for us; it's our foundational belief. We believe that when a woman is empowered, her family is empowered, and eventually, the whole world becomes a better place to live. Our approach combines traditional values with modern methodologies to foster holistic growth.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-6 text-gray-900">Key Achievements</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                "Over 500 branches across India and Nepal",
                "Dedicated membership base of 75,000+ women",
                "National level recognition for social welfare programs",
                "Successful implementation of Adarsh Parivar Yojana",
                "Regular publication of 'Narilok' magazine",
                "Robust Kanya Mandal (Youth wing) activities"
              ].map((achievement, idx) => (
                <div key={idx} className="flex items-start space-x-3 bg-red-50 p-4 rounded-lg">
                  <svg className="w-5 h-5 text-red-600 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                  <span className="text-gray-800 font-medium">{achievement}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="lg:col-span-1 mt-8 lg:mt-0">
          <div className="bg-[#1e293b] text-white p-6 md:p-8 rounded-2xl md:sticky md:top-28 shadow-xl">
            <h3 className="text-lg md:text-xl font-bold mb-6 border-b border-gray-700 pb-4 tracking-wide uppercase">Quick Stats</h3>
            <div className="space-y-8">
              <div className="flex items-center space-x-4">
                <div className="bg-red-600 p-3 rounded-xl">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
                </div>
                <div>
                  <p className="text-3xl font-bold">500+</p>
                  <p className="text-gray-400 text-sm">Active Branches</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="bg-green-600 p-3 rounded-xl">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                </div>
                <div>
                  <p className="text-3xl font-bold">75k+</p>
                  <p className="text-gray-400 text-sm">Empowered Members</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="bg-orange-500 p-3 rounded-xl">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                </div>
                <div>
                  <p className="text-3xl font-bold">1000+</p>
                  <p className="text-gray-400 text-sm">Annual Projects</p>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <img src="https://picsum.photos/400/300?random=20" alt="Side Banner" className="rounded-lg shadow-lg opacity-70 grayscale hover:grayscale-0 transition-all cursor-pointer" />
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default AboutABTMM;
