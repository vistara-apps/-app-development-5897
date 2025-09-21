import React, { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Calendar, Clock, Users, MapPin, CreditCard, CheckCircle } from 'lucide-react'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import Avatar from '../components/ui/Avatar'
import { useApp } from '../context/AppContext'

export default function BookingPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { experiences, chefs, dispatch } = useApp()
  const [attendees, setAttendees] = useState(1)
  const [isProcessing, setIsProcessing] = useState(false)
  const [bookingComplete, setBookingComplete] = useState(false)
  
  const experience = experiences.find(exp => exp.experienceId === id)
  const chef = experience ? chefs.find(c => c.userId === experience.chefUserId) : null

  if (!experience || !chef) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-text-primary mb-4">Experience not found</h1>
          <Link to="/experiences">
            <Button variant="outline">Back to Experiences</Button>
          </Link>
        </div>
      </div>
    )
  }

  const spotsLeft = experience.maxAttendees - experience.currentAttendees
  const maxAttendees = Math.min(spotsLeft, 6)
  const totalPrice = experience.price * attendees
  const serviceFee = Math.round(totalPrice * 0.15) // 15% service fee
  const finalTotal = totalPrice + serviceFee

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

  const handleBooking = async (e) => {
    e.preventDefault()
    setIsProcessing(true)
    
    // Simulate booking process
    setTimeout(() => {
      const newBooking = {
        bookingId: `booking-${Date.now()}`,
        userId: 'user-1', // Mock user
        experienceId: experience.experienceId,
        bookingDateTime: new Date().toISOString(),
        numberOfAttendees: attendees,
        totalPrice: finalTotal,
        paymentStatus: 'completed',
        orderStatus: 'confirmed'
      }
      
      dispatch({ type: 'ADD_BOOKING', payload: newBooking })
      
      // Update experience attendee count
      const updatedExperience = {
        ...experience,
        currentAttendees: experience.currentAttendees + attendees
      }
      dispatch({ type: 'UPDATE_EXPERIENCE', payload: updatedExperience })
      
      setIsProcessing(false)
      setBookingComplete(true)
    }, 2000)
  }

  if (bookingComplete) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card className="p-8 text-center">
          <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-text-primary mb-4">
            Booking Confirmed!
          </h1>
          <p className="text-lg text-text-secondary mb-6">
            Your culinary experience has been successfully booked. You'll receive a confirmation email shortly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/experiences">
              <Button variant="outline">Browse More Experiences</Button>
            </Link>
            <Link to="/">
              <Button>Return Home</Button>
            </Link>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back Button */}
      <Link 
        to={`/experience/${experience.experienceId}`}
        className="inline-flex items-center space-x-2 text-text-secondary hover:text-primary transition-colors mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Experience</span>
      </Link>

      <h1 className="text-3xl font-bold text-text-primary mb-8">
        Complete Your Booking
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Booking Form */}
        <div>
          <form onSubmit={handleBooking} className="space-y-6">
            {/* Experience Summary */}
            <Card className="p-6">
              <h3 className="font-semibold text-text-primary mb-4">Experience Details</h3>
              <div className="flex space-x-4">
                <img
                  src={experience.imageUrls[0]}
                  alt={experience.title}
                  className="w-20 h-20 object-cover rounded-lg"
                />
                <div>
                  <h4 className="font-medium text-text-primary">{experience.title}</h4>
                  <div className="flex items-center space-x-2 mt-1">
                    <Avatar src={chef.profilePicUrl} alt={chef.name} size="sm" />
                    <span className="text-sm text-text-secondary">{chef.name}</span>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mt-4 text-sm text-text-secondary">
                <div className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4" />
                  <span>{formatDate(experience.dateTime)}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4" />
                  <span>{experience.duration}</span>
                </div>
                <div className="flex items-center space-x-2 col-span-2">
                  <MapPin className="h-4 w-4" />
                  <span>{experience.location}</span>
                </div>
              </div>
            </Card>

            {/* Number of Attendees */}
            <Card className="p-6">
              <h3 className="font-semibold text-text-primary mb-4">Number of Attendees</h3>
              <div className="flex items-center space-x-4">
                <Users className="h-5 w-5 text-text-secondary" />
                <select
                  value={attendees}
                  onChange={(e) => setAttendees(Number(e.target.value))}
                  className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  {Array.from({ length: maxAttendees }, (_, i) => i + 1).map(num => (
                    <option key={num} value={num}>
                      {num} {num === 1 ? 'person' : 'people'}
                    </option>
                  ))}
                </select>
              </div>
              <p className="text-sm text-text-secondary mt-2">
                {spotsLeft} spots remaining
              </p>
            </Card>

            {/* Contact Information */}
            <Card className="p-6">
              <h3 className="font-semibold text-text-primary mb-4">Contact Information</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    First Name
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
              </div>
            </Card>

            {/* Payment Information */}
            <Card className="p-6">
              <h3 className="font-semibold text-text-primary mb-4 flex items-center space-x-2">
                <CreditCard className="h-5 w-5" />
                <span>Payment Information</span>
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Card Number
                  </label>
                  <input
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    required
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      Expiry Date
                    </label>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      required
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      CVV
                    </label>
                    <input
                      type="text"
                      placeholder="123"
                      required
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                </div>
              </div>
            </Card>

            <Button 
              type="submit" 
              className="w-full" 
              size="lg"
              disabled={isProcessing}
            >
              {isProcessing ? 'Processing...' : `Complete Booking - $${finalTotal}`}
            </Button>
          </form>
        </div>

        {/* Booking Summary */}
        <div>
          <Card className="p-6 sticky top-24">
            <h3 className="font-semibold text-text-primary mb-4">Booking Summary</h3>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span className="text-text-secondary">
                  ${experience.price} × {attendees} {attendees === 1 ? 'person' : 'people'}
                </span>
                <span className="font-medium">${totalPrice}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Service fee</span>
                <span className="font-medium">${serviceFee}</span>
              </div>
              <div className="border-t pt-3 flex justify-between">
                <span className="font-semibold text-text-primary">Total</span>
                <span className="font-semibold text-primary text-lg">${finalTotal}</span>
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-medium text-text-primary mb-2">Cancellation Policy</h4>
              <p className="text-sm text-text-secondary">
                Free cancellation up to 24 hours before the experience starts. 
                50% refund for cancellations within 24 hours.
              </p>
            </div>

            <div className="mt-4 text-xs text-text-secondary">
              By proceeding, you agree to our Terms of Service and Privacy Policy.
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}