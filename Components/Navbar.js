"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";

const Navbar = () => {
  return (
    <nav className="h-20 bg-gradient-to-r from-blue-600 to-blue-500 text-white flex justify-between items-center px-6 md:px-12 shadow-lg backdrop-blur-md sticky top-0 z-50">
      <div className="logo font-extrabold text-2xl flex items-center gap-3">
        <Image
          src="/beta.png"
          alt="BitLinks Logo"
          width={36}
          height={36}
          className="rounded-md"
        />
        <Link href="/" className="hover:text-blue-200 transition-colors duration-200">
          BitLinks
        </Link>
      </div>

      <ul className="hidden md:flex items-center gap-8 font-medium">
        <Link href="/" className="hover:text-blue-200 transition-colors duration-200">
          Home
        </Link>
        <Link href="/about" className="hover:text-blue-200 transition-colors duration-200">
          About
        </Link>
        <Link href="/contact" className="hover:text-blue-200 transition-colors duration-200">
          Contact
        </Link>
        <Link href="/shorten" className="hover:text-blue-200 transition-colors duration-200">
          Shorten
        </Link>

        <div className="flex gap-3">
          <Link href="/shorten">
            <button className="bg-gradient-to-r from-blue-400 to-blue-600 hover:from-blue-500 hover:to-blue-700 text-white font-semibold px-5 py-2 rounded-xl shadow-md transition-all duration-300 hover:scale-[1.05]">
              Try Now
            </button>
          </Link>

          <Link href="https://github.com" target="_blank">
            <button className="bg-transparent border border-white hover:bg-white hover:text-blue-600 text-white font-semibold px-5 py-2 rounded-xl shadow-md transition-all duration-300 hover:scale-[1.05]">
              GitHub
            </button>
          </Link>
        </div>
      </ul>
    </nav>
  );
};

export default Navbar;
