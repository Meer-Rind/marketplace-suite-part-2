import React from 'react'
import { Routes, Route } from 'react-router-dom'
import DashboardLayout from './components/layout/DashboardLayout.jsx'
import Dashboard from './pages/Dashboard.jsx'
import KeywordGenerator from './pages/KeywordGenerator.jsx'
import PricingAssistant from './pages/PricingAssistant.jsx'
import ImageAnalyzer from './pages/ImageAnalyzer.jsx'
import Settings from './pages/Settings.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<DashboardLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/keyword-generator" element={<KeywordGenerator />} />
        <Route path="/pricing-assistant" element={<PricingAssistant />} />
        <Route path="/image-analyzer" element={<ImageAnalyzer />} />
        <Route path="/settings" element={<Settings />} />
      </Route>
    </Routes>
  )
}
