export const mockData = {
  chefs: [
    {
      userId: 'chef-1',
      name: 'Maria Rodriguez',
      email: 'maria@email.com',
      profilePicUrl: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      bio: 'Passionate Italian chef with 15 years of experience in authentic regional cuisine.',
      isChef: true,
      chefProfile: {
        chefProfileId: 'chef-profile-1',
        specialties: ['Pasta Making', 'Regional Italian', 'Wine Pairing'],
        cuisineTypes: ['Italian', 'Mediterranean'],
        yearsOfExperience: 15,
        verificationStatus: 'verified',
        rating: 4.9,
        reviewCount: 127
      }
    },
    {
      userId: 'chef-2',
      name: 'James Chen',
      email: 'james@email.com',
      profilePicUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      bio: 'Master sushi chef trained in Tokyo, specializing in traditional Japanese techniques.',
      isChef: true,
      chefProfile: {
        chefProfileId: 'chef-profile-2',
        specialties: ['Sushi', 'Japanese Cuisine', 'Knife Skills'],
        cuisineTypes: ['Japanese', 'Sushi'],
        yearsOfExperience: 12,
        verificationStatus: 'verified',
        rating: 4.8,
        reviewCount: 89
      }
    },
    {
      userId: 'chef-3',
      name: 'Sophie Laurent',
      email: 'sophie@email.com',
      profilePicUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      bio: 'French pastry chef with expertise in classical techniques and modern presentations.',
      isChef: true,
      chefProfile: {
        chefProfileId: 'chef-profile-3',
        specialties: ['Pastry', 'French Cuisine', 'Desserts'],
        cuisineTypes: ['French', 'Pastry'],
        yearsOfExperience: 10,
        verificationStatus: 'verified',
        rating: 4.9,
        reviewCount: 156
      }
    }
  ],
  experiences: [
    {
      experienceId: 'exp-1',
      chefUserId: 'chef-1',
      title: 'Authentic Italian Pasta Making Class',
      description: 'Learn to make fresh pasta from scratch using traditional Italian techniques. We\'ll prepare 3 different pasta shapes and matching sauces.',
      price: 85,
      dateTime: '2024-01-15T18:00:00Z',
      location: 'Brooklyn, NY',
      maxAttendees: 8,
      currentAttendees: 3,
      dietaryOptions: ['Vegetarian', 'Gluten-Free Available'],
      imageUrls: [
        'https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1563379091339-03246963d725?w=800&h=600&fit=crop'
      ],
      status: 'active',
      duration: '3 hours',
      includes: ['All ingredients', 'Wine pairing', 'Recipe cards', 'Take-home pasta'],
      rating: 4.9,
      reviewCount: 24
    },
    {
      experienceId: 'exp-2',
      chefUserId: 'chef-2',
      title: 'Sushi Masterclass: Nigiri & Maki',
      description: 'Master the art of sushi making with a professional sushi chef. Learn proper rice preparation, fish selection, and rolling techniques.',
      price: 120,
      dateTime: '2024-01-16T17:00:00Z',
      location: 'Manhattan, NY',
      maxAttendees: 6,
      currentAttendees: 2,
      dietaryOptions: ['Pescatarian', 'Can accommodate allergies'],
      imageUrls: [
        'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1553621042-f6e147245754?w=800&h=600&fit=crop'
      ],
      status: 'active',
      duration: '2.5 hours',
      includes: ['Premium fish', 'Sushi tools', 'Sake tasting', 'Technique guide'],
      rating: 4.8,
      reviewCount: 18
    },
    {
      experienceId: 'exp-3',
      chefUserId: 'chef-3',
      title: 'French Pastry Workshop: Croissants & Pain au Chocolat',
      description: 'Discover the secrets of French laminated dough and create perfect croissants and pain au chocolat from scratch.',
      price: 95,
      dateTime: '2024-01-17T10:00:00Z',
      location: 'Queens, NY',
      maxAttendees: 10,
      currentAttendees: 7,
      dietaryOptions: ['Vegetarian', 'Vegan option available'],
      imageUrls: [
        'https://images.unsplash.com/photo-1555507036-ab794f0ec63b?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?w=800&h=600&fit=crop'
      ],
      status: 'active',
      duration: '4 hours',
      includes: ['All ingredients', 'Coffee & tea', 'Take-home pastries', 'Recipe booklet'],
      rating: 4.9,
      reviewCount: 31
    },
    {
      experienceId: 'exp-4',
      chefUserId: 'chef-1',
      title: 'Italian Regional Dinner Experience',
      description: 'An intimate 7-course dinner featuring dishes from different regions of Italy, paired with carefully selected Italian wines.',
      price: 150,
      dateTime: '2024-01-18T19:00:00Z',
      location: 'Brooklyn, NY',
      maxAttendees: 12,
      currentAttendees: 8,
      dietaryOptions: ['Vegetarian menu available', 'Wine-free option'],
      imageUrls: [
        'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&h=600&fit=crop'
      ],
      status: 'active',
      duration: '3.5 hours',
      includes: ['7-course meal', 'Wine pairings', 'Welcome aperitivo', 'Digestivo'],
      rating: 4.9,
      reviewCount: 42
    }
  ]
}