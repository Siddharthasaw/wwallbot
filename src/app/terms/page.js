import Link from "next/link";

export const metadata = {
    title: 'Terms & Conditions | yoforex',
    description: 'Terms and conditions for using yoforex trading services.',
};

export default function TermsPage() {
    return (
        <main className="min-h-screen bg-white">
            {/* Hero */}
            <section className="py-16 bg-[#111924]">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h1 className="text-4xl font-bold text-white mb-4">Terms & Conditions</h1>
                    <p className="text-gray-400">Last updated: December 2024</p>
                </div>
            </section>

            {/* Content */}
            <section className="py-16">
                <div className="max-w-4xl mx-auto px-4">
                    <div className="prose prose-lg max-w-none">
                        <h2 className="text-2xl font-bold text-[#111924] mb-4">1. Acceptance of Terms</h2>
                        <p className="text-gray-600 mb-6">
                            By accessing and using yoforex's services, you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, you must not use our services.
                        </p>

                        <h2 className="text-2xl font-bold text-[#111924] mb-4">2. Services Description</h2>
                        <p className="text-gray-600 mb-6">
                            yoforex provides trading signals, educational content, automated trading solutions, account management services, and consultation services. Our services are for informational and educational purposes and should not be considered financial advice.
                        </p>

                        <h2 className="text-2xl font-bold text-[#111924] mb-4">3. Risk Disclosure</h2>
                        <p className="text-gray-600 mb-6">
                            Trading in financial markets involves substantial risk of loss and is not suitable for all investors. Past performance is not indicative of future results. You should carefully consider whether trading is suitable for you in light of your circumstances, knowledge, and financial resources.
                        </p>

                        <h2 className="text-2xl font-bold text-[#111924] mb-4">4. User Responsibilities</h2>
                        <p className="text-gray-600 mb-6">
                            Users are responsible for maintaining the confidentiality of their account information and for all activities that occur under their account. You agree to notify us immediately of any unauthorized use of your account.
                        </p>

                        <h2 className="text-2xl font-bold text-[#111924] mb-4">5. Payment Terms</h2>
                        <p className="text-gray-600 mb-6">
                            All payments are processed securely through our payment partners. Subscription fees are non-refundable unless otherwise stated. We reserve the right to modify pricing with prior notice.
                        </p>

                        <h2 className="text-2xl font-bold text-[#111924] mb-4">6. Intellectual Property</h2>
                        <p className="text-gray-600 mb-6">
                            All content, trademarks, and intellectual property on our platform are owned by yoforex. You may not reproduce, distribute, or create derivative works without our written permission.
                        </p>

                        <h2 className="text-2xl font-bold text-[#111924] mb-4">7. Limitation of Liability</h2>
                        <p className="text-gray-600 mb-6">
                            yoforex shall not be liable for any direct, indirect, incidental, or consequential damages arising from the use of our services. This includes but is not limited to trading losses, data loss, or service interruptions.
                        </p>

                        <h2 className="text-2xl font-bold text-[#111924] mb-4">8. Modifications</h2>
                        <p className="text-gray-600 mb-6">
                            We reserve the right to modify these terms at any time. Continued use of our services after changes constitutes acceptance of the modified terms.
                        </p>

                        <h2 className="text-2xl font-bold text-[#111924] mb-4">9. Contact</h2>
                        <p className="text-gray-600 mb-6">
                            If you have any questions about these Terms, please contact us at{" "}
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
