import React from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/inter/opsz.css'
import '@fontsource/jetbrains-mono/cyrillic-400.css'
import '@fontsource/jetbrains-mono/latin-400.css'
import './styles/tokens.css'
import './styles/app.css'
import { App, ErrorBoundary } from './app/App'
import { StoreProvider } from './app/store'
import { initTelegram } from './lib/telegram'

initTelegram()
createRoot(document.getElementById('root')!).render(
  <React.StrictMode><ErrorBoundary><StoreProvider><App /></StoreProvider></ErrorBoundary></React.StrictMode>,
)
