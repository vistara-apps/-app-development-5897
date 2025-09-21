import React from 'react'
import ExperienceFilters from '../components/experiences/ExperienceFilters'
import ExperienceGrid from '../components/experiences/ExperienceGrid'
import { useApp } from '../context/AppContext'

export default function ExperiencesPage() {
  const { experiences, searchQuery } = useApp()

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-text-primary mb-4">
          Culinary Experiences
        </h1>
        <p className="text-lg text-text-secondary">
          {searchQuery ? `Search results for "${searchQuery}"` : `Discover ${experiences.length} unique culinary experiences`}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1">
          <ExperienceFilters />
        </div>
        <div className="lg:col-span-3">
          <ExperienceGrid />
        </div>
      </div>
    </div>
  )
}