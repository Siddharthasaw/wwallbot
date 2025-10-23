"use client";
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-md w-full px-4 py-4 sticky top-0 z-50">
      <nav className=" max-w-[1800px] mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Image 
            src="/logo.png" 
            alt="Wwallbot Logo" 
            width={150} 
            height={145}
            priority
            className="object-contain"
          />
        </div>
        {/* Desktop Nav */}
        <ul className="hidden lg:flex items-center gap-7 ml-12 text-base font-semibold">
          <li>
            <Link href="/" className="text-[#4d63e3]">Home</Link>
          </li>
          <li>
            <Link href="/markets" className="text-[#111924] hover:text-[#4d63e3] transition">Markets</Link>
          </li>
          <li className="relative group">
            <button className="text-[#111924] hover:text-[#4d63e3] transition">Company ▾</button>
            <div className="hidden group-hover:block absolute left-0 mt-2 w-36 bg-white border rounded shadow-md">
              <Link href="/about" className="block px-4 py-2 text-[#111924] hover:text-[#4d63e3]">About Us</Link>
              <Link href="/careers" className="block px-4 py-2 text-[#111924] hover:text-[#4d63e3]">Careers</Link>
            </div>
          </li>
          <li>
            <Link href="/education" className="text-[#111924] hover:text-[#4d63e3] transition">Education</Link>
          </li>
          <li className="relative group">
            <button className="text-[#111924] hover:text-[#4d63e3] transition">Resources ▾</button>
            <div className="hidden group-hover:block absolute left-0 mt-2 w-36 bg-white border rounded shadow-md">
              <Link href="/blog" className="block px-4 py-2 text-[#111924] hover:text-[#4d63e3]">Blog</Link>
              <Link href="/faq" className="block px-4 py-2 text-[#111924] hover:text-[#4d63e3]">FAQ</Link>
            </div>
          </li>
        </ul>
        {/* Login & Demo */}
        <div className="hidden lg:flex items-center gap-4 ml-auto">
          <Link href="/login" className="flex items-center text-[#111924] font-semibold border-b-2 border-[#4d63e3] px-2 py-1 hover:text-[#4d63e3] transition">
            <span className="mr-1">🔒</span>Login
          </Link>
          <Link href="/request-demo" className="ml-2 px-6 py-2 bg-[#4d63e3] text-white font-semibold rounded hover:bg-[#4d63e3] transition">
            REQUEST A DEMO
          </Link>
        </div>
        {/* Mobile Hamburger */}
        <button
          className="lg:hidden text-[#4d63e3] ml-2 focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <svg width="32" height="32" fill="none"><rect width="32" height="32" rx="8" fill="#4d63e3"/><path stroke="#fff" strokeWidth="2" strokeLinecap="round" d="M10 13h12M10 17h12"/></svg>
        </button>
      </nav>
      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed top-0 left-0 w-full h-screen bg-white z-30 flex flex-col items-center pt-24 gap-6 text-lg font-semibold">
          <Link href="/" className="text-[#4d63e3]" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link href="/markets" className="text-[#111924] hover:text-[#4d63e3]" onClick={() => setMenuOpen(false)}>Markets</Link>
          <Link href="/about" className="text-[#111924] hover:text-[#4d63e3]" onClick={() => setMenuOpen(false)}>About Us</Link>
          <Link href="/careers" className="text-[#111924] hover:text-[#4d63e3]" onClick={() => setMenuOpen(false)}>Careers</Link>
          <Link href="/education" className="text-[#111924] hover:text-[#4d63e3]" onClick={() => setMenuOpen(false)}>Education</Link>
          <Link href="/blog" className="text-[#111924] hover:text-[#4d63e3]" onClick={() => setMenuOpen(false)}>Blog</Link>
          <Link href="/faq" className="text-[#111924] hover:text-[#4d63e3]" onClick={() => setMenuOpen(false)}>FAQ</Link>
          <Link href="/login" className="flex items-center text-[#111924] font-semibold border-b-2 border-[#4d63e3] px-2 py-1 hover:text-[#4d63e3]" onClick={() => setMenuOpen(false)}>
            <span className="mr-1">🔒</span>Login
          </Link>
          <Link href="/request-demo" className="mt-3 px-8 py-3 bg-[#4d63e3] text-white font-semibold rounded hover:bg-[#4d63e3] transition" onClick={() => setMenuOpen(false)}>
            REQUEST A DEMO
          </Link>
        </div>
      )}
    </header>
  );
}
