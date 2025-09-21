import React from 'react'
import { Filter } from 'lucide-react'
import Button from '../ui/Button'
import { useApp } from '../../context/AppContext'

export default function ExperienceFilters() {
  const { filters, dispatch } = useApp()
  
  const cuisineTypes = ['Italian', 'Japanese', 'French', 'Mexican', 'Indian', 'Thai']
  const locations = ['Manhattan, NY', 'Brooklyn, NY', 'Queens, NY', 'Bronx, NY']
  const priceRanges = [
    { label: 'Under $50', value: '0-50' },
    { label: '$50-$100', value: '50-100' },
    { label: '$100-$150', value: '100-150' },
    { label: '$150+', value: '150+' }
  ]

  const handleFilterChange = (filterType, value) => {
    dispatch({
      type: 'SET_FILTERS',
      payload: { [filterType]: value }
    })
  }

  const clearFilters = () => {
    dispatch({
      type: 'SET_FILTERS',
      payload: {
        cuisine: '',
        location: '',
        priceRange: '',
        date: '',
        dietary: ''
      }
    })
  }

  return (
    <div className="bg-surface p-4 sm:p-6 rounded-xl shadow-card border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <Filter className="h-5 w-5 text-primary" />
          <h3 className="font-semibold text-text-primary">Filters</h3>
        </div>
        <Button variant="ghost" size="sm" onClick={clearFilters}>
          Clear All
        </Button>
      </div>

      <div className="space-y-6">
        {/* Cuisine Type */}
        <div>
          <label className="block text-sm font-medium text-text-primary mb-3">
            Cuisine Type
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {cuisineTypes.map(cuisine => (
              <button
                key={cuisine}
                onClick={() => handleFilterChange('cuisine', cuisine === filters.cuisine ? '' : cuisine)}
                className={`px-3 py-2 text-sm rounded-lg border transition-all ${
                  filters.cuisine === cuisine
                    ? 'bg-primary text-white border-primary'
                    : 'bg-white text-text-secondary border-gray-200 hover:border-primary'
                }`}
              >
                {cuisine}
              </button>
            ))}
          </div>
        </div>

        {/* Location */}
        <div>
          <label className="block text-sm font-medium text-text-primary mb-3">
            Location
          </label>
          <select
            value={filters.location}
            onChange={(e) => handleFilterChange('location', e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            <option value="">All Locations</option>
            {locations.map(location => (
              <option key={location} value={location}>{location}</option>
            ))}
          </select>
        </div>

        {/* Price Range */}
        <div>
          <label className="block text-sm font-medium text-text-primary mb-3">
            Price Range
          </label>
          <div className="space-y-2">
            {priceRanges.map(range => (
              <label key={range.value} className="flex items-center space-x-2">
                <input
                  type="radio"
                  name="priceRange"
                  value={range.value}
                  checked={filters.priceRange === range.value}
                  onChange={(e) => handleFilterChange('priceRange', e.target.value)}
                  className="text-primary focus:ring-primary"
                />
                <span className="text-sm text-text-secondary">{range.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Date */}
        <div>
          <label className="block text-sm font-medium text-text-primary mb-3">
            Date
          </label>
          <input
            type="date"
            value={filters.date}
            onChange={(e) => handleFilterChange('date', e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>
      </div>
    </div>
  )
}