import React from 'react';

export default class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('App render error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-slate-100 p-6">
          <div className="max-w-2xl w-full bg-white border border-red-200 rounded-xl shadow-sm p-6">
            <h1 className="text-xl font-semibold text-red-700 mb-2">UI failed to render</h1>
            <p className="text-slate-600 mb-4">
              Open browser DevTools Console for details. A runtime error blocked the dashboard.
            </p>
            <pre className="text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded p-3 overflow-auto">
              {this.state.error?.message || 'Unknown error'}
            </pre>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
