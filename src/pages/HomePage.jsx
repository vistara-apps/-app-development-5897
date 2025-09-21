import React from 'react'
import { Link } from 'react-router-dom'
import { Search, Star, Users, Clock } from 'lucide-react'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import ExperienceCard from '../components/experiences/ExperienceCard'
import { useApp } from '../context/AppContext'

export default function HomePage() {
  const { experiences, chefs } = useApp()
  const featuredExperiences = experiences.slice(0, 3)

  return (
    <div className="space-y-16 sm:space-y-20">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 to-accent/10 py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary mb-6">
            Discover Culinary
            <span className="text-primary block">Experiences</span>
          </h1>
          <p className="text-lg sm:text-xl text-text-secondary mb-8 max-w-3xl mx-auto">
            Connect with local chefs for unique cooking classes, private dining experiences, and culinary adventures that will expand your palate.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/experiences">
              <Button size="lg" className="w-full sm:w-auto">
                Browse Experiences
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              Become a Chef
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-3xl sm:text-4xl font-bold text-primary mb-2">{chefs.length}</div>
            <div className="text-text-secondary">Verified Chefs</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-bold text-primary mb-2">{experiences.length}</div>
            <div className="text-text-secondary">Unique Experiences</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-bold text-primary mb-2">540+</div>
            <div className="text-text-secondary">Happy Food Lovers</div>
          </div>
        </div>
      </section>

      {/* Featured Experiences */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-text-primary mb-4">
            Featured Experiences
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Discover our most popular culinary experiences, handpicked by our community
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {featuredExperiences.map(experience => (
            <ExperienceCard key={experience.experienceId} experience={experience} />
          ))}
        </div>
        
        <div className="text-center">
          <Link to="/experiences">
            <Button variant="outline" size="lg">
              View All Experiences
            </Button>
          </Link>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-surface py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-text-primary mb-4">
              How It Works
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Getting started with CulinaryConnect is simple and straightforward
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-6 sm:p-8 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-3">
                1. Discover
              </h3>
              <p className="text-text-secondary">
                Browse unique culinary experiences from verified local chefs in your area
              </p>
            </Card>
            
            <Card className="p-6 sm:p-8 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-3">
                2. Book
              </h3>
              <p className="text-text-secondary">
                Select your preferred date and time, then book securely with our integrated payment system
              </p>
            </Card>
            
            <Card className="p-6 sm:p-8 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-3">
                3. Enjoy
              </h3>
              <p className="text-text-secondary">
                Participate in an amazing culinary experience and expand your cooking skills
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Card className="p-8 sm:p-12 bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20">
          <h2 className="text-3xl sm:text-4xl font-bold text-text-primary mb-4">
            Ready to Start Your Culinary Journey?
          </h2>
          <p className="text-lg text-text-secondary mb-8 max-w-2xl mx-auto">
            Join thousands of food enthusiasts who have discovered their passion for cooking through our platform
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/experiences">
              <Button size="lg" className="w-full sm:w-auto">
                Find Your Experience
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              Share Your Skills
            </Button>
          </div>
        </Card>
      </section>
    </div>
  )
}