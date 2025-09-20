import React from 'react'
import { Heart, Clock, CheckCircle, Star } from 'lucide-react'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import { useApp } from '../context/AppContext'

export default function AdopterDashboard() {
  const { applications, pets, currentAdopter, compatibilityScores } = useApp()
  
  // Get user's applications
  const userApplications = applications.filter(app => 
    currentAdopter && app.adopterId === currentAdopter.adopterId
  )
  
  // Get recommended pets based on compatibility scores
  const recommendedPets = pets
    .filter(pet => compatibilityScores[pet.petId] > 70)
    .sort((a, b) => (compatibilityScores[b.petId] || 0) - (compatibilityScores[a.petId] || 0))
    .slice(0, 3)

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-neutral-900 mb-2">
          Your Dashboard
        </h1>
        <p className="text-neutral-600">
          Track your adoption journey and discover perfect matches
        </p>
      </div>
      
      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card variant="dashboard" className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-neutral-600">Applications Submitted</p>
              <p className="text-2xl font-bold text-neutral-900">{userApplications.length}</p>
            </div>
            <Clock className="w-8 h-8 text-primary" />
          </div>
        </Card>
        
        <Card variant="dashboard" className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-neutral-600">Saved Favorites</p>
              <p className="text-2xl font-bold text-neutral-900">0</p>
            </div>
            <Heart className="w-8 h-8 text-danger" />
          </div>
        </Card>
        
        <Card variant="dashboard" className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-neutral-600">High Compatibility</p>
              <p className="text-2xl font-bold text-neutral-900">{recommendedPets.length}</p>
            </div>
            <Star className="w-8 h-8 text-yellow-500" />
          </div>
        </Card>
      </div>
      
      {/* Application Status */}
      <Card variant="dashboard" className="p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4">Your Applications</h2>
        {userApplications.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-neutral-500 mb-4">You haven't submitted any applications yet.</p>
            <Button onClick={() => window.location.href = '/'}>
              Browse Available Pets
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {userApplications.map(application => {
              const pet = pets.find(p => p.petId === application.petId)
              return (
                <div key={application.applicationId} className="flex items-center justify-between p-4 bg-neutral-50 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-neutral-200 rounded-lg overflow-hidden">
                      <img 
                        src={`https://images.unsplash.com/photo-${pet?.petId === '1' ? '1552053831-71594a27632d' : pet?.petId === '2' ? '1514888286-9e635262d59e' : '1587300003-b79c1c5a3e2e'}?w=100&h=100&fit=crop&auto=format`}
                        alt={pet?.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="font-semibold">{pet?.name}</h3>
                      <p className="text-neutral-600 text-sm">{pet?.breed}</p>
                      <p className="text-xs text-neutral-500">
                        Applied {new Date(application.applicationDate).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Badge variant={
                      application.screeningResult === 'pending' ? 'warning' :
                      application.screeningResult === 'approved' ? 'success' : 'danger'
                    }>
                      {application.screeningResult}
                    </Badge>
                    <Button size="sm" variant="outline">
                      View Details
                    </Button>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </Card>
      
      {/* Recommended Matches */}
      {currentAdopter && recommendedPets.length > 0 && (
        <Card variant="dashboard" className="p-6">
          <h2 className="text-xl font-semibold mb-4">Recommended for You</h2>
          <p className="text-neutral-600 mb-6">
            Based on your preferences, these pets are great matches for your lifestyle.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {recommendedPets.map(pet => (
              <Card key={pet.petId} variant="pet" className="overflow-hidden">
                <div className="aspect-square bg-neutral-200 relative">
                  <img 
                    src={`https://images.unsplash.com/photo-${pet.petId === '1' ? '1552053831-71594a27632d' : pet.petId === '2' ? '1514888286-9e635262d59e' : '1587300003-b79c1c5a3e2e'}?w=300&h=300&fit=crop&auto=format`}
                    alt={pet.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 right-3 bg-white rounded-full px-2 py-1 shadow-md">
                    <span className="text-sm font-semibold text-primary">
                      {compatibilityScores[pet.petId]}% Match
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-lg mb-1">{pet.name}</h3>
                  <p className="text-neutral-600 mb-3">{pet.breed} • {pet.age} years</p>
                  <Button 
                    className="w-full" 
                    size="sm"
                    onClick={() => window.location.href = `/pet/${pet.petId}`}
                  >
                    View Profile
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </Card>
      )}
      
      {/* Profile Completeness */}
      {!currentAdopter && (
        <Card variant="dashboard" className="p-6 bg-blue-50 border-blue-200">
          <h2 className="text-xl font-semibold mb-2">Complete Your Profile</h2>
          <p className="text-neutral-600 mb-4">
            Complete your adopter profile to get personalized pet recommendations and compatibility scores.
          </p>
          <Button onClick={() => window.location.href = '/profile/setup'}>
            Set Up Profile
          </Button>
        </Card>
      )}
    </div>
  )
}