import Link from "next/link";

export const metadata = {
    title: 'Risk Disclosure | yoforex',
    description: 'Risk disclosure statement for yoforex trading services.',
};

export default function RiskPage() {
    return (
        <main className="min-h-screen bg-white">
            {/* Hero */}
            <section className="py-16 bg-[#111924]">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h1 className="text-4xl font-bold text-white mb-4">Risk Disclosure</h1>
                    <p className="text-gray-400">Important information about trading risks</p>
                </div>
            </section>

            {/* Content */}
            <section className="py-16">
                <div className="max-w-4xl mx-auto px-4">
                    <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 mb-8">
                        <p className="text-yellow-800 font-semibold">
                            ⚠️ Trading in financial markets involves substantial risk and may not be suitable for all investors.
                        </p>
                    </div>

                    <div className="prose prose-lg max-w-none">
                        <h2 className="text-2xl font-bold text-[#111924] mb-4">General Risk Warning</h2>
                        <p className="text-gray-600 mb-6">
                            Trading foreign exchange, CFDs, and other leveraged products carries a high level of risk to your capital. You should not trade with money you cannot afford to lose. Before deciding to trade, you should carefully consider your investment objectives, level of experience, and risk appetite.
                        </p>

                        <h2 className="text-2xl font-bold text-[#111924] mb-4">Leverage Risk</h2>
                        <p className="text-gray-600 mb-6">
                            Leveraged trading can magnify both profits and losses. A small market movement can have a proportionally larger impact on your capital. You may lose more than your initial deposit.
                        </p>

                        <h2 className="text-2xl font-bold text-[#111924] mb-4">Market Risk</h2>
                        <p className="text-gray-600 mb-6">
                            Financial markets are volatile and can be affected by economic events, political developments, and other factors beyond anyone's control. Past performance is not indicative of future results.
                        </p>

                        <h2 className="text-2xl font-bold text-[#111924] mb-4">No Guarantee of Profits</h2>
                        <p className="text-gray-600 mb-6">
                            While we strive to provide quality signals and services, we cannot guarantee profits. All trading involves risk, and even the best strategies can result in losses.
                        </p>

                        <h2 className="text-2xl font-bold text-[#111924] mb-4">Independent Decision Making</h2>
                        <p className="text-gray-600 mb-6">
                            Our services are for informational purposes only. All trading decisions should be your own based on your research and analysis. We recommend consulting with an independent financial advisor.
                        </p>

                        <h2 className="text-2xl font-bold text-[#111924] mb-4">Account Management Risks</h2>
                        <p className="text-gray-600 mb-6">
                            If you use our account management services, you acknowledge that past returns do not guarantee future performance. You should only invest funds you can afford to lose.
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
