"use client";
import Link from "next/link";
import Image from "next/image";

const courses = [
    {
        title: "Forex Trading Fundamentals",
        description: "Master the basics of forex trading, currency pairs, and market dynamics.",
        level: "Beginner",
        duration: "4 hours",
        lessons: 12,
        icon: "📚",
    },
    {
        title: "Technical Analysis Masterclass",
        description: "Learn chart patterns, indicators, and price action strategies.",
        level: "Intermediate",
        duration: "6 hours",
        lessons: 18,
        icon: "📊",
    },
    {
        title: "Risk Management Essentials",
        description: "Protect your capital with proven risk management techniques.",
        level: "Beginner",
        duration: "3 hours",
        lessons: 8,
        icon: "🛡️",
    },
    {
        title: "Advanced Trading Strategies",
        description: "Scalping, swing trading, and position trading strategies.",
        level: "Advanced",
        duration: "8 hours",
        lessons: 24,
        icon: "🎯",
    },
    {
        title: "Trading Psychology",
        description: "Master your emotions and develop a winning trader mindset.",
        level: "All Levels",
        duration: "4 hours",
        lessons: 10,
        icon: "🧠",
    },
    {
        title: "Automated Trading & EAs",
        description: "Introduction to trading bots and Expert Advisors for MT4/MT5.",
        level: "Intermediate",
        duration: "5 hours",
        lessons: 15,
        icon: "🤖",
    },
];

export default function EducationPage() {
    return (
        <main className="min-h-screen">
            {/* Hero */}
            <section className="relative py-20 bg-gradient-to-br from-[#111924] to-[#1e293b] overflow-hidden">
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 rounded-full bg-[#4d63e3]/20 blur-3xl"></div>
                </div>
                <div className="max-w-5xl mx-auto px-4 relative z-10 text-center">
                    <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
                        Trading Education
                    </h1>
                    <p className="text-gray-300 text-lg max-w-2xl mx-auto">
                        Learn from the best. Our comprehensive courses cover everything from beginner basics to advanced trading strategies.
                    </p>
                </div>
            </section>

            {/* Courses */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-[#111924] mb-4">Our Courses</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            Structured learning paths designed by professional traders to accelerate your trading journey.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {courses.map((course, i) => (
                            <div key={i} className="bg-[#f9fafb] rounded-2xl p-6 border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                                <div className="text-4xl mb-4">{course.icon}</div>
                                <div className="flex items-center gap-2 mb-3">
                                    <span className={`text-xs font-semibold px-2 py-1 rounded-full ${course.level === 'Beginner' ? 'bg-green-100 text-green-700' :
                                            course.level === 'Intermediate' ? 'bg-yellow-100 text-yellow-700' :
                                                course.level === 'Advanced' ? 'bg-red-100 text-red-700' :
                                                    'bg-blue-100 text-blue-700'
                                        }`}>
                                        {course.level}
                                    </span>
                                </div>
                                <h3 className="text-xl font-bold text-[#111924] mb-2">{course.title}</h3>
                                <p className="text-gray-600 text-sm mb-4">{course.description}</p>
                                <div className="flex items-center gap-4 text-sm text-gray-500">
                                    <span className="flex items-center gap-1">
                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        {course.duration}
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                        </svg>
                                        {course.lessons} lessons
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Learn */}
            <section className="py-20 bg-[#f9fafb]">
                <div className="max-w-6xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl font-bold text-[#111924] mb-6">Why Learn With Us?</h2>
                            <div className="space-y-4">
                                {[
                                    { title: "Expert Instructors", desc: "Learn from traders with years of profitable experience." },
                                    { title: "Practical Approach", desc: "Real examples, live demos, and actionable strategies." },
                                    { title: "Lifetime Access", desc: "Access course materials anytime, anywhere, forever." },
                                    { title: "Community Support", desc: "Join our community of learners and experts." },
                                ].map((item, i) => (
                                    <div key={i} className="flex items-start gap-4">
                                        <div className="w-8 h-8 rounded-full bg-[#4d63e3] flex items-center justify-center flex-shrink-0">
                                            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                            </svg>
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-[#111924]">{item.title}</h3>
                                            <p className="text-gray-600 text-sm">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="bg-gradient-to-br from-[#4d63e3] to-[#7e8ff5] rounded-2xl p-8 text-white text-center">
                            <h3 className="text-2xl font-bold mb-4">Get Started Today</h3>
                            <p className="text-white/80 mb-6">
                                Join thousands of traders who have accelerated their journey with our courses.
                            </p>
                            <Link href="/contact" className="inline-block px-8 py-4 bg-white text-[#4d63e3] font-bold rounded-lg hover:bg-gray-100 transition">
                                Enroll Now
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
