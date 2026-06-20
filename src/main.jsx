import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  componentDidCatch(error, info) {
    console.error('App crashed:', error, info);
  }
  render() {
    if (this.state.error) {
      return (
        <div style={{
          minHeight: '100vh', background: '#080706', color: '#fff',
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          justifyContent: 'center', padding: '2rem', fontFamily: 'Inter, sans-serif'
        }}>
          <div style={{ maxWidth: '480px', textAlign: 'center' }}>
            <p style={{ color: '#fcd34d', fontSize: '12px', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '12px' }}>
              Something went wrong
            </p>
            <h1 style={{ fontSize: '28px', fontWeight: '600', marginBottom: '16px' }}>
              The page couldn't load
            </h1>
            <p style={{ color: '#a8a29e', lineHeight: '1.6', marginBottom: '24px' }}>
              {this.state.error?.message || 'An unexpected error occurred.'}
            </p>
            <button
              onClick={() => window.location.reload()}
              style={{
                background: '#fcd34d', color: '#1c1917', border: 'none',
                padding: '12px 32px', borderRadius: '9999px', fontWeight: '700',
                fontSize: '14px', cursor: 'pointer'
              }}
            >
              Reload Page
            </button>
            <details style={{ marginTop: '24px', textAlign: 'left', color: '#78716c', fontSize: '12px' }}>
              <summary style={{ cursor: 'pointer', marginBottom: '8px' }}>Technical details</summary>
              <pre style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>
                {this.state.error?.stack}
              </pre>
            </details>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);
