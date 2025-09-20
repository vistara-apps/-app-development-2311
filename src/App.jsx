import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import PetDetailPage from './pages/PetDetailPage'
import AdoptionApplicationPage from './pages/AdoptionApplicationPage'
import ShelterDashboard from './pages/ShelterDashboard'
import AdopterDashboard from './pages/AdopterDashboard'

function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/pet/:id" element={<PetDetailPage />} />
            <Route path="/apply/:petId" element={<AdoptionApplicationPage />} />
            <Route path="/shelter/dashboard" element={<ShelterDashboard />} />
            <Route path="/adopter/dashboard" element={<AdopterDashboard />} />
          </Routes>
        </Layout>
      </div>
    </AppProvider>
  )
}

export default App