import React, { Component } from 'react';

export class ErrorBoundary extends Component {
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

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100">
          <div className="glass-card max-w-md p-8 text-center flex flex-col gap-4 shadow-xl">
            <h1 className="text-2xl font-bold text-red-500">Something went wrong</h1>
            <p className="text-slate-650 dark:text-slate-400">
              SkyFlow encountered an unexpected error. Please refresh the page or try again later.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="mt-2 px-6 py-2.5 bg-emerald-605 hover:bg-emerald-700 text-white rounded-xl font-medium transition-all shadow-lg active:scale-95"
            >
              Refresh Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
