import React, { useState } from "react";
import logo from "../assets/images/logo.png";

const NavBar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-[#f1e6fc] border-b border-purple-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <img
              src={logo}
              alt="Inspiring Women Collective Logo"
              className="h-12 w-auto cursor-pointer hover:scale-105 transition-transform"
            />
          </div>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-8 font-bold text-lg">
            <li>
              <a href="#" className="hover:text-[#7c3aed] transition-colors">
                Home
              </a>
            </li>
            <li>
              <a
                href="https://www.elisavalentistudio.com/programs"
                className="hover:text-[#7c3aed] transition-colors"
              >
                Programs
              </a>
            </li>
            <li>
              <a
                href="https://www.elisavalentistudio.com/paintings"
                className="hover:text-[#7c3aed] transition-colors"
              >
                Events
              </a>
            </li>
            <li>
              <a
                href="https://www.elisavalentistudio.com/testimonials"
                className="hover:text-[#7c3aed] transition-colors"
              >
                Get Involved
              </a>
            </li>
            <li>
              <a
                href="https://www.elisavalentistudio.com/about"
                className="hover:text-[#7c3aed] transition-colors"
              >
                About Us
              </a>
            </li>
            <li>
              <a
                href="mailto:info@yourdomain.com"
                className="hover:text-[#7c3aed] transition-colors"
              >
                Contact
              </a>
            </li>
          </ul>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-3xl text-gray-700 hover:text-[#7c3aed] transition"
            aria-label="Toggle menu"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden py-6 border-t border-purple-200">
            <div className="flex flex-col gap-6 text-center font-bold text-xl">
              <a href="#" className="hover:text-[#7c3aed] transition">
                Home
              </a>
              <a
                href="https://www.elisavalentistudio.com/programs"
                className="hover:text-[#7c3aed] transition"
              >
                Programs
              </a>
              <a
                href="https://www.elisavalentistudio.com/paintings"
                className="hover:text-[#7c3aed] transition"
              >
                Events
              </a>
              <a
                href="https://www.elisavalentistudio.com/testimonials"
                className="hover:text-[#7c3aed] transition"
              >
                Get Involved
              </a>
              <a
                href="https://www.elisavalentistudio.com/about"
                className="hover:text-[#7c3aed] transition"
              >
                About Us
              </a>
              <a
                href="mailto:info@yourdomain.com"
                className="hover:text-[#7c3aed] transition"
              >
                Contact
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default NavBar;
