import { Component } from 'react';

/**
 * Lightweight ErrorBoundary component to catch rendering errors in child trees.
 * Prevents full-screen crashes and renders an accessible fallback UI with reset capability.
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
    if (this.props.onReset) {
      this.props.onReset();
    }
  };

  returnFallback() {
    return (
      <div className="state-container state-error" role="alert">
        <p className="state-message error-text">
          Something went wrong while rendering this section.
        </p>
        <p className="placeholder-subtext">
          {this.state.error?.message || 'An unexpected rendering error occurred.'}
        </p>
        <button
          type="button"
          className="btn-secondary retry-btn"
          onClick={this.handleReset}
        >
          Try Again
        </button>
      </div>
    );
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || this.returnFallback();
    }
    return this.props.children;
  }
}