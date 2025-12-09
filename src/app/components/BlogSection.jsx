"use client";
import Image from "next/image";
import Link from "next/link";

// Fake blog data
const blogPosts = [
  {
    id: 1,
    title: "10 Essential Forex Trading Strategies for Beginners in 2024",
    excerpt: "Master the fundamentals of forex trading with these proven strategies. Learn risk management, technical analysis, and market psychology to build a solid trading foundation.",
    image: "/card1.png",
    category: "Trading Guide",
    author: "yoforex Team",
    date: "Dec 5, 2024",
    readTime: "8 min read",
    featured: true,
  },
  {
    id: 2,
    title: "How AI is Revolutionizing Automated Trading in 2024",
    excerpt: "Discover how artificial intelligence and machine learning are transforming the trading landscape with smarter algorithms and predictive analytics.",
    image: "/card2.png",
    category: "Technology",
    author: "Alex Chen",
    date: "Dec 3, 2024",
    readTime: "6 min read",
    featured: false,
  },
  {
    id: 3,
    title: "Prop Firm Challenges: Complete Guide to Passing Your Evaluation",
    excerpt: "Everything you need to know about prop firm evaluations, from choosing the right firm to strategies for consistent profits.",
    image: "/Trading-coureses.png",
    category: "Prop Trading",
    author: "Sarah Johnson",
    date: "Dec 1, 2024",
    readTime: "10 min read",
    featured: false,
  },
  {
    id: 4,
    title: "Understanding Gold (XAU/USD) Trading: Expert Tips & Analysis",
    excerpt: "Learn the secrets of successful gold trading from our expert analysts. Master technical and fundamental analysis for precious metals.",
    image: "/Mobile_Phones_OFM.png",
    category: "Market Analysis",
    author: "Michael Roberts",
    date: "Nov 28, 2024",
    readTime: "7 min read",
    featured: false,
  },
  {
    id: 5,
    title: "Risk Management Essentials Every Trader Must Know",
    excerpt: "Protect your capital with proven risk management techniques. Learn position sizing, stop-loss strategies, and portfolio diversification.",
    image: "/Gemini_Generated_Image_5mfi1h5mfi1h5mfi.png",
    category: "Education",
    author: "David Kim",
    date: "Nov 25, 2024",
    readTime: "5 min read",
    featured: false,
  },
  {
    id: 6,
    title: "Weekly Market Outlook: Key Levels to Watch This Week",
    excerpt: "Our team's analysis of the week ahead. Major currency pairs, gold, and indices with key support and resistance levels.",
    image: "/card1.png",
    category: "Market Analysis",
    author: "yoforex Team",
    date: "Nov 22, 2024",
    readTime: "4 min read",
    featured: false,
  },
];

export default function BlogSection() {
  const featuredPost = blogPosts[0];
  const sidePosts = blogPosts.slice(1, 4);
  const bottomPosts = blogPosts.slice(4, 6);

  return (
    <section className="w-full bg-[#f9fafb] py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-12">
          <div>
            <h4 className="w-fit inline-block px-4 py-1.5 text-[12px] sm:text-sm font-semibold mb-3 text-white border border-[#0ab1fd] rounded-full bg-[#111924]">
              Latest Insights
            </h4>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#111924]">
              Recent Blog Posts
            </h2>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#4d63e3] text-white font-semibold rounded-lg hover:bg-[#111924] transition-all duration-300"
          >
            View All Articles
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

        {/* Main Blog Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Featured Article */}
          <div className="lg:col-span-2">
            <FeaturedBlogCard post={featuredPost} />
          </div>

          {/* Side Articles */}
          <div className="space-y-6">
            {sidePosts.map((post) => (
              <SideBlogCard key={post.id} post={post} />
            ))}
          </div>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          {bottomPosts.map((post) => (
            <BottomBlogCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}

// Featured Blog Card
function FeaturedBlogCard({ post }) {
  return (
    <Link
      href={`/blog/${post.id}`}
      className="group block h-full bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
    >
      {/* Image */}
      <div className="relative h-72 sm:h-80 overflow-hidden">
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute top-4 left-4">
          <span className="inline-block bg-[#4d63e3] text-white text-xs font-semibold px-3 py-1 rounded-full">
            {post.category}
          </span>
        </div>
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-xl sm:text-2xl font-bold text-white line-clamp-2 group-hover:text-[#7e8ff5] transition-colors">
            {post.title}
          </h3>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{post.excerpt}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#4d63e3] to-[#7e8ff5] flex items-center justify-center text-white font-bold">
              {post.author.charAt(0)}
            </div>
            <div>
              <p className="text-sm font-semibold text-[#111924]">{post.author}</p>
              <p className="text-xs text-gray-500">{post.date}</p>
            </div>
          </div>
          <span className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
            {post.readTime}
          </span>
        </div>
      </div>
    </Link>
  );
}

// Side Blog Card
function SideBlogCard({ post }) {
  return (
    <Link
      href={`/blog/${post.id}`}
      className="group flex gap-4 bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 p-3"
    >
      {/* Image */}
      <div className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden">
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>

      {/* Content */}
      <div className="flex flex-col justify-between py-1 flex-1 min-w-0">
        <div>
          <span className="inline-block text-xs font-semibold text-[#4d63e3] mb-1">
            {post.category}
          </span>
          <h3 className="text-sm font-bold text-[#111924] line-clamp-2 group-hover:text-[#4d63e3] transition-colors">
            {post.title}
          </h3>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <span>{post.date}</span>
          <span>•</span>
          <span>{post.readTime}</span>
        </div>
      </div>
    </Link>
  );
}

// Bottom Blog Card
function BottomBlogCard({ post }) {
  return (
    <Link
      href={`/blog/${post.id}`}
      className="group flex flex-col sm:flex-row gap-4 bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
    >
      {/* Image */}
      <div className="relative w-full sm:w-48 h-48 sm:h-auto flex-shrink-0 overflow-hidden">
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3">
          <span className="inline-block bg-[#111924] text-white text-xs font-semibold px-2 py-1 rounded-full">
            {post.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col justify-between p-5 flex-1">
        <div>
          <h3 className="text-lg font-bold text-[#111924] mb-2 line-clamp-2 group-hover:text-[#4d63e3] transition-colors">
            {post.title}
          </h3>
          <p className="text-gray-600 text-sm line-clamp-2">{post.excerpt}</p>
        </div>
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#4d63e3] to-[#7e8ff5] flex items-center justify-center text-white text-sm font-bold">
              {post.author.charAt(0)}
            </div>
            <span className="text-sm font-medium text-[#111924]">{post.author}</span>
          </div>
          <span className="text-xs text-gray-500">{post.readTime}</span>
        </div>
      </div>
    </Link>
  );
}