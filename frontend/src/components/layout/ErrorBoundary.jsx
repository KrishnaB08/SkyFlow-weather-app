import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import Button from '../ui/Button.jsx';
import { ROUTES } from '../../constants/routes.js';

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('ErrorBoundary:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-6">
          <div className="glass-card max-w-md p-10 text-center flex flex-col gap-4">
            <h1 className="text-2xl font-bold text-text-primary">Something went wrong</h1>
            <p className="text-text-secondary text-sm">The sky cleared, but we hit a snag. Please try again.</p>
            <Link to={ROUTES.HOME}>
              <Button className="w-full">Return home</Button>
            </Link>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
