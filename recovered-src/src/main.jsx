import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { store } from './store/store'
import './index.css'
import App from './App.jsx'
import { applyQaOverride } from './utils/variant'
import { getPostHog } from './utils/posthogClient'

applyQaOverride()
// Start PostHog (and its experiment flag request) now, in parallel with the app loading,
// so a first-time visitor is not left waiting on it when the page is ready.
getPostHog()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
)
