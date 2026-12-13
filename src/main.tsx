import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { LazyMotion, domAnimation } from 'framer-motion'
import './styles/index.css'
import App from './App'
import { ErrorBoundary } from './components/ErrorBoundary'
import { forceMotion } from './lib/env'

if (forceMotion) document.documentElement.classList.add('force-motion')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary label="App">
      <LazyMotion features={domAnimation} strict>
        <App />
      </LazyMotion>
    </ErrorBoundary>
  </StrictMode>,
)
