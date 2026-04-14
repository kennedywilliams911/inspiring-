import React from "react";
import s1 from "../assets/images/b1.png";
import s2 from "../assets/images/b2.png";
import s3 from "../assets/images/b3.png";

const Number4 = () => {
  return (
    <div className="w-full py-16 md:py-20 bg-[#f1e6fc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Heading */}
        <p className="text-[#7c3aed] font-extrabold text-4xl md:text-5xl lg:text-6xl">
          IMPACTFUL EVENTS
        </p>
        <p className="mt-4 font-extrabold text-3xl md:text-4xl text-gray-800">
          Experiences that bring women together in meaningful ways
        </p>

        {/* Event Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Event 1 */}
          <div className="bg-white border border-gray-200 shadow-lg shadow-indigo-500/30 rounded-3xl overflow-hidden flex flex-col h-full">
            <div className="p-4">
              <span className="inline-block bg-[#f1e6fc] text-[#7c3aed] font-bold px-4 py-1.5 rounded-xl border border-[#7c3aed] text-sm">
                Guidance & Support
              </span>
            </div>
            <img 
              src={s1} 
              alt="Women’s Leadership Summit" 
              className="w-full h-64 object-cover" 
            />
            <div className="p-8 flex flex-col flex-1">
              <p className="font-bold text-2xl mb-4">Women’s Leadership Summit</p>
              <p className="text-lg text-gray-600 leading-relaxed flex-1">
                A flagship gathering designed to inspire confidence, leadership, and connection through shared learning, mentorship, and real-life experiences.
              </p>
            </div>
          </div>

          {/* Event 2 */}
          <div className="bg-white border border-gray-200 shadow-lg shadow-indigo-500/30 rounded-3xl overflow-hidden flex flex-col h-full">
            <div className="p-4">
              <span className="inline-block bg-[#f1e6fc] text-[#7c3aed] font-bold px-4 py-1.5 rounded-xl border border-[#7c3aed] text-sm">
                Workshop
              </span>
            </div>
            <img 
              src={s2} 
              alt="Confidence & Growth Session" 
              className="w-full h-64 object-cover" 
            />
            <div className="p-8 flex flex-col flex-1">
              <p className="font-bold text-2xl mb-4">Confidence & Growth Session</p>
              <p className="text-lg text-gray-600 leading-relaxed flex-1">
                An interactive session focused on personal development, self-confidence, and practical skills that support everyday growth and decision-making.
              </p>
            </div>
          </div>

          {/* Event 3 */}
          <div className="bg-white border border-gray-200 shadow-lg shadow-indigo-500/30 rounded-3xl overflow-hidden flex flex-col h-full">
            <div className="p-4">
              <span className="inline-block bg-[#f1e6fc] text-[#7c3aed] font-bold px-4 py-1.5 rounded-xl border border-[#7c3aed] text-sm">
                Community Event
              </span>
            </div>
            <img 
              src={s3} 
              alt="Community Outreach & Impact" 
              className="w-full h-64 object-cover" 
            />
            <div className="p-8 flex flex-col flex-1">
              <p className="font-bold text-2xl mb-4">Community Outreach & Impact</p>
              <p className="text-lg text-gray-600 leading-relaxed flex-1">
                A welcoming space where women connect, access support resources, and participate in activities that promote wellbeing and community engagement.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Number4;