import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './styles/theme.css'
import './styles/app.css'
import './styles/components.css'
import './styles/v3.css'
import App from './App'
import { I18nProvider } from './i18n/I18nProvider'
import { PrefsProvider } from './theme/PrefsProvider'

document.documentElement.classList.add('contact-enhanced')

const container = document.getElementById('root')
if (!container) throw new Error('Portfolio root element is missing.')

const application = (
  <StrictMode><PrefsProvider><I18nProvider><App /></I18nProvider></PrefsProvider></StrictMode>
)

// Production HTML contains prerendered elements; Vite development HTML does not.
if (container.childElementCount > 0) hydrateRoot(container, application)
else createRoot(container).render(application)
