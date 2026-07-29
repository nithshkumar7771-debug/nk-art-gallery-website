import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App'

// Let the browser's native scroll-position restoration jump instantly on
// back/forward instead of animating through the CSS `scroll-behavior: smooth`
// used for anchor-link navigation.
window.addEventListener('popstate', () => {
  document.documentElement.style.scrollBehavior = 'auto'
  window.setTimeout(() => {
    document.documentElement.style.scrollBehavior = ''
  }, 0)
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
