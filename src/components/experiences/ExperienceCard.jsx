import React from 'react'
import { Link } from 'react-router-dom'
import { Star, Clock, Users, MapPin } from 'lucide-react'
import Card from '../ui/Card'
import Avatar from '../ui/Avatar'
import { useApp } from '../../context/AppContext'

export default function ExperienceCard({ experience }) {
  const { chefs } = useApp()
  const chef = chefs.find(c => c.userId === experience.chefUserId)
  
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      weekday: 'short',
      month: 'short', 
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit'
    })
  }

  return (
    <Link to={`/experience/${experience.experienceId}`} className="block group">
      <Card className="overflow-hidden hover:shadow-modal transition-all duration-300 group-hover:scale-[1.02]">
        <div className="relative">
          <img
            src={experience.imageUrls[0]}
            alt={experience.title}
            className="w-full h-48 sm:h-56 object-cover"
          />
          <div className="absolute top-4 right-4 bg-white px-2 py-1 rounded-lg shadow-sm">
            <span className="font-semibold text-primary">${experience.price}</span>
          </div>
        </div>
        
        <div className="p-4 sm:p-6">
          <div className="flex items-start justify-between mb-3">
            <h3 className="font-semibold text-lg text-text-primary line-clamp-2 group-hover:text-primary transition-colors">
              {experience.title}
            </h3>
          </div>
          
          <p className="text-text-secondary text-sm mb-4 line-clamp-2">
            {experience.description}
          </p>
          
          <div className="flex items-center space-x-3 mb-4">
            <Avatar src={chef?.profilePicUrl} alt={chef?.name} size="sm" />
            <div>
              <p className="text-sm font-medium text-text-primary">{chef?.name}</p>
              <div className="flex items-center space-x-1">
                <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                <span className="text-xs text-text-secondary">{experience.rating} ({experience.reviewCount})</span>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 text-sm text-text-secondary">
            <div className="flex items-center space-x-1">
              <Clock className="h-4 w-4" />
              <span>{experience.duration}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Users className="h-4 w-4" />
              <span>{experience.currentAttendees}/{experience.maxAttendees}</span>
            </div>
            <div className="flex items-center space-x-1 col-span-2">
              <MapPin className="h-4 w-4" />
              <span>{experience.location}</span>
            </div>
          </div>
          
          <div className="mt-4 pt-4 border-t border-gray-100">
            <p className="text-sm font-medium text-text-primary">
              {formatDate(experience.dateTime)}
            </p>
          </div>
        </div>
      </Card>
    </Link>
  )
}