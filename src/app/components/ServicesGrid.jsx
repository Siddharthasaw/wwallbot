"use client";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const services = [
  {
    title: "Web Development",
    desc: "Custom, fast, and SEO-friendly websites tailored to your brand.",
  },
  {
    title: "WordPress Solutions",
    desc: "Full WordPress development, custom themes & plugin integrations.",
  },
  {
    title: "Digital Marketing",
    desc: "Grow your brand with SEO, social media, and paid ad campaigns.",
  },
  {
    title: "Graphic Designing",
    desc: "Stunning branding, UI/UX, logos, and visual storytelling.",
  },
  {
    title: "Video Editing",
    desc: "Professional reels, ads & cinematic edits that convert.",
  },
  {
    title: "IT Services & Support",
    desc: "Full tech support, maintenance & infrastructure solutions.",
  },
];

export default function ServicesSection() {
  return (
    <section className="w-full bg-white py-16 px-4">
      <div className="max-w-[1300px] mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900">Our Services</h2>
          <p className="text-gray-500 mt-2">What we offer to grow your business</p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.3 }}
              className="relative bg-gradient-to-br from-gray-900 to-gray-800 text-white rounded-2xl shadow-lg overflow-hidden group"
            >
              <div className="p-8">
                <h3 className="text-2xl font-semibold mb-4">{service.title}</h3>
                <p className="text-gray-300 mb-6 opacity-80 group-hover:opacity-100 transition-all duration-300">
                  {service.desc}
                </p>
                <div className="opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 flex gap-3">
                  <button className="px-4 py-2 bg-white text-gray-900 text-sm rounded-lg font-medium hover:bg-gray-200 transition">
                    Learn More
                  </button>
                  <button className="px-4 py-2 border border-gray-400 text-gray-300 text-sm rounded-lg flex items-center gap-2 hover:bg-gray-700 transition">
                    Get Started <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Bottom Hover Accent Line */}
              <div className="absolute bottom-0 left-0 w-0 h-1 bg-blue-500 group-hover:w-full transition-all duration-300"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
