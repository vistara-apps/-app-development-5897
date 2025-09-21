import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Search, User, Menu, X } from 'lucide-react'
import { useApp } from '../../context/AppContext'

export default function Header() {
  const { searchQuery, dispatch } = useApp()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate('/experiences')
    }
  }

  return (
    <header className="bg-surface shadow-card border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">C</span>
            </div>
            <span className="font-bold text-xl text-text-primary hidden sm:block">CulinaryConnect</span>
          </Link>

          {/* Search Bar - Desktop */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search experiences, chefs, or cuisines..."
                value={searchQuery}
                onChange={(e) => dispatch({ type: 'SET_SEARCH_QUERY', payload: e.target.value })}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              <Search className="absolute left-3 top-2.5 h-5 w-5 text-text-secondary" />
            </div>
          </form>

          {/* Navigation - Desktop */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link to="/experiences" className="text-text-primary hover:text-primary transition-colors">
              Experiences
            </Link>
            <Link to="#" className="text-text-primary hover:text-primary transition-colors">
              Become a Chef
            </Link>
            <button className="flex items-center space-x-1 text-text-primary hover:text-primary transition-colors">
              <User className="h-5 w-5" />
              <span>Sign In</span>
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            <form onSubmit={handleSearch} className="mb-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search experiences..."
                  value={searchQuery}
                  onChange={(e) => dispatch({ type: 'SET_SEARCH_QUERY', payload: e.target.value })}
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
                <Search className="absolute left-3 top-2.5 h-5 w-5 text-text-secondary" />
              </div>
            </form>
            <nav className="space-y-2">
              <Link
                to="/experiences"
                className="block py-2 text-text-primary hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Experiences
              </Link>
              <Link
                to="#"
                className="block py-2 text-text-primary hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Become a Chef
              </Link>
              <button className="flex items-center space-x-1 py-2 text-text-primary hover:text-primary transition-colors">
                <User className="h-5 w-5" />
                <span>Sign In</span>
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}