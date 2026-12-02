import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

const assetBase = `${import.meta.env.BASE_URL}assets/`
document.documentElement.style.setProperty('--hero-background-image', `url("${assetBase}4ab21.png")`)
document.documentElement.style.setProperty('--review-background-image', `url("${assetBase}8b675.png")`)
document.documentElement.style.setProperty('--story-background-image', `url("${assetBase}8b677.png")`)

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
