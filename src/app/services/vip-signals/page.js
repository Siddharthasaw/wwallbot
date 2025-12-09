import ServicePageTemplate from "../../components/ServicePageTemplate";

export const metadata = {
    title: 'VIP Trading Signals | yoforex',
    description: 'Get 4-8 daily premium trading signals from our team of 14 expert analysts. Join our exclusive VIP community with team-reviewed strategies and real-time market insights.',
    openGraph: {
        title: 'VIP Trading Signals | yoforex',
        description: 'Premium daily trading signals from expert analysts.',
        url: 'https://yoforex.com/services/vip-signals',
    },
};

const serviceData = {
    title: "VIP Trading Signals",
    subtitle: "Expert-Reviewed Daily Signals",
    description: "Join our exclusive VIP community and receive 4-8 premium trading signals daily from our team of 14 expert analysts. Every signal is team-reviewed for maximum accuracy.",
    icon: "🎯",
    ctaText: "Join VIP Now",
    features: [
        {
            icon: "📬",
            title: "4-8 Daily Signals",
            description: "Receive premium trading signals every trading day, carefully selected for high probability setups."
        },
        {
            icon: "📊",
            title: "Advanced Chart Analysis",
            description: "Get detailed technical analysis with entry, stop loss, and take profit levels."
        },
        {
            icon: "💬",
            title: "Private Group Chat",
            description: "Access our exclusive VIP chat for live market insights and real-time discussions."
        },
        {
            icon: "🧠",
            title: "14 Expert Analysts",
            description: "Every signal is reviewed by our team of experienced analysts before being shared."
        },
        {
            icon: "🤝",
            title: "Community Support",
            description: "Join a collaborative community of experienced traders sharing insights."
        },
        {
            icon: "📱",
            title: "Multi-Platform Alerts",
            description: "Receive signals via Telegram, WhatsApp, and email for instant notifications."
        }
    ],
    benefits: [
        {
            title: "Team-Reviewed Accuracy",
            description: "Every signal goes through multiple analysts for verification."
        },
        {
            title: "Clear Entry & Exit Points",
            description: "No guesswork - get exact entry, SL, and TP levels."
        },
        {
            title: "Real-Time Market Updates",
            description: "Stay informed with live market analysis and trade updates."
        },
        {
            title: "Educational Content",
            description: "Learn the reasoning behind each trade to improve your skills."
        }
    ],
    pricing: [
        { name: "Monthly", price: "$120/mo", details: "Full access to all VIP features" },
        { name: "Yearly", price: "$550/yr", details: "Save over 60% with annual plan" },
        { name: "Lifetime", price: "$1,200", details: "One-time payment, forever access" }
    ],
    faqs: [
        {
            question: "How are the signals delivered?",
            answer: "Signals are delivered via our private Telegram group, WhatsApp, and email. You'll receive instant notifications for every new signal."
        },
        {
            question: "What markets do you cover?",
            answer: "We primarily focus on Forex pairs, Gold (XAU/USD), and major indices. Our analysts specialize in high-liquidity markets."
        },
        {
            question: "What is the win rate?",
            answer: "Our historical win rate averages 75-80%, but remember that past performance doesn't guarantee future results. Risk management is key."
        },
        {
            question: "Can I cancel my subscription?",
            answer: "Yes, you can cancel your subscription at any time. Monthly subscriptions can be cancelled before the next billing cycle."
        }
    ]
};

export default function VIPSignalsPage() {
    return <ServicePageTemplate {...serviceData} />;
}
