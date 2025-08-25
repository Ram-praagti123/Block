import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Datafeching from './componet/Context/Datafeching.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Datafeching>  <App /></Datafeching>


  </StrictMode>,
)
