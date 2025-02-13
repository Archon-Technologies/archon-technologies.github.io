import { Outlet } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Header from './Header';
import Footer from './footer';

// Define metadata configuration object
const metadata = {
  title: "Archon - FedRAMP Compliance Automation",
  description: "Archon automates FedRAMP and StateRAMP compliance for software companies, saving 10 months and $1M. Get certified 80% faster with our automated compliance tools.",
  baseUrl: "https://archon.inc",
  openGraph: {
    type: "website",
    siteName: "Archon",
    title: "Archon - FedRAMP Compliance Automation",
    description: "Save 10 months and $1M on FedRAMP certification. Archon automates federal software compliance so you can sell to government faster.",
    images: [
      {
        url: "/archon-og.png",
        width: 1200,
        height: 630,
        alt: "Archon FedRAMP Compliance Automation",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Archon - FedRAMP Compliance Automation",
    description: "Save 10 months and $1M on FedRAMP certification. Archon automates federal software compliance so you can sell to government faster.",
    images: ["/archon-og.png"],
  },
};

export default function Layout() {
  const ogImageUrl = `${metadata.baseUrl}${metadata.openGraph.images[0].url}`;

  return (
    <>
      <Helmet>
        <title>{metadata.title}</title>
        <meta name="description" content={metadata.description} />
        <link rel="canonical" href={metadata.baseUrl} />
        
        {/* OpenGraph tags */}
        <meta property="og:type" content={metadata.openGraph.type} />
        <meta property="og:site_name" content={metadata.openGraph.siteName} />
        <meta property="og:url" content={metadata.baseUrl} />
        <meta property="og:title" content={metadata.openGraph.title} />
        <meta property="og:description" content={metadata.openGraph.description} />
        <meta property="og:image" content={ogImageUrl} />
        <meta property="og:image:secure_url" content={ogImageUrl} />
        <meta property="og:image:type" content={metadata.openGraph.images[0].type} />
        <meta property="og:image:width" content={metadata.openGraph.images[0].width.toString()} />
        <meta property="og:image:height" content={metadata.openGraph.images[0].height.toString()} />
        <meta property="og:image:alt" content={metadata.openGraph.images[0].alt} />

        {/* Twitter Card tags */}
        <meta name="twitter:card" content={metadata.twitter.card} />
        <meta name="twitter:title" content={metadata.twitter.title} />
        <meta name="twitter:description" content={metadata.twitter.description} />
        <meta name="twitter:image" content={ogImageUrl} />
      </Helmet>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
} 