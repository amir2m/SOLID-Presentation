import '@fontsource-variable/vazirmatn'
import '@fontsource-variable/jetbrains-mono'
import './styles/globals.css'

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './app/App'
import { preloadHighlighter } from './components/code/highlighter'

preloadHighlighter()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
