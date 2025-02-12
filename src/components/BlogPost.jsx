import React from 'react';
import { useParams } from 'react-router-dom';
import Header from './Header';
import Footer from './footer';
import { marked } from 'marked';

const BlogPost = () => {
  const { id } = useParams();
  
  // This would normally be fetched from an API
  const post = {
    id: 1,
    title: "Understanding Indiana's New StateRAMP Requirements: What Software Companies Need to Know",
    date: "2024-03-20",
    content: `The Indiana governor just issued an executive order requiring all software contractors to get a plan for **StateRAMP accreditation** by October 2025.

## What is StateRAMP?

StateRAMP is the cybersecurity framework all software companies must follow to be on a state government computer. It's nearly identical to FedRAMP (the Federal-level requirement).

## Who Needs to Get StateRAMP Certified?

If you're a software company working with the state of Indiana, you need StateRAMP certification. This new requirement affects any company that:
- Provides software or technology services to Indiana state agencies
- Handles state government data

## What Does the Governor's Order Actually Do?

The executive order makes **StateRAMP certification mandatory** for software vendors working with Indiana. The big deadline to know about is **October 2025** - that's when companies need to have started their compliance.

## The Cost Factor: What Companies Should Expect

Typically, companies spend:
- Around **$1.5-2M** all-in on StateRAMP
- Around **2 years** all-in for full accreditation

StateRAMP is a major investment, especially for small businesses. But, it is an important accreditation to build a long-term government partnership.

## What Should Companies Do Next?

If you're affected by this requirement, you should start planning your StateRAMP certification process now by the October deadline. Archon offers an automated way to become StateRAMP compliant in weeks, saving 1 year of timeline and $1M+.

## The Bottom Line

Indiana's requirement reflects a trend towards cybersecurity requirements at the State level, with nearly 40 states requiring some form of StateRAMP. Learn more about how you can save $1M+ and 1 year of timeline, by using Archon, an automated solution for StateRAMP compliance here [LINK HERE].`,
    author: "Sam Jung",
    authorTitle: "Co-Founder of Archon Technologies",
    authorImage: "https://randomuser.me/api/portraits/men/44.jpg"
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
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-8">{post.title}</h1>
          <div className="prose prose-invert prose-headings:font-bold prose-strong:text-blue-400 max-w-none">
            {post.content.split('\n\n').map((paragraph, index) => (
              <div key={index} className="text-gray-300 mb-6"
                   dangerouslySetInnerHTML={{ __html: marked(paragraph) }} />
            ))}
          </div>
        </div>
      </article>
      <Footer />
    </div>
  );
};

export default BlogPost; 