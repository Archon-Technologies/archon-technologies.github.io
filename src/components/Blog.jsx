import React from 'react';
import { Link } from 'react-router-dom';

const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      title: "AI in Government: Transforming Public Service Delivery",
      date: "2024-03-20",
      summary: "Explore how artificial intelligence is revolutionizing government operations and improving citizen services through automated workflows and intelligent decision support.",
      content: `The integration of AI in government operations marks a pivotal shift in how public services are delivered. From streamlining administrative tasks to enhancing decision-making processes, AI technologies are transforming the public sector in unprecedented ways.

Key areas where AI is making an impact:

1. Document Processing and Management
- Automated form processing
- Intelligent document classification
- Real-time data extraction

2. Citizen Services
- 24/7 virtual assistants
- Multilingual support
- Personalized service delivery

3. Policy Analysis
- Data-driven decision making
- Predictive analytics
- Impact assessment

The future of government services lies in the strategic implementation of AI technologies, ensuring both efficiency and accessibility while maintaining the highest standards of security and privacy.`,
      author: "Sarah Chen",
      authorTitle: "AI Policy Researcher",
      authorImage: "https://randomuser.me/api/portraits/women/44.jpg"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900">
      <section className="pt-32 pb-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <h1 className="text-4xl md:text-5xl font-light text-white mb-12 text-center">
            Latest Insights
          </h1>
          <div className="grid grid-cols-1 gap-8">
            {blogPosts.map((post) => (
              <article key={post.id} className="bg-gray-800 rounded-xl overflow-hidden hover:bg-gray-700 transition-all duration-300">
                <Link to={`/blog/${post.id}`} className="block p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <img 
                      src={post.authorImage} 
                      alt={post.author}
                      className="w-12 h-12 rounded-full"
                    />
                    <div>
                      <h3 className="text-white font-medium">{post.author}</h3>
                      <p className="text-gray-400 text-sm">{post.authorTitle}</p>
                    </div>
                  </div>
                  <h2 className="text-2xl font-light text-white mb-4">{post.title}</h2>
                  <p className="text-gray-300 mb-4">{post.summary}</p>
                  <div className="flex items-center text-blue-400">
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