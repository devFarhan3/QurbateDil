import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
    errorMessage: '',
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    let readable = error.message || 'An unexpected application error occurred.';
    try {
      const parsed = JSON.parse(error.message) as { error?: string; operationType?: string };
      if (parsed && parsed.error) {
        readable = parsed.error.includes('Missing or insufficient permissions')
          ? 'Your session does not have permission for this action. Please sign in again.'
          : parsed.error;
      }
    } catch {
      // Keep plain error message
    }
    return { hasError: true, errorMessage: readable };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application ErrorBoundary:', error, info.componentStack);
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }
    const isUrdu = document.documentElement.lang === 'ur';

    return (
      <div
        className="wrap"
        dir={isUrdu ? 'rtl' : 'ltr'}
        style={{
          paddingBlock: 96,
          display: 'grid',
          placeItems: 'center',
          minHeight: '60vh',
        }}
      >
        <div
          style={{
            maxWidth: 520,
            width: '100%',
            background: '#fff',
            border: '1px solid var(--line)',
            padding: '40px 32px',
          }}
        >
          <p className="eyebrow">{isUrdu ? 'قربتِ دل' : 'Qurbat-e-Dil'}</p>
          <h2 className="hd h2" style={{ marginTop: 12, fontSize: 34 }}>
            {isUrdu ? 'کچھ غلط ہو گیا' : 'Something went wrong'}
          </h2>
          <p className="lead" style={{ marginTop: 14, fontSize: 15 }}>
            {this.state.errorMessage}
          </p>
          <button
            type="button"
            className="btn btn-primary"
            style={{ marginTop: 24 }}
            onClick={() => {
              this.setState({ hasError: false, errorMessage: '' });
              window.location.hash = '#top';
            }}
          >
            {isUrdu ? 'ہوم پر واپس جائیں' : 'Return to Home'}
          </button>
        </div>
      </div>
    );
  }
}
