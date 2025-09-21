import React from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-gray-100 mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">C</span>
              </div>
              <span className="font-bold text-xl text-text-primary">CulinaryConnect</span>
            </div>
            <p className="text-text-secondary mb-4 max-w-md">
              Discover and book unique culinary experiences with local chefs. From cooking classes to private dining, explore the world of food.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold text-text-primary mb-4">For Food Lovers</h3>
            <ul className="space-y-2">
              <li><Link to="/experiences" className="text-text-secondary hover:text-primary transition-colors">Browse Experiences</Link></li>
              <li><Link to="#" className="text-text-secondary hover:text-primary transition-colors">Gift Cards</Link></li>
              <li><Link to="#" className="text-text-secondary hover:text-primary transition-colors">Help Center</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-text-primary mb-4">For Chefs</h3>
            <ul className="space-y-2">
              <li><Link to="#" className="text-text-secondary hover:text-primary transition-colors">Become a Chef</Link></li>
              <li><Link to="#" className="text-text-secondary hover:text-primary transition-colors">Chef Resources</Link></li>
              <li><Link to="#" className="text-text-secondary hover:text-primary transition-colors">Partner with Us</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-200 mt-8 pt-8 text-center">
          <p className="text-text-secondary">
            © 2024 CulinaryConnect. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}