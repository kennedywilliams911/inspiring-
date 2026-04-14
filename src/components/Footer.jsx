import React from "react";
import logo from "../assets/images/logo.png";
import SocialDock from "./SocialDock";

const Footer = () => {
  return (
    <footer className="bg-[#f1e6fc] border-t border-purple-200 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
          {/* Logo Section */}
          <div className="flex justify-center md:justify-start">
            <img
              src={logo}
              alt="Inspiring Women Collective Logo"
              className="h-14 w-auto"
            />
          </div>

          <div className="grid grid-cols-2 gap-8 text-center md:text-left">
            <div className="space-y-3 font-medium">
              <a href="#" className="block hover:text-[#7c3aed] transition">
                Home
              </a>
              <a
                href="https://www.elisavalentistudio.com/programs"
                className="block hover:text-[#7c3aed] transition"
              >
                Programs
              </a>
              <a
                href="https://www.elisavalentistudio.com/paintings"
                className="block hover:text-[#7c3aed] transition"
              >
                Events
              </a>
            </div>
            <div className="space-y-3 font-medium">
              <a
                href="https://www.elisavalentistudio.com/testimonials"
                className="block hover:text-[#7c3aed] transition"
              >
                Get Involved
              </a>
              <a
                href="https://www.elisavalentistudio.com/about"
                className="block hover:text-[#7c3aed] transition"
              >
                About Us
              </a>
              <a
                href="mailto:info@yourdomain.com"
                className="block hover:text-[#7c3aed] transition"
              >
                Contact
              </a>
            </div>
          </div>

          <div className="flex flex-col items-center md:items-end gap-6">
            <SocialDock />
            <p className="text-sm text-gray-600 text-center md:text-right">
              © 2026 Inspiring Women Collective. All Rights Reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
