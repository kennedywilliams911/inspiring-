import React from "react";
import s1 from "../assets/images/star.svg";
import s2 from "../assets/images/heart.svg";
import s3 from "../assets/images/light.svg";
import s4 from "../assets/images/hand.svg";

const Number2 = () => {
  return (
    <div className="w-full bg-[#f1e6fc] py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Heading */}
        <p className="text-[#7c3aed] font-extrabold text-4xl md:text-5xl lg:text-6xl">
          OUR PROGRAMS
        </p>
        <p className="mt-4 font-extrabold text-3xl md:text-4xl text-gray-800">
          How We Make Impact in Our Community
        </p>

        {/* Cards Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1 */}
          <div className="bg-white border border-gray-200 shadow-lg shadow-indigo-500/30 rounded-3xl p-8 flex flex-col items-center text-center gap-6 h-full">
            <img 
              src={s1} 
              alt="Community Support" 
              className="w-20 h-20 md:w-24 md:h-24 animate-bounce" 
            />
            <p className="font-bold text-2xl md:text-3xl leading-tight">
              Community-Centered Support
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              We provide tailored support systems that address real challenges
              within underserved communities, ensuring no one is left behind.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white border border-gray-200 shadow-lg shadow-indigo-500/30 rounded-3xl p-8 flex flex-col items-center text-center gap-6 h-full">
            <img 
              src={s2} 
              alt="Health & Wellbeing" 
              className="w-20 h-20 md:w-24 md:h-24 animate-bounce" 
            />
            <p className="font-bold text-2xl md:text-3xl leading-tight">
              Health & Wellbeing Initiatives
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Through mobile clinics, health education, and mental health
              programs, we promote healthier and safer communities.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white border border-gray-200 shadow-lg shadow-indigo-500/30 rounded-3xl p-8 flex flex-col items-center text-center gap-6 h-full md:col-span-1">
            <img 
              src={s3} 
              alt="Economic Empowerment" 
              className="w-20 h-20 md:w-24 md:h-24 animate-bounce" 
            />
            <p className="font-bold text-2xl md:text-3xl leading-tight">
              Economic Empowerment
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              We equip individuals with skills, financial knowledge, and
              opportunities to achieve long-term stability and independence.
            </p>
          </div>

          {/* Card 4 */}
          <div className="bg-white border border-gray-200 shadow-lg shadow-indigo-500/30 rounded-3xl p-8 flex flex-col items-center text-center gap-6 h-full">
            <img 
              src={s4} 
              alt="Access to Resources" 
              className="w-20 h-20 md:w-24 md:h-24 animate-bounce" 
            />
            <p className="font-bold text-2xl md:text-3xl leading-tight">
              Access to Essential Resources
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              We connect individuals and families to critical services like food,
              housing, education, and community support systems.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Number2;