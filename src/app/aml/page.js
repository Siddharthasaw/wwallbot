import Link from "next/link";

export const metadata = {
    title: 'AML/KYC Policy | yoforex',
    description: 'Anti-Money Laundering and Know Your Customer policy for yoforex.',
};

export default function AMLPage() {
    return (
        <main className="min-h-screen bg-white">
            {/* Hero */}
            <section className="py-16 bg-[#111924]">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h1 className="text-4xl font-bold text-white mb-4">AML/KYC Policy</h1>
                    <p className="text-gray-400">Anti-Money Laundering & Know Your Customer</p>
                </div>
            </section>

            {/* Content */}
            <section className="py-16">
                <div className="max-w-4xl mx-auto px-4">
                    <div className="prose prose-lg max-w-none">
                        <h2 className="text-2xl font-bold text-[#111924] mb-4">Introduction</h2>
                        <p className="text-gray-600 mb-6">
                            yoforex is committed to preventing money laundering and terrorist financing. We implement strict AML/KYC procedures to ensure compliance with applicable laws and regulations.
                        </p>

                        <h2 className="text-2xl font-bold text-[#111924] mb-4">Know Your Customer (KYC)</h2>
                        <p className="text-gray-600 mb-6">
                            We require identity verification for certain services. This may include providing government-issued ID, proof of address, and source of funds documentation.
                        </p>

                        <h2 className="text-2xl font-bold text-[#111924] mb-4">Customer Due Diligence</h2>
                        <p className="text-gray-600 mb-6">
                            We conduct risk assessments and ongoing monitoring of customer accounts. We may request additional information or documentation as needed.
                        </p>

                        <h2 className="text-2xl font-bold text-[#111924] mb-4">Suspicious Activity</h2>
                        <p className="text-gray-600 mb-6">
                            We monitor for suspicious activities and report any concerns to relevant authorities as required by law. We reserve the right to refuse service or terminate accounts.
                        </p>

                        <h2 className="text-2xl font-bold text-[#111924] mb-4">Record Keeping</h2>
                        <p className="text-gray-600 mb-6">
                            We maintain records of customer identification and transactions as required by applicable regulations.
                        </p>

                        <h2 className="text-2xl font-bold text-[#111924] mb-4">Contact</h2>
                        <p className="text-gray-600 mb-6">
                            For questions about our AML/KYC policy, please contact{" "}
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
