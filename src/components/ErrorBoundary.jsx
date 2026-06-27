import { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('[ErrorBoundary] Uncaught error:', error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#02020a] flex items-center justify-center px-6">
          <div className="max-w-md text-center flex flex-col items-center gap-6">
            <h1 className="font-serif text-3xl text-white tracking-wide">
              Something went wrong
            </h1>
            <p className="font-sans text-sm text-gray-400 leading-relaxed">
              An unexpected error occurred. Please try refreshing the page.
            </p>
            {import.meta.env.DEV && this.state.error && (
              <pre className="text-left text-xs text-red-400 bg-white/5 border border-white/10 rounded-xl p-4 w-full overflow-auto max-h-40">
                {this.state.error.message}
              </pre>
            )}
            <button
              onClick={this.handleReset}
              className="font-sans text-xs tracking-[0.2em] uppercase bg-cyan-400 text-black px-8 py-3 rounded-full font-bold transition-all duration-500 hover:scale-105 active:scale-95 cursor-pointer"
            >
              Try Again
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
