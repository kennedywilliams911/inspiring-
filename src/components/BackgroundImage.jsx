import React from "react";
import pic1 from "../assets/images/a1.jpg";

const BackgroundImage = () => {
  return (
    <div className="relative w-full min-h-[600px] md:min-h-[700px] lg:min-h-[800px] overflow-hidden">
      {/* Background Image */}
      <img
        src={pic1}
        alt="Women empowerment background"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Main Content Container */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[600px] md:min-h-[700px] lg:min-h-[800px] text-center px-4 sm:px-6 lg:px-8 py-12">

        {/* Main Heading */}
        <h1 className="text-white text-4xl md:text-5xl lg:text-[52px] font-extrabold leading-tight max-w-4xl lg:mt-80">
          Empowering women to grow, lead, and thrive.
        </h1>

        {/* Description - Visible on all screens with better styling */}
        <div className="mt-8 max-w-3xl text-white text-lg md:text-xl leading-relaxed">
          <p className="bg-[#2e39a0]/80 inline-block px-6 py-4 rounded-2xl backdrop-blur-sm">
            Inspiring Women Collective is a warm, community-centered platform
            built to uplift women through mentorship, development, meaningful
            events, and shared opportunities for lasting growth.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="mt-12 flex flex-col sm:flex-row gap-4 w-full max-w-md sm:max-w-none justify-center">
          <a
            href="https://www.elisavalentistudio.com/in-the-studio-blog/five-minutes-with-tk-next-artist-s2j6g-544l6-bbezx-3g7lf-8ff8m-ab8fg-dfhk2-83s2h-ycezk-5xpza-7sn34"
            className="w-full sm:w-auto"
          >
            <button className="w-full sm:w-auto bg-purple-600 hover:bg-purple-700 text-white font-bold text-xl px-10 py-4 rounded-3xl border-2 border-white transition-all duration-300 hover:scale-105 active:scale-95 animate-pulse">
              Explore Programs
            </button>
          </a>

          <a
            href="https://www.elisavalentistudio.com/about"
            className="w-full sm:w-auto"
          >
            <button className="w-full sm:w-auto bg-white hover:bg-gray-100 text-purple-700 font-bold text-xl px-10 py-4 rounded-3xl border-2 border-purple-600 transition-all duration-300 hover:scale-105 active:scale-95">
              Learn More
            </button>
          </a>
        </div>
      </div>
    </div>
  );
};

export default BackgroundImage;
