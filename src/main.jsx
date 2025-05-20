import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import { HelmetProvider } from 'react-helmet-async';
import { PostHogProvider } from 'posthog-js/react'

// Log environment variables (without sensitive data)
console.log('Environment:', {
  NODE_ENV: import.meta.env.MODE,
  BASE_URL: import.meta.env.BASE_URL,
  POSTHOG_HOST: import.meta.env.VITE_PUBLIC_POSTHOG_HOST ? 'configured' : 'missing',
  POSTHOG_KEY: import.meta.env.VITE_PUBLIC_POSTHOG_KEY ? 'configured' : 'missing'
});

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '20px', textAlign: 'center', color: '#333' }}>
          <h1>Something went wrong.</h1>
          <p>Please try refreshing the page.</p>
          <pre style={{ textAlign: 'left', margin: '20px', padding: '10px', background: '#f5f5f5' }}>
            {this.state.error?.toString()}
          </pre>
        </div>
      );
    }

    return this.props.children;
  }
}

const posthogOptions = {
  api_host: import.meta.env.VITE_PUBLIC_POSTHOG_HOST || 'https://app.posthog.com',
  person_profiles: 'identified_only',
  loaded: (posthog) => {
    console.log('PostHog loaded successfully');
  },
  capture_pageview: false // We'll handle this manually
}

// Ensure the root element exists
const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Root element not found');
}

try {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <ErrorBoundary>
        <PostHogProvider 
          apiKey={import.meta.env.VITE_PUBLIC_POSTHOG_KEY}
          options={posthogOptions}
        >
          <HelmetProvider>
            <App />
          </HelmetProvider>
        </PostHogProvider>
      </ErrorBoundary>
    </React.StrictMode>
  );
} catch (error) {
  console.error('Failed to render app:', error);
  rootElement.innerHTML = `
    <div style="padding: 20px; text-align: center; color: #333;">
      <h1>Failed to load application</h1>
      <p>Please try refreshing the page.</p>
      <pre style="text-align: left; margin: 20px; padding: 10px; background: #f5f5f5;">
        ${error.toString()}
      </pre>
    </div>
  `;
}
