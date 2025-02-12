import React from 'react';
import { useParams } from 'react-router-dom';
import Header from './Header';
import Footer from './footer';

const BlogPost = () => {
  const { id } = useParams();
  
  // This would normally be fetched from an API
  const post = {
    id: 1,
    title: "AI in Government: Transforming Public Service Delivery",
    date: "2024-03-20",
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
  };

  return (
    <div className="min-h-screen bg-gray-900">
      <Header />
      <article className="pt-32 pb-16 px-4">
        <div className="container mx-auto max-w-3xl">
          <div className="flex items-center gap-4 mb-8">
            <img 
              src={post.authorImage} 
              alt={post.author}
              className="w-16 h-16 rounded-full"
            />
            <div>
              <h3 className="text-white font-medium">{post.author}</h3>
              <p className="text-gray-400">{post.authorTitle}</p>
              <p className="text-gray-400 text-sm">{post.date}</p>
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-light text-white mb-8">{post.title}</h1>
          <div className="prose prose-invert max-w-none">
            {post.content.split('\n\n').map((paragraph, index) => (
              <p key={index} className="text-gray-300 mb-6">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </article>
      <Footer />
    </div>
  );
};

export default BlogPost; 