import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
  variant?: 'page' | 'section';
  label?: string;
  resetKey?: string | number | null;
  onReset?: () => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    // Log diagnostics in development without exposing internals in the UI
    const isDev = Boolean((import.meta as { env?: { DEV?: boolean } }).env?.DEV);
    if (isDev) {
      console.error('ErrorBoundary caught an error:', error, info.componentStack);
    }
  }

  componentDidUpdate(prevProps: ErrorBoundaryProps): void {
    if (
      this.state.hasError &&
      this.props.resetKey !== undefined &&
      prevProps.resetKey !== this.props.resetKey
    ) {
      this.setState({ hasError: false });
    }
  }

  private handleReset = (): void => {
    this.setState({ hasError: false });
    if (this.props.onReset) {
      this.props.onReset();
    } else if (this.props.variant === 'page' && typeof window !== 'undefined') {
      window.location.reload();
    }
  };

  render(): React.ReactNode {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const { variant = 'section', label = 'This section' } = this.props;

    if (variant === 'page') {
      return (
        <div
          role="alert"
          className="flex min-h-screen flex-col items-center justify-center bg-[#F8FAFC] px-6 text-center text-[#0F172A] dark:bg-[#050508] dark:text-[#F1F5F9]"
        >
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 bg-white text-sky-700 dark:border-white/10 dark:bg-[#0C1018] dark:text-sky-400">
            <AlertTriangle className="h-5 w-5" aria-hidden="true" />
          </div>
          <h1 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
            Something went wrong
          </h1>
          <p className="mt-2 max-w-md text-sm text-slate-600 dark:text-slate-400">
            The portfolio hit an unexpected display error. Reloading usually clears it right away.
          </p>
          <button
            type="button"
            onClick={this.handleReset}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Reload portfolio</span>
          </button>
        </div>
      );
    }

    return (
      <div
        role="alert"
        className="mx-auto my-4 flex max-w-2xl flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white/90 px-6 py-8 text-center dark:border-white/10 dark:bg-[#0C1018]"
      >
        <AlertTriangle
          className="mb-2.5 h-5 w-5 text-sky-700 dark:text-sky-400"
          aria-hidden="true"
        />
        <p className="text-sm font-semibold text-slate-900 dark:text-white">
          {label} could not be displayed
        </p>
        <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
          The rest of the portfolio is unaffected. You can try loading it again below.
        </p>
        <button
          type="button"
          onClick={this.handleReset}
          className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3.5 py-1.5 text-xs font-semibold text-slate-800 transition hover:border-sky-600 hover:text-sky-700 dark:border-white/15 dark:text-slate-100 dark:hover:border-sky-400 dark:hover:text-sky-400"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Try again</span>
        </button>
      </div>
    );
  }
}
