import Link from "next/link";
import { FaLinkedin, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="w-full bg-gray-800 text-gray-300 py-10" role="contentinfo">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-6 md:px-0 text-center">
        
        {/* Navigation Links */}
        <div aria-labelledby="quick-links-heading">
          <h3 id="quick-links-heading" className="text-lg font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/" className="hover:text-white transition" aria-label="Go to Home Page">Home</Link>
            </li>
            <li>
              <Link href="/work-experience" className="hover:text-white transition" aria-label="View my Work Experience">Work Experience</Link>
            </li>
            <li>
              <Link href="/interests" className="hover:text-white transition" aria-label="See my Interests and Hobbies">Interests & Hobbies</Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white transition" aria-label="Go to Contact Page">Contact</Link>
            </li>
          </ul>
        </div>

        {/* Social & Contact */}
        <div aria-labelledby="connect-heading">
          <h3 id="connect-heading" className="text-lg font-semibold text-white mb-4">Connect</h3>
          <ul className="space-y-2 text-sm">
            <li className="flex justify-center items-center gap-2">
              <FaLinkedin className="text-blue-400" />
              <a href="https://www.linkedin.com/in/david-varela-f/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition" aria-label="Connect with me on LinkedIn (opens in a new tab)">
                david-varela-f
              </a>
            </li>
            <li className="flex justify-center items-center gap-2">
              <FaEnvelope className="text-gray-400" />
              <a href="mailto:work@davidvarela.co.uk" className="hover:text-white transition" aria-label="Send me an email at work@davidvarela.co.uk (opens me in your email)">
                work@davidvarela.co.uk
              </a>
            </li>
          </ul>
        </div>

        {/* Resources */}
        <div aria-labelledby="resources-heading">
          <h3 id="resources-heading" className="text-lg font-semibold text-white mb-4">Resources</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="https://developer.mozilla.org/en-US/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition" aria-label="Visit MDN Documentation (opens in a new tab)">
                MDN Docs
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition" aria-label="Visit React Official Documentation (opens in a new tab)">
                React Official Docs
              </a>
            </li>
            <li>
              <a href="https://tailwindcss.com/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition" aria-label="Visit TailwindCSS Official Site (opens in a new tab)">
                TailwindCSS
              </a>
            </li>
          </ul>
        </div>

      </div>

      {/* Copyright */}
      <div className="text-center text-sm text-gray-500 mt-8" aria-label="Copyright information">
        © {new Date().getFullYear()} David Varela. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
