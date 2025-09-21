import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Star, Clock, Users, MapPin, Calendar, CheckCircle, ArrowLeft } from 'lucide-react'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import Avatar from '../components/ui/Avatar'
import { useApp } from '../context/AppContext'

export default function ExperienceDetailPage() {
  const { id } = useParams()
  const { experiences, chefs } = useApp()
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  
  const experience = experiences.find(exp => exp.experienceId === id)
  const chef = experience ? chefs.find(c => c.userId === experience.chefUserId) : null

  if (!experience || !chef) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-text-primary mb-4">Experience not found</h1>
          <Link to="/experiences">
            <Button variant="outline">Back to Experiences</Button>
          </Link>
        </div>
      </div>
    )
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      weekday: 'long',
      year: 'numeric',
      month: 'long', 
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit'
    })
  }

  const spotsLeft = experience.maxAttendees - experience.currentAttendees

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back Button */}
      <Link 
        to="/experiences" 
        className="inline-flex items-center space-x-2 text-text-secondary hover:text-primary transition-colors mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Experiences</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Image Gallery */}
          <div className="mb-8">
            <img
              src={experience.imageUrls[selectedImageIndex]}
              alt={experience.title}
              className="w-full h-64 sm:h-80 lg:h-96 object-cover rounded-xl"
            />
            {experience.imageUrls.length > 1 && (
              <div className="flex space-x-2 mt-4">
                {experience.imageUrls.map((url, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImageIndex === index ? 'border-primary' : 'border-gray-200'
                    }`}
                  >
                    <img src={url} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Experience Details */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-text-primary mb-4">
                {experience.title}
              </h1>
              
              <div className="flex flex-wrap items-center gap-4 mb-4">
                <div className="flex items-center space-x-1">
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{experience.rating}</span>
                  <span className="text-text-secondary">({experience.reviewCount} reviews)</span>
                </div>
                <div className="flex items-center space-x-1 text-text-secondary">
                  <MapPin className="h-4 w-4" />
                  <span>{experience.location}</span>
                </div>
              </div>
            </div>

            <Card className="p-6">
              <h3 className="font-semibold text-text-primary mb-4">About This Experience</h3>
              <p className="text-text-secondary leading-relaxed">
                {experience.description}
              </p>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold text-text-primary mb-4">What's Included</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {experience.includes.map((item, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span className="text-text-secondary">{item}</span>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold text-text-primary mb-4">Dietary Options</h3>
              <div className="flex flex-wrap gap-2">
                {experience.dietaryOptions.map((option, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                  >
                    {option}
                  </span>
                ))}
              </div>
            </Card>

            {/* Chef Profile */}
            <Card className="p-6">
              <h3 className="font-semibold text-text-primary mb-4">Meet Your Chef</h3>
              <div className="flex items-start space-x-4">
                <Avatar src={chef.profilePicUrl} alt={chef.name} size="lg" />
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-text-primary">{chef.name}</h4>
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm">{chef.chefProfile.rating} ({chef.chefProfile.reviewCount})</span>
                    </div>
                  </div>
                  <p className="text-text-secondary text-sm mb-3">{chef.bio}</p>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {chef.chefProfile.specialties.map((specialty, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-gray-100 text-text-secondary rounded text-sm"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                  <Link to={`/chef/${chef.userId}`}>
                    <Button variant="outline" size="sm">View Full Profile</Button>
                  </Link>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Booking Sidebar */}
        <div className="lg:col-span-1">
          <Card className="p-6 sticky top-24">
            <div className="text-center mb-6">
              <div className="text-3xl font-bold text-primary mb-2">
                ${experience.price}
              </div>
              <div className="text-text-secondary">per person</div>
            </div>

            <div className="space-y-4 mb-6">
              <div className="flex items-center space-x-3 text-text-secondary">
                <Calendar className="h-5 w-5" />
                <div>
                  <div className="font-medium text-text-primary">Date & Time</div>
                  <div className="text-sm">{formatDate(experience.dateTime)}</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 text-text-secondary">
                <Clock className="h-5 w-5" />
                <div>
                  <div className="font-medium text-text-primary">Duration</div>
                  <div className="text-sm">{experience.duration}</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 text-text-secondary">
                <Users className="h-5 w-5" />
                <div>
                  <div className="font-medium text-text-primary">Group Size</div>
                  <div className="text-sm">
                    {experience.currentAttendees}/{experience.maxAttendees} booked
                    {spotsLeft > 0 && (
                      <span className="text-green-600 ml-1">
                        ({spotsLeft} spots left)
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <Link to={`/booking/${experience.experienceId}`} className="block">
              <Button 
                className="w-full" 
                size="lg"
                disabled={spotsLeft === 0}
              >
                {spotsLeft === 0 ? 'Fully Booked' : 'Book Experience'}
              </Button>
            </Link>

            <div className="text-center mt-4">
              <p className="text-xs text-text-secondary">
                Free cancellation up to 24 hours before the experience
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}