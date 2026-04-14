import React from "react";
import s1 from "../assets/images/comment.svg";
import s2 from "../assets/images/world.svg";
import s3 from "../assets/images/tree.svg";

const Number3 = () => {
  return (
    <div className="w-full py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-[#7c3aed] font-extrabold text-4xl md:text-5xl lg:text-6xl">
          OUR INITIATIVES
        </p>
        <p className="mt-4 font-extrabold text-3xl md:text-4xl text-gray-800">
          Programs That Empower, Support, and Transform Lives
        </p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="bg-white border border-gray-200 shadow-lg shadow-indigo-500/30 rounded-3xl p-8 flex flex-col items-center text-center gap-6 h-full">
            <img 
              src={s1} 
              alt="Mentorship" 
              className="w-20 h-20 md:w-24 md:h-24" 
            />
            <p className="font-bold text-2xl md:text-3xl leading-tight">
              Mentorship & Guidance
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              We connect women with mentors who provide guidance, encouragement,
              and support to help them grow in confidence, leadership, and purpose.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white border border-gray-200 shadow-lg shadow-indigo-500/30 rounded-3xl p-8 flex flex-col items-center text-center gap-6 h-full">
            <img 
              src={s2} 
              alt="Workshops" 
              className="w-20 h-20 md:w-24 md:h-24" 
            />
            <p className="font-bold text-2xl md:text-3xl leading-tight">
              Workshops & Skill Development
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              We deliver practical training sessions focused on wellness,
              leadership, and personal development to equip women with skills for everyday success.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white border border-gray-200 shadow-lg shadow-indigo-500/30 rounded-3xl p-8 flex flex-col items-center text-center gap-6 h-full">
            <img 
              src={s3} 
              alt="Community Outreach" 
              className="w-20 h-20 md:w-24 md:h-24 animate-wiggle" 
            />
            <p className="font-bold text-2xl md:text-3xl leading-tight">
              Community Outreach & Impact
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              We engage in outreach programs that support communities through
              shared experiences, resources, and initiatives that create lasting impact.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Number3;