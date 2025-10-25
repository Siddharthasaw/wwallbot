"use client";
import { useState, useEffect } from "react";

const API_URL = "https://finnhub.io/api/v1/news?category=general&token=d20dgl1r01qog25md3ogd20dgl1r01qog25md3p0";

export default function BlogSection() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchNews() {
      try {
        const res = await fetch(API_URL);
        const data = await res.json();
        setArticles(data.slice(0, 4)); // Show 4 articles
      } catch (err) {
        console.error("Error fetching news:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchNews();
  }, []);

  if (loading) {
    return (
      <section className="w-full bg-white py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 rounded w-1/4 mb-8"></div>
            <div className="flex flex-col md:flex-row gap-6">
              <div className="md:w-2/3 h-96 bg-gray-200 rounded-xl"></div>
              <div className="md:w-1/3 space-y-6">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-32 bg-gray-200 rounded-xl"></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full bg-[#f9fafb] py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <h2 className="text-3xl font-bold text-[#1a1a1a] mb-10">Recent blog posts</h2>

        {/* Blog Layout */}
        <div className="flex flex-col md:flex-row gap-6">
          {/* Main Article */}
          <div className="md:w-2/3">
            {articles.length > 0 && <MainBlogCard article={articles[0]} />}
          </div>

          {/* Side Articles */}
          <div className="md:w-1/3 space-y-6">
            {articles.slice(1, 4).map((article, idx) => (
              <SideBlogCard key={idx} article={article} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Main Blog Card Component
function MainBlogCard({ article }) {
  const { headline, summary, image, url, source, datetime, category } = article;
  const date = new Date(datetime * 1000).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block bg-white rounded-2xl overflow-hidden border border-gray-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
    >
      {/* Image */}
      <div className="relative h-80 bg-gray-200 overflow-hidden">
        {image ? (
          <img
            src={image}
            alt={headline}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-center gap-2 mb-3 text-xs text-gray-500">
          <span className="font-semibold text-[#6366f1]">{source}</span>
          <span>•</span>
          <span>{date}</span>
        </div>
        <h3 className="text-2xl font-bold text-[#1a1a1a] mb-3 line-clamp-2 group-hover:text-[#6366f1] transition">
          {headline}
        </h3>
        {summary && (
          <p className="text-gray-600 text-sm mb-4 line-clamp-3">{summary}</p>
        )}
        <div className="flex gap-2 flex-wrap">
          {category && (
            <span className="inline-block bg-gray-100 text-gray-700 text-xs font-medium px-3 py-1 rounded-full">
              {category}
            </span>
          )}
          <span className="inline-block bg-blue-50 text-blue-700 text-xs font-medium px-3 py-1 rounded-full">
            Research
          </span>
        </div>
      </div>
    </a>
  );
}

// Side Blog Card Component
function SideBlogCard({ article }) {
  const { headline, image, url, source, datetime, category } = article;
  const date = new Date(datetime * 1000).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex bg-white rounded-xl overflow-hidden border border-gray-200 hover:shadow-md transition-all duration-300"
    >
      {/* Image */}
      <div className="w-1/3 bg-gray-200 overflow-hidden">
        {image ? (
          <img
            src={image}
            alt={headline}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="w-2/3 p-4 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-2 text-xs text-gray-500">
            <span className="font-semibold text-[#6366f1]">{source}</span>
            <span>•</span>
            <span>{date}</span>
          </div>
          <h3 className="text-lg font-bold text-[#1a1a1a] line-clamp-2 group-hover:text-[#6366f1] transition">
            {headline}
          </h3>
        </div>
        <div className="flex gap-2 flex-wrap mt-2">
          {category && (
            <span className="inline-block bg-gray-100 text-gray-700 text-xs font-medium px-2 py-1 rounded-full">
              {category}
            </span>
          )}
          <span className="inline-block bg-blue-50 text-blue-700 text-xs font-medium px-2 py-1 rounded-full">
            Research
          </span>
        </div>
      </div>
    </a>
  );
}