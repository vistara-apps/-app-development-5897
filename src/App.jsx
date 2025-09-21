import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import Layout from './components/layout/Layout'
import HomePage from './pages/HomePage'
import ExperiencesPage from './pages/ExperiencesPage'
import ExperienceDetailPage from './pages/ExperienceDetailPage'
import ChefProfilePage from './pages/ChefProfilePage'
import BookingPage from './pages/BookingPage'

function App() {
  return (
    <AppProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/experiences" element={<ExperiencesPage />} />
          <Route path="/experience/:id" element={<ExperienceDetailPage />} />
          <Route path="/chef/:id" element={<ChefProfilePage />} />
          <Route path="/booking/:id" element={<BookingPage />} />
        </Routes>
      </Layout>
    </AppProvider>
  )
}

export default App