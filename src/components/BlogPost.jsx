import React from 'react';
import { useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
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
    ogImage: "https://archon.inc/archon-og.png",
    imageAlt: "Indiana State Capitol building with digital overlay representing cybersecurity",
    description: "Comprehensive guide to Indiana's 2025 StateRAMP requirements for software contractors. Learn about compliance deadlines, costs, and implementation strategies.",
    keywords: "StateRAMP, Indiana cybersecurity, government compliance, software contractors, state requirements",
    content: `The Indiana governor just issued an [executive order](https://www.in.gov/gov/files/EO-25-19.pdf) requiring all software contractors to get a plan for **StateRAMP accreditation** by October 2025.

## What is StateRAMP?

StateRAMP is the cybersecurity framework all software companies must follow to be on a state government computer. It's nearly identical to FedRAMP (the Federal-level requirement).

## Who Needs to Get StateRAMP Certified?

Under the executive order, the following types of companies will need to obtain StateRAMP certification if they want to continue doing business with the state of Indiana:

- **Cloud Service Providers (CSPs)**: Companies offering SaaS, PaaS, or IaaS solutions
- **Software Vendors**: Companies providing applications to state employees or citizens
- **Data Management Companies**: Organizations handling state government data
- **IT Contractors**: Technology contractors managing state systems

The requirement applies to both existing contractors and new vendors seeking to work with Indiana state agencies.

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

Indiana's requirement reflects a trend towards cybersecurity requirements at the State level, with nearly 40 states requiring some form of StateRAMP.

**Read the full executive order: [https://www.in.gov/gov/files/EO-25-19.pdf](https://www.in.gov/gov/files/EO-25-19.pdf)**`,
    author: "Archon Technical Staff"
  };

  // Add structured data for Google
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": post.title,
    "datePublished": post.date,
    "dateModified": post.date,
    "image": post.ogImage,
    "author": {
      "@type": "Organization",
      "name": post.author
    },
    "publisher": {
      "@type": "Organization",
      "name": "Archon",
      "logo": {
        "@type": "ImageObject",
        "url": "https://yoursite.com/logo.png" // Update with actual logo URL
      }
    },
    "description": post.description
  };

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>{post.title} | Archon Blog</title>
        <meta name="description" content={post.description} />
        <meta name="keywords" content={post.keywords} />
        
        {/* Add base URL */}
        <meta property="og:locale" content="en_US" />
        <meta property="og:site_name" content="Archon" />
        <meta property="og:url" content={`https://archon.inc/blog/${post.id}`} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.description} />
        <meta property="og:image" content={post.ogImage} />
        <meta property="og:image:secure_url" content={post.ogImage} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:type" content="article" />
        <meta property="article:published_time" content={post.date} />
        <meta property="article:author" content={post.author} />
        
        {/* Twitter Card tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={post.title} />
        <meta name="twitter:description" content={post.description} />
        <meta name="twitter:image" content={post.ogImage} />
        <meta name="twitter:image:width" content="1200" />
        <meta name="twitter:image:height" content="630" />
        
        {/* Structured data */}
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      <Header initialScrolled={true} />
      
      {/* Article with semantic HTML */}
      <main>
        <article itemScope itemType="https://schema.org/Article">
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

          {/* Article content with semantic HTML */}
          <div className="container mx-auto max-w-3xl px-4 py-16">
            <div className="prose prose-gray max-w-none" itemProp="articleBody">
              <Markdown options={options}>{post.content}</Markdown>
            </div>
            
            {/* Enhanced contact card with semantic HTML */}
            <aside className="mt-16 bg-gray-200 rounded-xl p-8">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="text-center md:text-left w-full">
                  <h2 className="text-xl font-semibold mb-4">Get Expert Help with StateRAMP Compliance</h2>
                  <p className="text-gray-900 mb-6">Want to learn more about how Archon can help you achieve StateRAMP compliance faster and more cost-effectively?</p>
                  <form 
                    className="flex flex-col md:flex-row gap-4" 
                    action="https://formspree.io/f/mbldazlg" 
                    method="POST"
                  >
                    <input
                      type="email"
                      name="email"
                      placeholder="your@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="h-12 px-6 bg-white text-black placeholder:text-gray-500 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-200 transition-all flex-1 md:max-w-[350px]"
                      required
                    />
                    <input 
                      type="hidden" 
                      name="source" 
                      value={`Blog Post: ${post.id}`} 
                    />
                    <button
                      type="submit"
                      className="h-12 px-12 bg-white text-black rounded-md hover:bg-gray-100 transition-colors font-light tracking-wider uppercase font-inter border border-gray-200 whitespace-nowrap flex items-center justify-center"
                    >
                      Free Consultation
                    </button>
                  </form>
                </div>
              </div>
            </aside>
          </div>
        </article>
      </main>
    </div>
  );
};

export default BlogPost; 