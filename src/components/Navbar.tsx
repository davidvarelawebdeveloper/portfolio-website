"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaBars, FaTimes, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { useTheme } from "@/components/ThemeProvider";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { darkMode } = useTheme();

  return (
    <>
      {/* Blur Background Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black opacity-75 backdrop-blur-md z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      <nav className={`fixed top-0 left-0 w-full shadow-lg z-50 ${darkMode ? "bg-gray-900 text-white" : "bg-white text-black"}`} role="navigation" aria-label="Main Navigation">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <Link href="/" className="cursor-pointer flex" aria-label="go to homepage">
                <motion.span className="text-3xl font-bold">D</motion.span>
                <motion.span className="text-3xl font-bold ml-1">V</motion.span>
              </Link>
            </div>

            {/* Navigation*/}
            <div className="hidden md:flex flex-1 justify-center space-x-6 font-bold tracking-wider">
            <Link href="/" className="hover:text-gray-400" aria-label="Go to Home Page">Home</Link>
            <Link href="/work-experience" className="hover:text-gray-400" aria-label="View my Work Experience">Work Experience</Link>
            <Link href="/interests" className="hover:text-gray-400" aria-label="See my Certifications and Interests">Certifications & Interests</Link>
            <Link href="/contact" className="hover:text-gray-400" aria-label="Go to Contact Page">Contact</Link>
            </div>

            {/* Social Icons */}
            <div className="hidden md:flex space-x-4 items-center">
            <a 
              href="https://linkedin.com/in/david-varela-f" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Connect with me on LinkedIn"
            >
              <FaLinkedin size={24} className="hover:text-gray-400" />
            </a>

            <Link href="/contact" aria-label="Send me an email">
              <FaEnvelope size={24} className="hover:text-gray-400" />
            </Link>
            </div>

            {/* Hamburger Icon */}
            <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="focus:outline-none z-50"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen ? "true" : "false"}
              aria-controls="mobile-menu"
            >
              {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div 
            id="mobile-menu"
            className={`md:hidden bg-gray-800 text-white absolute w-full top-16 left-0 shadow-lg z-50`}
            role="menu"
          >
            <div className="flex flex-col space-y-4 py-6 px-6 text-center">
              <Link href="/" className="hover:text-gray-400" onClick={() => setIsOpen(false)} role="menuitem">Home</Link>
              <Link href="/work-experience" className="hover:text-gray-400" onClick={() => setIsOpen(false)} role="menuitem">Work Experience</Link>
              <Link href="/interests" className="hover:text-gray-400" onClick={() => setIsOpen(false)} role="menuitem">Interests & Certifications</Link>
              <Link href="/contact" className="hover:text-gray-400" onClick={() => setIsOpen(false)} role="menuitem">Contact</Link>
              
              {/* Centered Icons */}
              <div className="flex justify-center space-x-4 mt-4">
                <a href="https://linkedin.com/in/david-varela-f" target="_blank" rel="noopener noreferrer" aria-label="Connect with me on LinkedIn">
                  <FaLinkedin size={24} className="hover:text-gray-400" onClick={() => setIsOpen(false)} />
                </a>
                <Link href="/contact" aria-label="Send me an email">
                  <FaEnvelope size={24} className="hover:text-gray-400" onClick={() => setIsOpen(false)} />
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
