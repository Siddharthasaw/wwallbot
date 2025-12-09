import ServicePageTemplate from "../../components/ServicePageTemplate";

export const metadata = {
    title: 'One-to-One Consultation | yoforex',
    description: 'Personal trading coaching with live sessions, real-time feedback, and hands-on learning from professional traders. Elevate your trading skills directly.',
    openGraph: {
        title: 'One-to-One Consultation | yoforex',
        description: 'Personal trading coaching from professional traders.',
        url: 'https://yoforex.com/services/one-to-one-consultation',
    },
};

const serviceData = {
    title: "One-to-One Consultation",
    subtitle: "Personal Trading Coaching",
    description: "Daily live sessions with professional traders, personalized feedback, hands-on learning, and exclusive Q&A sessions to elevate your trading skills directly.",
    icon: "👤",
    ctaText: "Book Consultation",
    features: [
        {
            icon: "📅",
            title: "Daily Live Sessions",
            description: "Join live trading sessions every trading day with our expert traders."
        },
        {
            icon: "💡",
            title: "Interactive Q&A",
            description: "Ask questions in real-time and get immediate answers from pros."
        },
        {
            icon: "🔍",
            title: "Pro-Level Insights",
            description: "Learn advanced techniques, risk management, and market psychology."
        },
        {
            icon: "⚙️",
            title: "Hands-On Learning",
            description: "Watch real trade execution and learn the decision-making process."
        },
        {
            icon: "📬",
            title: "Personal Feedback",
            description: "Get your trades reviewed with specific, actionable feedback."
        },
        {
            icon: "🎯",
            title: "Strategy Development",
            description: "Work with mentors to develop and refine your trading strategy."
        }
    ],
    benefits: [
        {
            title: "Accelerated Learning",
            description: "Learn in months what takes years to figure out alone."
        },
        {
            title: "Personalized Attention",
            description: "Coaching tailored to your experience level and goals."
        },
        {
            title: "Real Market Experience",
            description: "Learn from traders with proven track records."
        },
        {
            title: "Ongoing Support",
            description: "Continued access to support even after sessions."
        }
    ],
    pricing: [
        { name: "Single Session", price: "Contact Us", details: "One-on-one consultation session" },
        { name: "Weekly Package", price: "Best Value", details: "Multiple sessions per week" },
        { name: "Monthly Mentorship", price: "Premium", details: "Comprehensive coaching program" }
    ],
    faqs: [
        {
            question: "How are sessions conducted?",
            answer: "Sessions are conducted via Zoom, Google Meet, or similar platforms. You can share your screen for trade reviews and receive live feedback."
        },
        {
            question: "What experience level is this for?",
            answer: "Our consultations cater to all levels — from beginners learning basics to advanced traders refining strategies."
        },
        {
            question: "How long are the sessions?",
            answer: "Standard sessions are 1 hour, but we offer flexible scheduling based on your needs and chosen package."
        },
        {
            question: "Can I record the sessions?",
            answer: "Yes, with prior agreement, sessions can be recorded for your personal review and reference."
        }
    ]
};

export default function OneToOneConsultationPage() {
    return <ServicePageTemplate {...serviceData} />;
}
