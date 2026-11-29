import { StrictMode } from 'react'
import { hydrateRoot } from 'react-dom/client'
import './styles/theme.css'
import './styles/app.css'
import App from './App'
import { I18nProvider } from './i18n/I18nProvider'
import { PrefsProvider } from './theme/PrefsProvider'

hydrateRoot(document.getElementById('root')!,
  <StrictMode><PrefsProvider><I18nProvider><App /></I18nProvider></PrefsProvider></StrictMode>,
)
