import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import { store } from './app/store.js'
import { Check } from 'lucide-react'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store = {store}>
    <App />
    </Provider>
  </StrictMode>,
)

// provider- react whole application ne redux stre sathe connect kre che
// store - apne banavelo reduxstore ape Che
// app - apdi website no main componenr

