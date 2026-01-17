
import React from 'react';

const COMMITTEE_MEMBERS = [
  { name: 'Smt. Suman Nahata', role: 'National President', location: 'Delhi', image: 'https://picsum.photos/200/200?random=50' },
  { name: 'Smt. Rachana Hiran', role: 'General Secretary', location: 'Mumbai', image: 'https://picsum.photos/200/200?random=51' },
  { name: 'Smt. Pushpa Baid', role: 'Chief Trustee', location: 'Ladnun', image: 'https://picsum.photos/200/200?random=52' },
  { name: 'Smt. Shanti Jain', role: 'Vice President', location: 'Jaipur', image: 'https://picsum.photos/200/200?random=53' },
  { name: 'Smt. Anju Surana', role: 'Joint Secretary', location: 'Kolkata', image: 'https://picsum.photos/200/200?random=54' },
  { name: 'Smt. Meena Choraria', role: 'Treasurer', location: 'Chennai', image: 'https://picsum.photos/200/200?random=55' },
];

const NationalCommittee = () => {
  return (
    <div className="pt-6 md:pt-8 pb-12 md:pb-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-10 md:mb-16">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 tracking-tight">National Committee</h1>
          <div className="w-20 md:w-24 h-1 bg-red-600 mx-auto rounded-full"></div>
          <p className="text-gray-600 mt-6 max-w-2xl mx-auto text-base md:text-lg">
            The backbone of ABTMM, our national committee members lead with vision and dedication to serve the community.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {COMMITTEE_MEMBERS.map((member, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow-lg overflow-hidden border-b-4 border-red-600 group hover:shadow-2xl transition-all">
              <div className="h-64 overflow-hidden relative">
                <img src={member.image} alt={member.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-100 group-hover:scale-110" />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 text-white">
                  <p className="text-sm font-light opacity-80 uppercase tracking-widest">{member.location}</p>
                </div>
              </div>
              <div className="p-6 text-center">
                <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-red-600 font-medium">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NationalCommittee;
