import React, { useState, useEffect, useRef } from "react";
import pic1 from "../assets/images/a2.png";
import pic2 from "../assets/images/a3.jpg";

const AnimatedCounter = ({ start = 0, end = 800, suffix = "+", }) => {
  const [count, setCount] = useState(start);
  const ref = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;

          let current = start;
          const duration = 3000; // 2 seconds
          const step = Math.ceil((end - start) / (duration / 20));

          const interval = setInterval(() => {
            current += step;
            if (current >= end) {
              setCount(end);
              clearInterval(interval);
            } else {
              setCount(Math.floor(current));
            }
          }, 16);
        }
      },
      { threshold: 0.4 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, [start, end]);

  return (
    <span ref={ref} className="text-[#7c3aed] text-6xl md:text-7xl font-extrabold">
      {count}{suffix}
    </span>
  );
};

const Number = () => {
  return (
    <div className="w-full bg-[#f1e6fc] py-12 md:py-16">
      {/* Images Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-center">
          <div className="w-full md:w-1/2">
            <img 
              src={pic1} 
              alt="Women empowerment" 
              className="w-full h-auto rounded-3xl shadow-lg object-cover"
            />
          </div>

          <div className="w-full md:w-1/2">
            <img 
              src={pic2} 
              alt="Community event" 
              className="w-full h-auto rounded-3xl shadow-lg object-cover"
            />
          </div>
        </div>
      </div>

      {/* Stats Cards Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 md:mt-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          
          {/* Card 1: 500+ Women Reached - WITH ANIMATION */}
          <div className="bg-white h-full flex flex-col items-center justify-center gap-4 shadow-lg shadow-indigo-500/30 rounded-3xl py-10 px-6 border border-gray-100">
            <AnimatedCounter start={400} end={800} />
            <p className="text-center text-xl md:text-2xl font-bold leading-tight">
              WOMEN <br /> REACHED
            </p>
          </div>

          {/* Card 2: 25+ Programs & Events */}
          <div className="bg-white h-full flex flex-col items-center justify-center gap-4 shadow-lg shadow-indigo-500/30 rounded-3xl py-10 px-6 border border-gray-100">
            <AnimatedCounter start={50} end={120} />
            <p className="text-center text-xl md:text-2xl font-bold leading-tight">
              PROGRAMS <br />&amp; EVENTS
            </p>
          </div>

          {/* Card 3: 10+ Community Partners */}
          <div className="bg-white h-full flex flex-col items-center justify-center gap-4 shadow-lg shadow-indigo-500/30 rounded-3xl py-10 px-6 border border-gray-100">
            <AnimatedCounter start={20} end={68}/>
            <p className="text-center text-xl md:text-2xl font-bold leading-tight">
              COMMUNITY <br /> PARTNERS
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Number;