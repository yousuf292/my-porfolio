import { Component, type ReactNode } from 'react'

type Props = { children: ReactNode; fallback?: ReactNode; label?: string }
export class ErrorBoundary extends Component<Props, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch(error: unknown) {
    console.error(`[${this.props.label ?? 'ErrorBoundary'}]`, error)
  }
  render() {
    if (this.state.failed) {
      return (
        this.props.fallback ?? (
          <div role="alert" className="container-x py-24 text-mute">
            Something went wrong loading this part of the page. Please refresh.
          </div>
        )
      )
    }
    return this.props.children
  }
}
