"use client";
import { useState } from "react";
import Link from "next/link";

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        subject: "",
        service: "",
        message: ""
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate form submission
        await new Promise(resolve => setTimeout(resolve, 1000));
        setIsSubmitting(false);
        setSubmitted(true);
    };

    const services = [
        "VIP Signals",
        "Prop Firm Passing",
        "Real Account Management",
        "Automated Trading",
        "One-to-One Consultation",
        "Other"
    ];

    return (
        <main className="min-h-screen">
            {/* Hero Section */}
            <section className="relative py-20 bg-gradient-to-br from-[#111924] to-[#1e293b] overflow-hidden">
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 rounded-full bg-[#4d63e3]/20 blur-3xl"></div>
                    <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full bg-[#7e8ff5]/20 blur-2xl"></div>
                </div>

                <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
                    <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
                        Get in Touch
                    </h1>
                    <p className="text-gray-300 text-lg max-w-2xl mx-auto">
                        Have questions about our services? Ready to start your trading journey? We're here to help. Reach out and our team will get back to you promptly.
                    </p>
                </div>
            </section>

            {/* Contact Section */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Contact Form */}
                        <div className="bg-[#f9fafb] rounded-2xl p-8 shadow-sm">
                            <h2 className="text-2xl font-bold text-[#111924] mb-6">
                                Send Us a Message
                            </h2>

                            {submitted ? (
                                <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
                                    <div className="text-4xl mb-4">✅</div>
                                    <h3 className="text-xl font-bold text-green-800 mb-2">Message Sent!</h3>
                                    <p className="text-green-700 mb-4">
                                        Thank you for contacting us. We'll get back to you within 24 hours.
                                    </p>
                                    <button
                                        onClick={() => {
                                            setSubmitted(false);
                                            setFormData({ name: "", email: "", phone: "", subject: "", service: "", message: "" });
                                        }}
                                        className="text-[#4d63e3] font-medium hover:underline"
                                    >
                                        Send another message
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-5">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                        <div>
                                            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                                                Full Name *
                                            </label>
                                            <input
                                                type="text"
                                                id="name"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                required
                                                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#4d63e3] focus:ring-2 focus:ring-[#4d63e3]/20 outline-none transition"
                                                placeholder="Your name"
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                                                Email Address *
                                            </label>
                                            <input
                                                type="email"
                                                id="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#4d63e3] focus:ring-2 focus:ring-[#4d63e3]/20 outline-none transition"
                                                placeholder="you@example.com"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                        <div>
                                            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                                                Phone Number
                                            </label>
                                            <input
                                                type="tel"
                                                id="phone"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#4d63e3] focus:ring-2 focus:ring-[#4d63e3]/20 outline-none transition"
                                                placeholder="+1 (555) 000-0000"
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-1">
                                                Service Interested In
                                            </label>
                                            <select
                                                id="service"
                                                name="service"
                                                value={formData.service}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#4d63e3] focus:ring-2 focus:ring-[#4d63e3]/20 outline-none transition bg-white"
                                            >
                                                <option value="">Select a service</option>
                                                {services.map((service) => (
                                                    <option key={service} value={service}>{service}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>

                                    <div>
                                        <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
                                            Subject *
                                        </label>
                                        <input
                                            type="text"
                                            id="subject"
                                            name="subject"
                                            value={formData.subject}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#4d63e3] focus:ring-2 focus:ring-[#4d63e3]/20 outline-none transition"
                                            placeholder="How can we help?"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                                            Message *
                                        </label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                            rows={5}
                                            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#4d63e3] focus:ring-2 focus:ring-[#4d63e3]/20 outline-none transition resize-none"
                                            placeholder="Tell us more about your inquiry..."
                                        ></textarea>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full py-4 bg-[#4d63e3] text-white font-bold rounded-lg shadow-lg hover:bg-[#111924] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {isSubmitting ? "Sending..." : "Send Message"}
                                    </button>
                                </form>
                            )}
                        </div>

                        {/* Contact Info */}
                        <div className="space-y-8">
                            <div>
                                <h2 className="text-2xl font-bold text-[#111924] mb-6">
                                    Contact Information
                                </h2>
                                <p className="text-gray-600 mb-8">
                                    Reach out through any of the channels below. We typically respond within 24 hours.
                                </p>
                            </div>

                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-[#4d63e3]/10 flex items-center justify-center flex-shrink-0">
                                        <span className="text-2xl">📧</span>
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-[#111924] mb-1">Email</h3>
                                        <a href="mailto:support@yoforex.com" className="text-[#4d63e3] hover:underline">
                                            support@yoforex.com
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-[#25D366]/10 flex items-center justify-center flex-shrink-0">
                                        <span className="text-2xl">💬</span>
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-[#111924] mb-1">WhatsApp</h3>
                                        <a
                                            href="https://wa.me/"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-[#25D366] hover:underline"
                                        >
                                            Chat with us on WhatsApp
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-[#0088cc]/10 flex items-center justify-center flex-shrink-0">
                                        <span className="text-2xl">📱</span>
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-[#111924] mb-1">Telegram</h3>
                                        <a
                                            href="https://t.me/"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-[#0088cc] hover:underline"
                                        >
                                            Join our Telegram Channel
                                        </a>
                                    </div>
                                </div>
                            </div>

                            {/* Business Hours */}
                            <div className="bg-[#f9fafb] rounded-2xl p-6 mt-8">
                                <h3 className="font-bold text-[#111924] mb-4 flex items-center gap-2">
                                    <span className="text-xl">🕐</span>
                                    Business Hours
                                </h3>
                                <div className="space-y-2 text-gray-600">
                                    <div className="flex justify-between">
                                        <span>Monday - Friday</span>
                                        <span className="font-medium">24 Hours</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Saturday - Sunday</span>
                                        <span className="font-medium">24 Hours</span>
                                    </div>
                                    <p className="text-sm text-gray-500 mt-3">
                                        *Response times may vary on weekends
                                    </p>
                                </div>
                            </div>

                            {/* Quick Links */}
                            <div className="bg-gradient-to-br from-[#4d63e3] to-[#7e8ff5] rounded-2xl p-6 text-white">
                                <h3 className="font-bold mb-4">Quick Links</h3>
                                <div className="space-y-2">
                                    <Link href="/services/vip-signals" className="block hover:underline">
                                        → VIP Signals
                                    </Link>
                                    <Link href="/services/prop-firm-passing" className="block hover:underline">
                                        → Prop Firm Passing
                                    </Link>
                                    <Link href="/services/real-account-management" className="block hover:underline">
                                        → Account Management
                                    </Link>
                                    <Link href="/services/automated-trading" className="block hover:underline">
                                        → Automated Trading
                                    </Link>
                                    <Link href="/services/one-to-one-consultation" className="block hover:underline">
                                        → One-to-One Consultation
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
