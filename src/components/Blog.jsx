import React from 'react';
import { Link } from 'react-router-dom';
import Header from './Header';

const Blog = () => {
  const blogPosts = [
    {
      id: "2025-indiana-fedramp-mandate-contractors",
      title: "Understanding Indiana's New StateRAMP Requirements: What Software Companies Need to Know",
      date: "2025-02-11",
      summary: "Learn about Indiana's new executive order requiring StateRAMP accreditation for software contractors by October 2025, and how to prepare your company for compliance.",
      author: "Archon Technical Staff"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header initialScrolled={true} />
      <section className="pt-40 pb-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <h1 className="text-4xl md:text-5xl font-light text-gray-900 mb-12 text-center">
            Latest Insights
          </h1>
          <div className="grid grid-cols-1 gap-8">
            {blogPosts.map((post) => (
              <article key={post.id} className="bg-gray-50 rounded-xl overflow-hidden hover:bg-gray-100 transition-all duration-300">
                <Link to={`/blog/${post.id}`} className="block p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <div>
                      <h3 className="text-gray-900 font-medium">{post.author}</h3>
                    </div>
                  </div>
                  <h2 className="text-2xl font-light text-gray-900 mb-4">{post.title}</h2>
                  <p className="text-gray-600 mb-4">{post.summary}</p>
                  <div className="flex items-center text-blue-600">
                    <span>Read More</span>
                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog; 