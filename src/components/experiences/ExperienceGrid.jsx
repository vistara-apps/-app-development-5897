import React from 'react'
import ExperienceCard from './ExperienceCard'
import { useApp } from '../../context/AppContext'

export default function ExperienceGrid() {
  const { experiences, filters, searchQuery } = useApp()

  const filteredExperiences = experiences.filter(experience => {
    // Search query filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      const titleMatch = experience.title.toLowerCase().includes(query)
      const descriptionMatch = experience.description.toLowerCase().includes(query)
      const locationMatch = experience.location.toLowerCase().includes(query)
      if (!titleMatch && !descriptionMatch && !locationMatch) return false
    }

    // Cuisine filter
    if (filters.cuisine) {
      // This would typically check chef's cuisine types
      // For now, we'll do a simple title/description check
      const cuisineMatch = experience.title.toLowerCase().includes(filters.cuisine.toLowerCase()) ||
                          experience.description.toLowerCase().includes(filters.cuisine.toLowerCase())
      if (!cuisineMatch) return false
    }

    // Location filter
    if (filters.location && !experience.location.includes(filters.location)) {
      return false
    }

    // Price range filter
    if (filters.priceRange) {
      const [min, max] = filters.priceRange.split('-').map(Number)
      if (max) {
        if (experience.price < min || experience.price > max) return false
      } else {
        if (experience.price < min) return false
      }
    }

    // Date filter
    if (filters.date) {
      const experienceDate = new Date(experience.dateTime).toISOString().split('T')[0]
      if (experienceDate !== filters.date) return false
    }

    return true
  })

  if (filteredExperiences.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-text-secondary text-lg mb-4">No experiences found matching your criteria.</p>
        <p className="text-text-secondary">Try adjusting your filters or search terms.</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredExperiences.map(experience => (
        <ExperienceCard key={experience.experienceId} experience={experience} />
      ))}
    </div>
  )
}