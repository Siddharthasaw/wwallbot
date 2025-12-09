import ServicePageTemplate from "../../components/ServicePageTemplate";

export const metadata = {
    title: 'Prop Firm Passing Service | yoforex',
    description: '100% pass guarantee for prop firm challenges. Our HFT Expert Advisors help you pass evaluations in 10-30 days. Full refund if unsuccessful.',
    openGraph: {
        title: 'Prop Firm Passing | yoforex',
        description: 'Guaranteed prop firm challenge passing with HFT EAs.',
        url: 'https://yoforex.com/services/prop-firm-passing',
    },
};

const serviceData = {
    title: "Prop Firm Passing",
    subtitle: "100% Pass Guarantee",
    description: "Pass your prop firm challenge in 10-30 days with our proven HFT Expert Advisors. We cover major prop firms and offer a full refund if unsuccessful — zero risk for you.",
    icon: "🏆",
    ctaText: "Pass Your Challenge",
    features: [
        {
            icon: "⚡",
            title: "100% Pass Rate",
            description: "Our HFT Expert Advisors are designed for consistent challenge passing with proven track record."
        },
        {
            icon: "🔄",
            title: "Money-Back Guarantee",
            description: "If we don't pass your challenge, you get a full refund. Zero risk on your end."
        },
        {
            icon: "🌍",
            title: "Multiple Prop Firms",
            description: "We support Nova, Infinity, Limitless, Pro Forex, Msolution, and more HFT-friendly firms."
        },
        {
            icon: "🛠️",
            title: "Custom Support",
            description: "Tailored approach for each prop firm's specific rules and requirements."
        },
        {
            icon: "👨‍💻",
            title: "Full Transparency",
            description: "Real-time updates on your challenge progress throughout the evaluation."
        },
        {
            icon: "📈",
            title: "Optimized Strategies",
            description: "Our EAs are continuously optimized for the latest market conditions."
        }
    ],
    benefits: [
        {
            title: "Fast Results",
            description: "Pass your evaluation in 10-30 days, not months."
        },
        {
            title: "No Risk Investment",
            description: "Full refund policy means you only pay for success."
        },
        {
            title: "Expert Management",
            description: "Our team handles everything while you focus on your goals."
        },
        {
            title: "Keep Your Profit Split",
            description: "Once passed, the funded account is yours with your chosen profit split."
        }
    ],
    pricing: [
        { name: "Challenge Pass", price: "Contact Us", details: "Price varies by challenge size and prop firm" },
        { name: "Phase 1 + 2", price: "All Inclusive", details: "Complete evaluation handling" },
        { name: "Guarantee", price: "Full Refund", details: "If we don't pass, you don't pay" }
    ],
    faqs: [
        {
            question: "Which prop firms do you support?",
            answer: "We support major HFT-friendly prop firms including Nova Funding, Infinity Forex Funds, Limitless Trading, Pro Forex Funding, Msolution, and many others."
        },
        {
            question: "How long does it take to pass?",
            answer: "Most challenges are passed within 10-30 trading days, depending on the prop firm's requirements and market conditions."
        },
        {
            question: "What if you don't pass my challenge?",
            answer: "We offer a full refund guarantee. If we fail to pass your challenge, you get 100% of your money back."
        },
        {
            question: "Do I need to provide account access?",
            answer: "Yes, you'll provide us access to your prop firm evaluation account. We use secure methods and your data is protected."
        }
    ]
};

export default function PropFirmPassingPage() {
    return <ServicePageTemplate {...serviceData} />;
}
