import React, { useEffect, useState } from "react";
import c1 from "../assets/images/c1.png";
import c2 from "../assets/images/c2.png";
import c3 from "../assets/images/c3.png";
import c4 from "../assets/images/c4.jpg";
import c5 from "../assets/images/c5.png";
import c6 from "../assets/images/c6.png";
import c7 from "../assets/images/c7.png";
import c8 from "../assets/images/c8.png";
import c9 from "../assets/images/c9.png";
import c10 from "../assets/images/c10.png";
import c11 from "../assets/images/c11.png";
import c12 from "../assets/images/c12.png";

const Carousel = () => {
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    }, 3000);

    return () => clearInterval(interval);
  }, []);
  const [current, setCurrent] = useState(0);

  const images = [c1, c2, c3, c4, c5, c6, c7, c8, c9, c10, c11, c12];

  const prevSlide = () => {
    setCurrent(current === 0 ? images.length - 1 : current - 1);
  };

  const nextSlide = () => {
    setCurrent(current === images.length - 1 ? 0 : current + 1);
  };

  return (
    <div className="relative  flex justify-center bg-[#f1e6fc] pb-8 border-b-3 border-gray-900 p-3">
      {/* Carousel images */}
      {images.map((img, index) => (
        <img
          key={index}
          src={img}
          className={`md:w-280 md:h-135 object-fit rounded-2xl transition-all duration-1000 ${
            index === current ? "block" : "hidden"
          }`}
          alt={`Slide ${index + 1}`}
        />
      ))}

      {/* Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 bg-black/50 p-2 rounded-full my-[-15px]">
        {images.map((_, index) => (
          <span
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full cursor-pointer ${
              current === index ? "bg-white" : "bg-white/40"
            }`}
          ></span>
        ))}
      </div>
    </div>
  );
};

export default Carousel;
