"use client";
import Link from "next/link";

export default function CtaBanner() {
  return (
    <section className="w-full py-20 bg-gradient-to-r from-[#4d63e3] to-[#7e8ff5] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-64 h-64 rounded-full bg-white/10 blur-3xl"></div>
          <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-48 h-48 rounded-full bg-white/10 blur-2xl"></div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 relative z-10 text-center">
        <h2 className="text-white text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
          Ready to Start Your Trading Journey?
        </h2>
        <p className="text-white/90 text-lg sm:text-xl mb-10 max-w-2xl mx-auto">
          Join thousands of successful traders and take your trading to the next level with our expert-led solutions.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/contact"
            className="px-8 py-4 bg-white text-[#4d63e3] font-bold rounded-lg shadow-lg hover:bg-gray-100 transition-all duration-300 hover:transform hover:-translate-y-1"
          >
            Get Started Now
          </Link>
          <Link
            href="/contact"
            className="px-8 py-4 bg-transparent text-white font-bold rounded-lg border-2 border-white hover:bg-white hover:text-[#4d63e3] transition-all duration-300 hover:transform hover:-translate-y-1"
          >
            Contact Us
          </Link>
        </div>

        {/* Additional trust element */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-white/80 text-sm">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>No hidden fees</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>Expert support</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>Money-back guarantee</span>
          </div>
        </div>
      </div>
    </section>
  );
}
