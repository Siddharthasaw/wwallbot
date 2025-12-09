"use client";
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const services = [
    { name: "VIP Signals", href: "/services/vip-signals" },
    { name: "Prop Firm Passing", href: "/services/prop-firm-passing" },
    { name: "Account Management", href: "/services/real-account-management" },
    { name: "Automated Trading", href: "/services/automated-trading" },
    { name: "One-to-One Consultation", href: "/services/one-to-one-consultation" },
  ];

  return (
    <header className="bg-white shadow-md w-full px-4 py-4 sticky top-0 z-50">
      <nav className="max-w-[1800px] mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Link href="/">
            <Image 
              src="/logo.png" 
              alt="yoforex Logo" 
              width={150} 
              height={145}
              priority
              className="object-contain"
            />
          </Link>
        </div>
        
        {/* Desktop Nav */}
        <ul className="hidden lg:flex items-center gap-7 ml-12 text-base font-semibold">
          <li>
            <Link href="/" className="text-[#4d63e3] hover:text-[#111924] transition">Home</Link>
          </li>
          <li className="relative group">
            <button className="text-[#111924] hover:text-[#4d63e3] transition flex items-center gap-1">
              Services
              <svg className="w-4 h-4 transition-transform group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <div className="invisible group-hover:visible opacity-0 group-hover:opacity-100 absolute left-0 mt-2 w-56 bg-white border border-gray-100 rounded-xl shadow-xl transition-all duration-200 transform translate-y-2 group-hover:translate-y-0">
              {services.map((service) => (
                <Link 
                  key={service.href}
                  href={service.href} 
                  className="block px-4 py-3 text-[#111924] hover:text-[#4d63e3] hover:bg-gray-50 first:rounded-t-xl last:rounded-b-xl transition"
                >
                  {service.name}
                </Link>
              ))}
            </div>
          </li>
          <li>
            <Link href="/about" className="text-[#111924] hover:text-[#4d63e3] transition">About Us</Link>
          </li>
          <li>
            <Link href="/education" className="text-[#111924] hover:text-[#4d63e3] transition">Education</Link>
          </li>
          <li>
            <Link href="/contact" className="text-[#111924] hover:text-[#4d63e3] transition">Contact</Link>
          </li>
        </ul>
        
        {/* Login & Demo */}
        <div className="hidden lg:flex items-center gap-4 ml-auto">
          <Link href="/login" className="flex items-center text-[#111924] font-semibold border-b-2 border-[#4d63e3] px-2 py-1 hover:text-[#4d63e3] transition">
            <span className="mr-1">🔒</span>Login
          </Link>
          <Link href="/register" className="ml-2 px-6 py-2 bg-[#4d63e3] text-white font-semibold rounded hover:bg-[#111924] transition">
            GET STARTED
          </Link>
        </div>
        
        {/* Mobile Hamburger */}
        <button
          className="lg:hidden text-[#4d63e3] ml-2 focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg width="32" height="32" fill="none"><rect width="32" height="32" rx="8" fill="#4d63e3"/><path stroke="#fff" strokeWidth="2" strokeLinecap="round" d="M10 13h12M10 17h12"/></svg>
        </button>
      </nav>
      
      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed top-0 left-0 w-full h-screen bg-white z-30 flex flex-col items-center pt-20 gap-4 text-lg font-semibold overflow-y-auto">
          {/* Close Button */}
          <button 
            className="absolute top-4 right-4 text-[#4d63e3]" 
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <svg width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          
          <Link href="/" className="text-[#4d63e3]" onClick={() => setMenuOpen(false)}>Home</Link>
          
          {/* Mobile Services */}
          <div className="flex flex-col items-center gap-2">
            <span className="text-[#111924] font-bold">Services</span>
            {services.map((service) => (
              <Link 
                key={service.href}
                href={service.href} 
                className="text-[#666] hover:text-[#4d63e3] text-base"
                onClick={() => setMenuOpen(false)}
              >
                {service.name}
              </Link>
            ))}
          </div>
          
          <Link href="/about" className="text-[#111924] hover:text-[#4d63e3]" onClick={() => setMenuOpen(false)}>About Us</Link>
          <Link href="/education" className="text-[#111924] hover:text-[#4d63e3]" onClick={() => setMenuOpen(false)}>Education</Link>
          <Link href="/contact" className="text-[#111924] hover:text-[#4d63e3]" onClick={() => setMenuOpen(false)}>Contact</Link>
          
          <Link href="/login" className="flex items-center text-[#111924] font-semibold border-b-2 border-[#4d63e3] px-2 py-1 hover:text-[#4d63e3]" onClick={() => setMenuOpen(false)}>
            <span className="mr-1">🔒</span>Login
          </Link>
          <Link href="/register" className="mt-3 px-8 py-3 bg-[#4d63e3] text-white font-semibold rounded hover:bg-[#111924] transition" onClick={() => setMenuOpen(false)}>
            GET STARTED
          </Link>
        </div>
      )}
    </header>
  );
}
