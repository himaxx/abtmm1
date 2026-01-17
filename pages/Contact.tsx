
import React from 'react';

const Contact = () => {
  return (
    <div className="pt-6 md:pt-8 pb-12 md:pb-16 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 tracking-tight">Contact Us</h1>
            <p className="text-gray-600 mb-8 md:mb-12 text-base md:text-lg">We are here to answer any question you may have. Feel free to reach out to us using the form below or our contact details.</p>

            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Your Name</label>
                  <input type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-red-600 outline-none transition-all" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                  <input type="email" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-red-600 outline-none transition-all" placeholder="john@example.com" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                <input type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-red-600 outline-none transition-all" placeholder="Query about registration" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-red-600 outline-none transition-all h-32" placeholder="Your message here..."></textarea>
              </div>
              <button className="bg-red-600 text-white font-bold py-4 px-10 rounded-lg hover:bg-red-700 transition-colors shadow-lg hover:shadow-xl">
                Send Message
              </button>
            </form>
          </div>

          <div className="space-y-8 md:space-y-12 mt-8 lg:mt-0">
            <div className="bg-gray-50 p-8 md:p-10 rounded-2xl border border-gray-100">
              <h3 className="text-xl md:text-2xl font-bold mb-6 md:mb-8">Head Office</h3>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="p-3 bg-red-100 rounded-lg mr-4">
                    <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">Address</p>
                    <p className="text-gray-600">Jain Vishva Bharati, Ladnun, Rajasthan - 341306, India</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="p-3 bg-red-100 rounded-lg mr-4">
                    <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">Phone</p>
                    <p className="text-gray-600">+91 98188 54120, +91 98213 85587</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="p-3 bg-red-100 rounded-lg mr-4">
                    <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">Email</p>
                    <p className="text-gray-600">info@abtmm.org, president@abtmm.org</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="h-64 bg-gray-200 rounded-2xl overflow-hidden relative border border-gray-100">
              <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                <div className="text-center">
                  <svg className="w-12 h-12 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" /></svg>
                  <p>Google Map Embed Placeholder</p>
                </div>
              </div>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d113880.0526842759!2d74.456643!3d27.655829!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396abb66aa62194f%3A0xc6e4b5133604f387!2sLadnun%2C%20Rajasthan%20341306!5e0!3m2!1sen!2sin!4v1715400000000!5m2!1sen!2sin"
                className="w-full h-full opacity-50 grayscale"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
