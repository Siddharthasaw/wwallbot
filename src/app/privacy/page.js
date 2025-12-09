import Link from "next/link";

export const metadata = {
    title: 'Privacy Policy | yoforex',
    description: 'Privacy policy for yoforex trading services.',
};

export default function PrivacyPage() {
    return (
        <main className="min-h-screen bg-white">
            {/* Hero */}
            <section className="py-16 bg-[#111924]">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h1 className="text-4xl font-bold text-white mb-4">Privacy Policy</h1>
                    <p className="text-gray-400">Last updated: December 2024</p>
                </div>
            </section>

            {/* Content */}
            <section className="py-16">
                <div className="max-w-4xl mx-auto px-4">
                    <div className="prose prose-lg max-w-none">
                        <h2 className="text-2xl font-bold text-[#111924] mb-4">1. Information We Collect</h2>
                        <p className="text-gray-600 mb-6">
                            We collect information you provide directly, including name, email address, phone number, and payment information. We also collect usage data such as IP address, browser type, and pages visited.
                        </p>

                        <h2 className="text-2xl font-bold text-[#111924] mb-4">2. How We Use Your Information</h2>
                        <p className="text-gray-600 mb-6">
                            We use your information to provide and improve our services, process transactions, send communications, and ensure the security of our platform.
                        </p>

                        <h2 className="text-2xl font-bold text-[#111924] mb-4">3. Data Sharing</h2>
                        <p className="text-gray-600 mb-6">
                            We do not sell your personal information. We may share data with service providers who assist in operating our platform, complying with legal requirements, or protecting our rights.
                        </p>

                        <h2 className="text-2xl font-bold text-[#111924] mb-4">4. Data Security</h2>
                        <p className="text-gray-600 mb-6">
                            We implement industry-standard security measures to protect your information. However, no method of transmission over the Internet is 100% secure.
                        </p>

                        <h2 className="text-2xl font-bold text-[#111924] mb-4">5. Cookies</h2>
                        <p className="text-gray-600 mb-6">
                            We use cookies to enhance your experience, analyze usage, and personalize content. You can control cookie preferences through your browser settings.
                        </p>

                        <h2 className="text-2xl font-bold text-[#111924] mb-4">6. Your Rights</h2>
                        <p className="text-gray-600 mb-6">
                            You have the right to access, correct, or delete your personal information. You may also opt out of marketing communications at any time.
                        </p>

                        <h2 className="text-2xl font-bold text-[#111924] mb-4">7. Contact Us</h2>
                        <p className="text-gray-600 mb-6">
                            For privacy-related inquiries, contact us at{" "}
                            <a href="mailto:support@yoforex.com" className="text-[#4d63e3] hover:underline">
                                support@yoforex.com
                            </a>
                        </p>
                    </div>

                    <div className="mt-12 pt-8 border-t border-gray-200">
                        <Link href="/" className="text-[#4d63e3] hover:underline">← Back to Home</Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
