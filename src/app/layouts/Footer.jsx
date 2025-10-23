"use client";
import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#111924] text-white pt-12 pb-6 px-4">
      <div className="max-w-[1500px] mx-auto flex flex-col lg:flex-row justify-between items-start gap-8">
        
        {/* Brand Section */}
        <div>
          <div className="flex items-center mb-3">
            <Image src="/logo.png" alt="Wwallbot Logo" width={145} height={145} className="mr-2"/>
          
          </div>
          <p className="text-sm opacity-80 mb-4 max-w-xs">
            Trade Smart. Grow Fast. The trusted forex broker for traders who demand transparency, speed, and global support.
          </p>
          <div className="flex gap-3 mt-2">
            <a href="#" className="hover:text-[#4d63e3]"><svg width="20" height="20" fill="currentColor"><circle cx="10" cy="10" r="9" /></svg></a>
            <a href="#" className="hover:text-[#4d63e3]"><svg width="20" height="20" fill="currentColor"><rect x="4" y="4" width="12" height="12" /></svg></a>
            <a href="#" className="hover:text-[#4d63e3]"><svg width="20" height="20" fill="currentColor"><path d="M4 16v-8a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8"/></svg></a>
          </div>
        </div>

        {/* Explore/Links */}
        <div>
          <div className="font-semibold mb-3">Explore</div>
          <ul className="space-y-2 text-sm">
            <li><Link href="/" className="hover:text-[#4d63e3]">Home</Link></li>
            <li><Link href="/markets" className="hover:text-[#4d63e3]">Markets</Link></li>
            <li><Link href="/about" className="hover:text-[#4d63e3]">About Us</Link></li>
            <li><Link href="/education" className="hover:text-[#4d63e3]">Education</Link></li>
            <li><Link href="/blog" className="hover:text-[#4d63e3]">Blog</Link></li>
          </ul>
        </div>



   <div>
          <div className="font-semibold mb-3">Explore</div>
          <ul className="space-y-2 text-sm">
            <li><Link href="/" className="hover:text-[#4d63e3]">Home</Link></li>
            <li><Link href="/markets" className="hover:text-[#4d63e3]">Markets</Link></li>
            <li><Link href="/about" className="hover:text-[#4d63e3]">About Us</Link></li>
            <li><Link href="/education" className="hover:text-[#4d63e3]">Education</Link></li>
            <li><Link href="/blog" className="hover:text-[#4d63e3]">Blog</Link></li>
          </ul>
        </div>



        {/* Policies */}
        <div>
          <div className="font-semibold mb-3">Policies</div>
          <ul className="space-y-2 text-sm">
            <li><Link href="/terms" className="hover:text-[#4d63e3]">Terms & Conditions</Link></li>
            <li><Link href="/privacy" className="hover:text-[#4d63e3]">Privacy Policy</Link></li>
            <li><Link href="/risk" className="hover:text-[#4d63e3]">Risk Disclosure</Link></li>
            <li><Link href="/aml" className="hover:text-[#4d63e3]">AML/KYC Policy</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <div className="font-semibold mb-3">Contact</div>
          <p className="text-sm opacity-80">support@wwallbot.com</p>
          <Link href="/contact" className="text-sm opacity-80 hover:text-[#4d63e3] block mt-2">
            Contact Page →
          </Link>
          <a href="https://wa.me/" target="_blank" className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#4d63e3] text-white font-semibold text-sm shadow hover:bg-[#1996c7] transition">
            <svg width="18" height="18" fill="currentColor"><circle cx="9" cy="9" r="8" /></svg> Chat on WhatsApp
          </a>
        </div>
      </div>
      <hr className="my-8 border-gray-700" />
      <div className="text-center text-xs text-white opacity-60">
        &copy; {new Date().getFullYear()} Wwallbot. All rights reserved.
      </div>
    </footer>
  );
}
