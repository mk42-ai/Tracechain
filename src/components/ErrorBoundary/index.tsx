import { Component, ReactNode, ErrorInfo } from "react";
import { Props, State } from "./type";

export class ErrorBoundaryClass extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, resetKey: 0 };
  }

  static getDerivedStateFromError(error: Error): Partial<State> {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("ErrorBoundary caught an error:", error, info);
  }

  reset = () => {
    this.setState((prev) => ({
      hasError: false,
      error: undefined,
      resetKey: prev.resetKey + 1,
    }));
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex items-center justify-center h-screen w-screen bg-glass p-6">
          <div className="max-w-md w-full bg-gradient-linear rounded-lg p-6 shadow-xl text-white flex flex-col items-center">
            <h2 className="text-2xl font-semibold mb-4">
              {this.props.fallback ? this.props.fallback : "Something went wrong!"}
            </h2>
            {import.meta.env.MODE === 'development' && (
              <pre className="text-xs bg-[#0e1e2e] p-2 rounded mt-2 w-full overflow-x-auto">
                {this.state.error?.stack}
              </pre>
            )}
            <button
              onClick={this.reset}
              className="bg-gradient-linear mt-2"
            >
              <div className="gradient-btn px-4 py-2 text-white rounded">
                Try Again
              </div>
            </button>
          </div>
        </div>
      );
    }

    // Reset children on retry
    return <div key={this.state.resetKey}>{this.props.children}</div>;
  }
}

// Playground for dev
export const ErrorBoundaryPlayground: React.FC<{ fallback?: ReactNode; children: ReactNode }> = ({ fallback, children }) => (
  <ErrorBoundaryClass fallback={fallback}>{children}</ErrorBoundaryClass>
);

export default ErrorBoundaryClass;
