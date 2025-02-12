import React from 'react';
import { useParams } from 'react-router-dom';
import Footer from './footer';
import Header from './Header';
import Markdown from 'markdown-to-jsx';
import indianaImage from '../assets/blog/indiana-stateramp-requirements.jpg';

const BlogPost = () => {
  const { id } = useParams();
  const [email, setEmail] = React.useState('');
  
  // Custom components for markdown rendering
  const options = {
    overrides: {
      h2: {
        component: ({ children }) => <h2 className="text-3xl font-semibold text-gray-900 mt-12 mb-6">{children}</h2>
      },
      strong: {
        component: ({ children }) => <strong className="font-semibold">{children}</strong>
      },
      ul: {
        component: ({ children }) => <ul className="list-disc pl-6 space-y-2 mb-6">{children}</ul>
      },
      li: {
        component: ({ children }) => <li className="text-gray-700">{children}</li>
      }
    }
  };
  
  // This would normally be fetched from an API
  const post = {
    id: "2025-indiana-fedramp-mandate-contractors",
    title: "Understanding Indiana's New StateRAMP Requirements: What Software Companies Need to Know",
    date: "2025-02-11",
    image: "https://images.unsplash.com/photo-1593096966468-c7869f66def9?q=80&w=1738&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    imageAlt: "Indiana State Capitol building with digital overlay representing cybersecurity",
    content: `The Indiana governor just issued an executive order requiring all software contractors to get a plan for **StateRAMP accreditation** by October 2025.

## What is StateRAMP?

StateRAMP is the cybersecurity framework all software companies must follow to be on a state government computer. It's nearly identical to FedRAMP (the Federal-level requirement).

## Who Needs to Get StateRAMP Certified?

If you're a software company working with the state of Indiana, you need StateRAMP certification. This new requirement affects any company that:

* Provides software or technology services to Indiana state agencies
* Handles state government data

## What Does the Governor's Order Actually Do?

The executive order makes **StateRAMP certification mandatory** for software vendors working with Indiana. The big deadline to know about is **October 2025** - that's when companies need to have started their compliance.

## The Cost Factor: What Companies Should Expect

Typically, companies spend:

* Around **$1.5-2M** all-in on StateRAMP
* Around **2 years** all-in for full accreditation
* StateRAMP is a major investment, especially for small businesses. But, it is an important accreditation to build a long-term government partnership.

## What Should Companies Do Next?

If you're affected by this requirement, you should start planning your StateRAMP certification process now by the October deadline. Archon offers an automated way to become StateRAMP compliant in weeks, saving 1 year of timeline and $1M+.

## The Bottom Line

Indiana's requirement reflects a trend towards cybersecurity requirements at the State level, with nearly 40 states requiring some form of StateRAMP.`,
    author: "Archon Technical Staff"
  };

  return (
    <div className="min-h-screen bg-white">
      <Header initialScrolled={true} />
      
      {/* Updated article structure */}
      <article>
        {/* Hero section with full-width image and overlay */}
        <div className="relative h-[60vh] min-h-[500px] w-full">
          {post.image && (
            <>
              <div className="absolute inset-0">
                <img 
                  src={post.image} 
                  alt={post.imageAlt} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/80" />
              </div>
            </>
          )}
          
          {/* Content overlay */}
          <div className="absolute inset-0 flex items-end">
            <div className="container mx-auto max-w-4xl px-4 pb-16">
              <div className="text-white">
                <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">{post.title}</h1>
                <div className="flex items-center gap-3 text-gray-200">
                  <span className="font-medium">{post.author}</span>
                  <span className="text-gray-400">•</span>
                  <time className="text-gray-400" dateTime={post.date}>
                    {new Date(post.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </time>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Article content */}
        <div className="container mx-auto max-w-3xl px-4 py-16">
          <div className="prose prose-gray max-w-none">
            <Markdown options={options}>{post.content}</Markdown>
          </div>
          
          {/* Contact Card */}
          <div className="mt-16 bg-gray-200 rounded-xl p-8">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="text-center md:text-left w-full">
                <p className="text-gray-900 mb-6">Want to learn more about how Archon can help you achieve StateRAMP compliance faster and more cost-effectively?</p>
                <form className="flex flex-col md:flex-row gap-4">
                  <input
                    type="email"
                    name="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-12 px-6 bg-white text-black placeholder:text-gray-500 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-200 transition-all w-full md:w-[280px]"
                    required
                  />
                  <button
                    type="submit"
                    className="h-12 px-10 bg-white text-black rounded-md hover:bg-gray-100 transition-colors font-light tracking-wider uppercase font-inter w-full md:w-[200px] whitespace-nowrap border border-gray-200"
                  >
                    Book a Demo
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
};

export default BlogPost; 