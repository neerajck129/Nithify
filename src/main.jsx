import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { PlayerProvider } from './context/PlayerContext'
import Maintenance from './Maintenance'
import './index.css'

const MAINTENANCE = import.meta.env.VITE_MAINTENANCE_MODE === 'true' // when true, nothing else mounts, so no API calls are made
ReactDOM.createRoot(document.getElementById('root')).render(
  MAINTENANCE ? <Maintenance /> : <BrowserRouter><PlayerProvider><App /></PlayerProvider></BrowserRouter>)
