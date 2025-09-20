import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Calendar, MapPin, Heart, Shield, Check } from 'lucide-react'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import Card from '../components/ui/Card'
import { useApp } from '../context/AppContext'

export default function PetDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { pets, compatibilityScores, userType, user } = useApp()
  
  const pet = pets.find(p => p.petId === id)
  const compatibilityScore = compatibilityScores[id] || 0
  
  if (!pet) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <p>Pet not found</p>
      </div>
    )
  }

  const handleApply = () => {
    navigate(`/apply/${pet.petId}`)
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <button 
        onClick={() => navigate('/')}
        className="flex items-center space-x-2 text-neutral-600 hover:text-primary mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to pets</span>
      </button>
      
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Pet Image */}
        <div className="space-y-4">
          <div className="aspect-square bg-gradient-to-br from-neutral-100 to-neutral-200 rounded-lg overflow-hidden relative">
            <img 
              src={`https://images.unsplash.com/photo-${pet.petId === '1' ? '1552053831-71594a27632d' : pet.petId === '2' ? '1514888286-9e635262d59e' : '1587300003-b79c1c5a3e2e'}?w=600&h=600&fit=crop&auto=format`}
              alt={pet.name}
              className="w-full h-full object-cover"
            />
            {compatibilityScore > 0 && (
              <div className="absolute top-4 right-4 bg-white rounded-full px-4 py-2 shadow-lg">
                <span className="text-lg font-bold text-primary">{compatibilityScore}% Match</span>
              </div>
            )}
          </div>
        </div>
        
        {/* Pet Details */}
        <div className="space-y-6">
          <div>
            <h1 className="text-4xl font-bold text-neutral-900 mb-2">{pet.name}</h1>
            <p className="text-xl text-neutral-600">{pet.breed} • {pet.species}</p>
          </div>
          
          <div className="flex items-center space-x-6 text-neutral-600">
            <div className="flex items-center space-x-2">
              <Calendar className="w-5 h-5" />
              <span>{pet.age} years old</span>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin className="w-5 h-5" />
              <span>{pet.size} • {pet.gender}</span>
            </div>
          </div>
          
          <p className="body-large text-neutral-700">{pet.description}</p>
          
          {/* Temperament */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Temperament</h3>
            <div className="flex flex-wrap gap-2">
              {pet.temperament.map((trait, index) => (
                <Badge key={index} variant="info">
                  {trait}
                </Badge>
              ))}
            </div>
          </div>
          
          {/* Health & Care */}
          <Card className="p-4">
            <h3 className="text-lg font-semibold mb-3 flex items-center">
              <Shield className="w-5 h-5 mr-2 text-success" />
              Health & Care
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-success" />
                <span className="text-sm">Vaccinated</span>
              </div>
              <div className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-success" />
                <span className="text-sm">Spayed/Neutered</span>
              </div>
              <div className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-success" />
                <span className="text-sm">House Trained</span>
              </div>
              <div className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-success" />
                <span className="text-sm">Microchipped</span>
              </div>
            </div>
          </Card>
          
          {/* Behavioral Notes */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Behavioral Notes</h3>
            <p className="text-neutral-700 bg-neutral-50 p-4 rounded-lg">
              {pet.behavioralNotes}
            </p>
          </div>
          
          {/* Actions */}
          <div className="space-y-3 pt-4">
            {user && userType === 'adopter' ? (
              <>
                <Button className="w-full" size="lg" onClick={handleApply}>
                  Apply to Adopt {pet.name}
                </Button>
                <Button variant="outline" className="w-full">
                  <Heart className="w-4 h-4 mr-2" />
                  Save to Favorites
                </Button>
              </>
            ) : (
              <div className="bg-blue-50 p-4 rounded-lg text-center">
                <p className="text-neutral-700 mb-3">
                  Interested in adopting {pet.name}?
                </p>
                <Button onClick={() => navigate('/')}>
                  Sign in as Adopter
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}