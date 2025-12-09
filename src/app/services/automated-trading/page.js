import ServicePageTemplate from "../../components/ServicePageTemplate";

export const metadata = {
    title: 'Automated Trading Solutions | yoforex',
    description: 'Advanced trading bots, Expert Advisors, indicators, and HFT systems for MT4/MT5. Custom MQL5 development for every trading style.',
    openGraph: {
        title: 'Automated Trading Solutions | yoforex',
        description: 'Expert Advisors and trading bots for MT4/MT5.',
        url: 'https://yoforex.com/services/automated-trading',
    },
};

const serviceData = {
    title: "Automated Trading Solutions",
    subtitle: "EAs, Bots & Custom Development",
    description: "Cutting-edge automated trading solutions including Expert Advisors, custom indicators, HFT systems, and MQL5 bot development for MT4/MT5 platforms.",
    icon: "🤖",
    ctaText: "Explore Solutions",
    features: [
        {
            icon: "📈",
            title: "Market Indicators",
            description: "Advanced custom indicators for trend detection, entry timing, and market analysis."
        },
        {
            icon: "🧑‍💻",
            title: "Expert Advisors",
            description: "Professionally developed EAs for MT4/MT5 with various trading strategies."
        },
        {
            icon: "💠",
            title: "Custom MQL5 Bots",
            description: "Bespoke bot development tailored to your specific trading strategy."
        },
        {
            icon: "🥇",
            title: "Specialized Strategies",
            description: "Gold trading, arbitrage, binary options, and more specialized bots."
        },
        {
            icon: "🧊",
            title: "Drawdown Control",
            description: "Risk management systems to minimize drawdowns and protect capital."
        },
        {
            icon: "⚡",
            title: "HFT Systems",
            description: "High-frequency trading Expert Advisors for fast-paced strategies."
        }
    ],
    benefits: [
        {
            title: "24/7 Trading",
            description: "Automated systems trade around the clock without fatigue."
        },
        {
            title: "Emotion-Free Execution",
            description: "Remove psychological barriers with systematic trading."
        },
        {
            title: "Backtested Strategies",
            description: "All solutions are rigorously tested before deployment."
        },
        {
            title: "Ongoing Support",
            description: "Technical support and updates for all our products."
        }
    ],
    pricing: [
        { name: "Standard EAs", price: "From $99", details: "Ready-to-use Expert Advisors" },
        { name: "Custom Development", price: "Contact Us", details: "Bespoke bot development" },
        { name: "Indicator Packs", price: "From $49", details: "Premium indicator collections" }
    ],
    faqs: [
        {
            question: "Which platforms are supported?",
            answer: "We primarily develop for MetaTrader 4 and MetaTrader 5 platforms, using MQL4 and MQL5 programming languages."
        },
        {
            question: "Can you develop a custom strategy?",
            answer: "Yes! We offer custom MQL5 development services. Share your strategy requirements and we'll provide a quote."
        },
        {
            question: "Are the EAs profitable?",
            answer: "All our EAs are backtested, but profitability depends on market conditions, settings, and risk management. We recommend demo testing first."
        },
        {
            question: "Do you provide installation support?",
            answer: "Yes, we provide full installation guidance and support to get you up and running quickly."
        }
    ]
};

export default function AutomatedTradingPage() {
    return <ServicePageTemplate {...serviceData} />;
}
