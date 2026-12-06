import './index.css'
import App from './App.jsx'
import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Production pages are prerendered; the dev server starts from an empty root.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
