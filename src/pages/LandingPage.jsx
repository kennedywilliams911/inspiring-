import React from "react";

// Import all components
import NavBar from "../components/NavBar";
import VideoPlay from "../components/VideoPlay";
import Number from "../components/Number";
import Number1 from "../components/Number1";
import Number2 from "../components/Number2";
import Number3 from "../components/Number3";
import Number4 from "../components/Number4";
import Carousel from "../components/Carousel";
import Footer from "../components/Footer";
import BackgroundImage from "../components/BackgroundImage";
// import BackgroundImage from "../components/BackgroundImage"; // Uncomment if still needed

const LandingPage = () => {
  return (
    <div className="w-full overflow-x-hidden">
      
      {/* Navigation */}
      <NavBar />


      {/* Hero Video Section */}
      <VideoPlay />

      
      {/* <BackgroundImage /> */}

      <BackgroundImage />


      {/* Stats / Numbers Section */}
      <Number />

      {/* Who We Are Section */}
      <Number1 />

      {/* Our Programs Section */}
      <Number2 />

      {/* Our Initiatives Section */}
      <Number3 />

      {/* Impactful Events Section */}
      <Number4 />

      {/* Carousel Section */}
      <Carousel />

      {/* Footer */}
      <Footer />
      
    </div>
  );
};

export default LandingPage;