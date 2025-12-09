"use client";
import Link from "next/link";
import Image from "next/image";

export default function ServicePageTemplate({ 
  title, 
  subtitle, 
  description, 
  icon, 
  features, 
  benefits, 
  pricing, 
  faqs,
  ctaText = "Get Started",
  heroImage
}) {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-[#111924] to-[#1e293b] overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 rounded-full bg-[#4d63e3]/20 blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full bg-[#7e8ff5]/20 blur-2xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-5xl mb-6">{icon}</div>
              <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
                {title}
              </h1>
              <p className="text-xl text-[#7e8ff5] font-medium mb-4">
                {subtitle}
              </p>
              <p className="text-gray-300 text-lg mb-8 max-w-xl">
                {description}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="px-8 py-4 bg-[#4d63e3] text-white font-bold rounded-lg shadow-lg hover:bg-[#7e8ff5] transition-all duration-300"
                >
                  {ctaText}
                </Link>
                <Link
                  href="/#services"
                  className="px-8 py-4 bg-transparent text-white font-bold rounded-lg border-2 border-white/30 hover:border-white hover:bg-white/10 transition-all duration-300"
                >
                  View All Services
                </Link>
              </div>
            </div>
            {heroImage && (
              <div className="hidden lg:flex justify-center">
                <Image
                  src={heroImage}
                  alt={title}
                  width={500}
                  height={400}
                  className="rounded-2xl shadow-2xl"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#111924] mb-4">
              What You Get
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Everything included with this service to help you succeed.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="p-6 rounded-2xl bg-[#f9fafb] border border-gray-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="text-3xl mb-4">{feature.icon}</div>
                <h3 className="font-bold text-lg text-[#111924] mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-[#f9fafb]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#111924] mb-6">
                Why Choose This Service?
              </h2>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#4d63e3] flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-bold text-[#111924] mb-1">{benefit.title}</h3>
                      <p className="text-gray-600 text-sm">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-[#4d63e3] to-[#7e8ff5] rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-6">Pricing</h3>
              {pricing.map((plan, index) => (
                <div key={index} className={`${index > 0 ? 'border-t border-white/20 pt-4 mt-4' : ''}`}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium">{plan.name}</span>
                    <span className="text-2xl font-bold">{plan.price}</span>
                  </div>
                  {plan.details && (
                    <p className="text-white/80 text-sm">{plan.details}</p>
                  )}
                </div>
              ))}
              <Link
                href="/contact"
                className="mt-8 block w-full py-4 bg-white text-[#4d63e3] font-bold rounded-lg text-center hover:bg-gray-100 transition-all duration-300"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      {faqs && faqs.length > 0 && (
        <section className="py-20 bg-white">
          <div className="max-w-3xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-[#111924] mb-4">
                Frequently Asked Questions
              </h2>
            </div>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <details key={index} className="group bg-[#f9fafb] rounded-xl border border-gray-100">
                  <summary className="flex items-center justify-between p-6 cursor-pointer font-semibold text-[#111924]">
                    {faq.question}
                    <svg className="w-5 h-5 transition-transform group-open:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </summary>
                  <div className="px-6 pb-6 text-gray-600">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-20 bg-[#111924]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
            Contact us today to learn more about how we can help you achieve your trading goals.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="px-8 py-4 bg-[#4d63e3] text-white font-bold rounded-lg shadow-lg hover:bg-[#7e8ff5] transition-all duration-300"
            >
              Contact Us
            </Link>
            <Link
              href="/"
              className="px-8 py-4 bg-transparent text-white font-bold rounded-lg border-2 border-white/30 hover:border-white hover:bg-white/10 transition-all duration-300"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
