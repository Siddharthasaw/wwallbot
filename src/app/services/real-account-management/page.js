import ServicePageTemplate from "../../components/ServicePageTemplate";

export const metadata = {
    title: 'Real Account Management | yoforex',
    description: 'Professional account management with AI + expert traders. Limited slots available. Targeting consistent weekly profits with strict risk controls.',
    openGraph: {
        title: 'Real Account Management | yoforex',
        description: 'AI-powered account management for consistent profits.',
        url: 'https://yoforex.com/services/real-account-management',
    },
};

const serviceData = {
    title: "Real Account Management",
    subtitle: "AI + Expert Trader Oversight",
    description: "Let our combination of AI software and expert traders manage your account. Limited slots available to ensure quality service with strict risk controls and consistent profit targets.",
    icon: "📊",
    heroImage: "/Mobile_Phones_OFM.png",
    ctaText: "Apply for Management",
    features: [
        {
            icon: "🤖",
            title: "AI-Powered Analysis",
            description: "Advanced AI software analyzes markets 24/7 for optimal trade opportunities."
        },
        {
            icon: "👨‍💼",
            title: "Expert Oversight",
            description: "Human traders review and execute all trades for added safety."
        },
        {
            icon: "🛡️",
            title: "Strict Risk Management",
            description: "Tight stop losses (1:2 RR) and controlled position sizing."
        },
        {
            icon: "📈",
            title: "3-5 Trades Per Day",
            description: "Quality over quantity approach for consistent results."
        },
        {
            icon: "🎯",
            title: "Auto Trail SL",
            description: "Automated trailing stop loss to lock in profits."
        },
        {
            icon: "📱",
            title: "Real-Time Updates",
            description: "Stay informed with trade notifications and weekly reports."
        }
    ],
    benefits: [
        {
            title: "Hands-Free Trading",
            description: "We handle everything while you focus on your life."
        },
        {
            title: "Transparent Performance",
            description: "Weekly reports with detailed trade history and analytics."
        },
        {
            title: "Limited Slots",
            description: "Exclusive service maintains quality for each client."
        },
        {
            title: "Fair Profit Sharing",
            description: "Competitive 50-50 profit split model aligns our interests."
        }
    ],
    pricing: [
        { name: "Minimum Deposit", price: "$300+", details: "$500+ recommended for optimal results" },
        { name: "Profit Share", price: "50/50", details: "Fair split on all generated profits" },
        { name: "VPS/Proxy", price: "$5/each", details: "Low latency premium server (optional)" }
    ],
    faqs: [
        {
            question: "What is the minimum deposit?",
            answer: "The minimum deposit is $300, though we recommend $500 or more for optimal position sizing and results."
        },
        {
            question: "How do I provide account access?",
            answer: "You'll connect your account through our IB (Introducing Broker) link, which gives us trade execution access while you maintain full control."
        },
        {
            question: "What are the expected returns?",
            answer: "We target 100% weekly profit, though actual results vary based on market conditions. Past performance is not a guarantee of future results."
        },
        {
            question: "Can I withdraw my profits anytime?",
            answer: "Yes, you maintain full control of your account and can withdraw at any time."
        }
    ]
};

export default function RealAccountManagementPage() {
    return <ServicePageTemplate {...serviceData} />;
}
