import React from "react";
import p1 from "../assets/images/n1.png";

const Number1 = () => {
  return (
    <div className="w-full bg-[#f1e6fc] py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-center">
          
         
          <div className="w-full lg:w-1/2">
            <img
              src={p1}
              alt="Inspiring Women Collective - Who We Are"
              className="w-full h-auto rounded-3xl shadow-xl object-cover"
            />
          </div>

         
          <div className="w-full lg:w-1/2 flex flex-col gap-8 text-center lg:text-left">
            
            <div>
              <p className="text-[#7c3aed] font-extrabold text-4xl md:text-5xl lg:text-6xl">
                WHO WE ARE
              </p>
            </div>

            <p className="text-2xl md:text-3xl font-bold leading-tight text-gray-800">
              A supportive community where women can connect, learn, and rise.
            </p>

            <p className="text-lg md:text-xl leading-relaxed text-gray-700">
              Inspiring Women Collective is dedicated to creating opportunities for
              women through mentorship, education, community engagement, and
              purpose-driven support. We empower women to grow personally and
              professionally in a safe and uplifting environment.
            </p>

            <div className="pt-4">
              <a 
                href="https://library.elementor.com/ceramic-workshops-flexbox/about-us/" 
                target="_blank"
                rel="noopener noreferrer"
              >
                <button className="bg-purple-600 hover:bg-purple-700 text-white font-bold text-lg md:text-xl px-10 py-4 rounded-full border-2 border-black shadow-lg transform hover:scale-105 active:scale-95 transition-all duration-200 w-full sm:w-auto">
                  Read More
                </button>
              </a>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Number1;