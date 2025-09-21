import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { Star, MapPin, Award, ArrowLeft } from 'lucide-react'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import Avatar from '../components/ui/Avatar'
import ExperienceCard from '../components/experiences/ExperienceCard'
import { useApp } from '../context/AppContext'

export default function ChefProfilePage() {
  const { id } = useParams()
  const { chefs, experiences } = useApp()
  
  const chef = chefs.find(c => c.userId === id)
  const chefExperiences = experiences.filter(exp => exp.chefUserId === id)

  if (!chef) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-text-primary mb-4">Chef not found</h1>
          <Link to="/experiences">
            <Button variant="outline">Back to Experiences</Button>
          </Link>
        </div>
      </div>
    )
  }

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

      {/* Chef Header */}
      <Card className="p-6 sm:p-8 mb-8">
        <div className="flex flex-col sm:flex-row items-start space-y-6 sm:space-y-0 sm:space-x-8">
          <Avatar src={chef.profilePicUrl} alt={chef.name} size="xl" className="mx-auto sm:mx-0" />
          
          <div className="flex-1 text-center sm:text-left">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
              <h1 className="text-3xl sm:text-4xl font-bold text-text-primary mb-2 sm:mb-0">
                {chef.name}
              </h1>
              <div className="flex items-center justify-center sm:justify-start space-x-4">
                <div className="flex items-center space-x-1">
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold">{chef.chefProfile.rating}</span>
                  <span className="text-text-secondary">({chef.chefProfile.reviewCount} reviews)</span>
                </div>
                {chef.chefProfile.verificationStatus === 'verified' && (
                  <div className="flex items-center space-x-1 text-green-600">
                    <Award className="h-4 w-4" />
                    <span className="text-sm font-medium">Verified</span>
                  </div>
                )}
              </div>
            </div>
            
            <p className="text-lg text-text-secondary mb-6 max-w-2xl">
              {chef.bio}
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center sm:text-left">
              <div>
                <div className="text-2xl font-bold text-primary">{chef.chefProfile.yearsOfExperience}</div>
                <div className="text-text-secondary text-sm">Years Experience</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary">{chefExperiences.length}</div>
                <div className="text-text-secondary text-sm">Experiences</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary">{chef.chefProfile.reviewCount}</div>
                <div className="text-text-secondary text-sm">Reviews</div>
              </div>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Chef Details */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="p-6">
            <h3 className="font-semibold text-text-primary mb-4">Specialties</h3>
            <div className="space-y-2">
              {chef.chefProfile.specialties.map((specialty, index) => (
                <div
                  key={index}
                  className="px-3 py-2 bg-primary/10 text-primary rounded-lg text-sm text-center"
                >
                  {specialty}
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="font-semibold text-text-primary mb-4">Cuisine Types</h3>
            <div className="space-y-2">
              {chef.chefProfile.cuisineTypes.map((cuisine, index) => (
                <div
                  key={index}
                  className="px-3 py-2 bg-accent/10 text-accent rounded-lg text-sm text-center"
                >
                  {cuisine}
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="font-semibold text-text-primary mb-4">Contact Chef</h3>
            <Button className="w-full" variant="outline">
              Send Message
            </Button>
          </Card>
        </div>

        {/* Chef's Experiences */}
        <div className="lg:col-span-2">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-text-primary mb-2">
              Experiences by {chef.name}
            </h2>
            <p className="text-text-secondary">
              {chefExperiences.length} experience{chefExperiences.length !== 1 ? 's' : ''} available
            </p>
          </div>

          {chefExperiences.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {chefExperiences.map(experience => (
                <ExperienceCard key={experience.experienceId} experience={experience} />
              ))}
            </div>
          ) : (
            <Card className="p-8 text-center">
              <p className="text-text-secondary">
                This chef doesn't have any active experiences at the moment.
              </p>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}