 import React from "react";
import { FaFacebookF, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-t from-[#0f172a] to-[#1e293b] text-white mt-auto relative">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-10">
        
        
        <div className="space-y-4">
          <h2 className="text-3xl font-extrabold text-cyan-400 tracking-wide">ShopVerse</h2>
          <p className="text-slate-300 text-sm md:text-base leading-relaxed">
            Your ultimate destination for amazing products, exclusive deals, and an unforgettable shopping experience.
          </p>
          <div className="flex items-center gap-4 mt-4">
             
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white/10 hover:bg-white/20 p-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-cyan-400/50"
            >
              <FaFacebookF className="text-cyan-400 group-hover:scale-110 transform transition duration-300" />
            </a>

             
            <a
              href="https://www.instagram.com/yourownavi"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white/10 hover:bg-white/20 p-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-pink-400/50"
            >
              <FaInstagram className="text-pink-400 group-hover:scale-110 transform transition duration-300" />
            </a>

             
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white/10 hover:bg-white/20 p-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-blue-400/50"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5 text-white group-hover:text-blue-400 transition-transform duration-300 transform group-hover:scale-110"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M23 3L21 5L19 3L17 5L19 7L17 9L19 11L21 9L23 11L21 13L23 15L21 17L23 19L21 21L19 19L17 21L15 19L13 21L11 19L13 17L11 15L13 13L11 11L13 9L11 7L13 5L15 7L17 5L19 7L21 5L23 3Z" />
              </svg>
            </a>
          </div>
        </div>

         
        <div className="space-y-4">
          <h3 className="text-2xl font-semibold text-cyan-400">Quick Links</h3>
          <ul className="space-y-3">
            {["Home", "Products", "About", "Contact"].map((link, idx) => (
              <li key={idx}>
                <a
                  href={link === "Products" ? "/productlist" : `/${link.toLowerCase()}`}
                  className="relative inline-block text-slate-300 hover:text-white transition-all group"
                >
                  {link}
                  <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-cyan-400 transition-all group-hover:w-full"></span>
                </a>
              </li>
            ))}
          </ul>
        </div>

         
        <div className="space-y-4">
          <h3 className="text-2xl font-semibold text-cyan-400">Contact Us</h3>
          <p className="text-slate-300 hover:text-white transition-colors cursor-pointer">📍 123 ShopVerse Street, New Delhi, India</p>
          <p className="text-slate-300 hover:text-white transition-colors cursor-pointer">📞 +91 98765 43210</p>
          <p className="text-slate-300 hover:text-white transition-colors cursor-pointer">✉️ support@shopverse.com</p>
        </div>
      </div>

      <div className="border-t border-white/20 mt-12 py-6 text-center text-slate-400 text-sm md:text-base">
        © 2025 <span className="text-cyan-400 font-semibold">ShopVerse</span>. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
