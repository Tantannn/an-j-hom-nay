import { Component, type ErrorInfo, type ReactNode } from 'react'

interface ErrorBoundaryProps {
  title: string
  retryLabel: string
  children: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(error, info.componentStack)
  }

  render() {
    if (!this.state.hasError) return this.props.children
    return (
      <div className="error-fallback" role="alert">
        <p className="error-fallback__title">😵 {this.props.title}</p>
        <button type="button" className="btn btn--primary" onClick={() => this.setState({ hasError: false })}>
          {this.props.retryLabel}
        </button>
      </div>
    )
  }
}
