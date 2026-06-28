import { Component } from 'react';

export default class ThreeErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? (
          <div className="flex h-full w-full items-center justify-center bg-black/50">
            <div className="h-24 w-8 rounded-full bg-gradient-to-b from-rose-gold/40 to-transparent" />
          </div>
        )
      );
    }
    return this.props.children;
  }
}
