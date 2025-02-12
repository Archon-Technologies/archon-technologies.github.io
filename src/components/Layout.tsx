import { Outlet } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Header from './Header';
import Footer from './footer';

export default function Layout() {
  return (
    <>
      <Helmet>
        <title>Archon - FedRAMP Compliance Automation</title>
        <meta name="description" content="Archon automates FedRAMP and StateRAMP compliance for software companies, saving 10 months and $1M. Get certified 80% faster with our automated compliance tools." />
        <link rel="canonical" href="https://archon.inc" />
        
        {/* OpenGraph tags */}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Archon" />
        <meta property="og:url" content="https://archon.inc" />
        <meta property="og:title" content="Archon - FedRAMP Compliance Automation" />
        <meta property="og:description" content="Save 10 months and $1M on FedRAMP certification. Archon automates federal software compliance so you can sell to government faster." />
        <meta property="og:image" content="https://archon.inc/archon-og.png" />
        <meta property="og:image:secure_url" content="https://archon.inc/archon-og.png" />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Archon FedRAMP Compliance Automation" />

        {/* Twitter Card tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Archon - FedRAMP Compliance Automation" />
        <meta name="twitter:description" content="Save 10 months and $1M on FedRAMP certification. Archon automates federal software compliance so you can sell to government faster." />
        <meta name="twitter:image" content="https://archon.inc/archon-og.png" />
      </Helmet>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
} 