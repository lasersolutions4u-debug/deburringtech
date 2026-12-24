import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { preloadForPath } from './routeLoaders'
import './styles/global.css'

async function boot() {
  try {
    await preloadForPath(window.location.pathname)
  } catch {
    // Render anyway so a failed chunk load does not leave the prerendered page stuck.
  }

  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </StrictMode>,
  )
}

void boot()
