import React from "react";
import vid from "../assets/Video/SSP Women's Programme - Multicultural Women's Breakfast 22 June 2023.mp4";

const VideoPlay = () => {
  return (
    <div className="relative w-full h-screen overflow-hidden">
      <video
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        controls={false}
      >
        <source src={vid} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Optional Dark Overlay for better text visibility later */}
      <div className="absolute inset-0 bg-black/30"></div>
    </div>
  );
};

export default VideoPlay;