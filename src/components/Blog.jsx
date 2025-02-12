import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Header from './Header';

const Blog = () => {
  const blogPosts = [
    {
      id: "2025-indiana-fedramp-mandate-contractors",
      title: "Understanding Indiana's New StateRAMP Requirements: What Software Companies Need to Know",
      date: "2025-02-11",
      image: "https://images.unsplash.com/photo-1593096966468-c7869f66def9?q=80&w=1738&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      imageAlt: "Indiana State Capitol building with digital overlay representing cybersecurity",
      summary: "Learn about Indiana's new executive order requiring StateRAMP accreditation for software contractors by October 2025, and how to prepare your company for compliance.",
      author: "Archon Technical Staff"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>StateRAMP & FedRAMP Compliance Blog | Archon</title>
        <meta name="description" content="Expert insights on StateRAMP, FedRAMP, and government compliance requirements. Stay informed with the latest updates and best practices." />
        <meta name="keywords" content="StateRAMP, FedRAMP, government compliance, cybersecurity requirements, software compliance" />
        
        {/* Open Graph tags */}
        <meta property="og:title" content="StateRAMP & FedRAMP Compliance Blog | Archon" />
        <meta property="og:description" content="Expert insights on StateRAMP, FedRAMP, and government compliance requirements." />
        <meta property="og:type" content="website" />
        
        {/* Twitter Card tags */}
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="StateRAMP & FedRAMP Compliance Blog | Archon" />
        <meta name="twitter:description" content="Expert insights on StateRAMP, FedRAMP, and government compliance requirements." />
      </Helmet>

      <Header initialScrolled={true} />
      
      <main>
        {/* Hero section with pattern */}
        <div className="relative bg-gradient-to-b from-gray-50 to-white">
          <div className="absolute inset-0 opacity-[0.03]" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
          
          <section className="relative pt-40 pb-24 px-4">
            <div className="container mx-auto max-w-6xl">
              <div className="text-center mb-16">
                <div className="inline-block mb-6">
                  <span className="bg-blue-50 text-blue-600 rounded-full px-4 py-1 text-sm font-medium">
                    Our Blog
                  </span>
                </div>
                <h1 className="text-4xl md:text-5xl font-light text-gray-900 mb-6">
                  Latest Insights
                </h1>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                  Stay informed with our latest articles on FedRAMP, StateRAMP, and government compliance. 
                  Our experts share insights, best practices, and updates to help you navigate the complex 
                  world of government security requirements.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-8">
                {blogPosts.map((post) => (
                  <article key={post.id} className="bg-white shadow-sm border border-gray-100 rounded-xl overflow-hidden hover:shadow-md transition-all duration-300">
                    <Link to={`/blog/${post.id}`} className="block">
                      <div className="flex flex-col md:flex-row h-full">
                        {post.image && (
                          <div className="md:w-1/3 relative">
                            <img 
                              src={post.image} 
                              alt={post.imageAlt} 
                              className="w-full h-full object-cover absolute inset-0"
                            />
                          </div>
                        )}
                        <div className="md:w-2/3 p-8">
                          <div className="flex items-center gap-4 mb-4">
                            <div className="flex items-center gap-2">
                              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                                <span className="text-blue-600 text-sm font-medium">
                                  {post.author.split(' ').map(word => word[0]).join('')}
                                </span>
                              </div>
                              <h3 className="text-gray-900 font-medium">{post.author}</h3>
                              <span className="text-gray-400 mx-2">•</span>
                              <time className="text-gray-500 text-sm" dateTime={post.date}>
                                {new Date(post.date).toLocaleDateString('en-US', {
                                  month: 'long',
                                  day: 'numeric',
                                  year: 'numeric'
                                })}
                              </time>
                            </div>
                          </div>
                          <h2 className="text-2xl font-light text-gray-900 mb-4">{post.title}</h2>
                          <p className="text-gray-600 mb-4 leading-relaxed">{post.summary}</p>
                          <div className="flex items-center text-blue-600 font-medium">
                            <span>Read Article</span>
                            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </div>

        <div className="container mx-auto max-w-6xl">
          {/* Add breadcrumbs for SEO */}
          <nav aria-label="Breadcrumb" className="py-4">
            <ol className="flex items-center space-x-2 text-sm text-gray-500">
              <li><Link to="/" className="hover:text-gray-700">Home</Link></li>
              <li><span className="mx-2">/</span></li>
              <li><span className="text-gray-900">Blog</span></li>
            </ol>
          </nav>
        </div>
      </main>
    </div>
  );
};

export default Blog; 