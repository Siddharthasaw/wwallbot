"use client";
import Image from "next/image";
import Link from "next/link";

const team = [
    { name: "Alex Chen", role: "CEO & Founder", icon: "👨‍💼" },
    { name: "Sarah Johnson", role: "Head of Trading", icon: "📊" },
    { name: "Michael Roberts", role: "Lead Analyst", icon: "🧠" },
    { name: "David Kim", role: "Tech Lead", icon: "💻" },
];

const stats = [
    { value: "5000+", label: "Active Traders" },
    { value: "14", label: "Expert Analysts" },
    { value: "$10M+", label: "Generated Profits" },
    { value: "98%", label: "Client Satisfaction" },
];

export default function AboutPage() {
    return (
        <main className="min-h-screen">
            {/* Hero */}
            <section className="relative py-20 bg-gradient-to-br from-[#111924] to-[#1e293b] overflow-hidden">
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 rounded-full bg-[#4d63e3]/20 blur-3xl"></div>
                </div>
                <div className="max-w-5xl mx-auto px-4 relative z-10 text-center">
                    <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
                        About yoforex
                    </h1>
                    <p className="text-gray-300 text-lg max-w-2xl mx-auto">
                        We're a team of passionate traders and technologists dedicated to helping you succeed in the financial markets.
                    </p>
                </div>
            </section>

            {/* Mission */}
            <section className="py-20 bg-white">
                <div className="max-w-6xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl font-bold text-[#111924] mb-6">Our Mission</h2>
                            <p className="text-gray-600 mb-4">
                                At yoforex, we believe everyone deserves access to professional-grade trading tools and expertise. Our mission is to democratize trading success by providing premium signals, cutting-edge automation, and personalized coaching.
                            </p>
                            <p className="text-gray-600 mb-6">
                                Founded by experienced traders who understand the challenges of navigating financial markets, we've built a platform that combines human expertise with advanced technology.
                            </p>
                            <Link href="/contact" className="inline-block px-6 py-3 bg-[#4d63e3] text-white font-semibold rounded-lg hover:bg-[#111924] transition">
                                Get in Touch
                            </Link>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            {stats.map((stat, i) => (
                                <div key={i} className="bg-[#f9fafb] rounded-xl p-6 text-center border border-gray-100">
                                    <div className="text-3xl font-bold text-[#4d63e3] mb-2">{stat.value}</div>
                                    <div className="text-gray-600 text-sm">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="py-20 bg-[#f9fafb]">
                <div className="max-w-6xl mx-auto px-4">
                    <h2 className="text-3xl font-bold text-[#111924] text-center mb-12">Our Values</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { icon: "🛡️", title: "Transparency", desc: "No hidden fees, honest performance reporting, and clear communication." },
                            { icon: "🎯", title: "Excellence", desc: "Continuous improvement and commitment to delivering the best results." },
                            { icon: "🤝", title: "Trust", desc: "Building long-term relationships based on integrity and reliability." },
                        ].map((value, i) => (
                            <div key={i} className="bg-white rounded-xl p-6 text-center shadow-sm border border-gray-100">
                                <div className="text-4xl mb-4">{value.icon}</div>
                                <h3 className="text-xl font-bold text-[#111924] mb-2">{value.title}</h3>
                                <p className="text-gray-600 text-sm">{value.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="py-20 bg-white">
                <div className="max-w-6xl mx-auto px-4">
                    <h2 className="text-3xl font-bold text-[#111924] text-center mb-12">Meet Our Team</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {team.map((member, i) => (
                            <div key={i} className="text-center">
                                <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-[#4d63e3] to-[#7e8ff5] flex items-center justify-center text-4xl mb-4">
                                    {member.icon}
                                </div>
                                <h3 className="font-bold text-[#111924]">{member.name}</h3>
                                <p className="text-gray-500 text-sm">{member.role}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-16 bg-[#111924]">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold text-white mb-6">Ready to Start Your Journey?</h2>
                    <Link href="/contact" className="inline-block px-8 py-4 bg-[#4d63e3] text-white font-bold rounded-lg hover:bg-[#7e8ff5] transition">
                        Contact Us
                    </Link>
                </div>
            </section>
        </main>
    );
}
