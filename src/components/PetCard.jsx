import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Heart, MapPin, Calendar } from 'lucide-react'
import Card from './ui/Card'
import Badge from './ui/Badge'
import Button from './ui/Button'
import { useApp } from '../context/AppContext'

export default function PetCard({ pet }) {
  const navigate = useNavigate()
  const { compatibilityScores } = useApp()
  
  const compatibilityScore = compatibilityScores[pet.petId] || 0

  const handleViewDetails = () => {
    navigate(`/pet/${pet.petId}`)
  }

  return (
    <Card variant="pet" className="overflow-hidden">
      <div className="aspect-square bg-gradient-to-br from-neutral-100 to-neutral-200 relative">
        <img 
          src={`https://images.unsplash.com/photo-${pet.petId === '1' ? '1552053831-71594a27632d' : pet.petId === '2' ? '1514888286-9e635262d59e' : '1587300003-b79c1c5a3e2e'}?w=300&h=300&fit=crop&auto=format`}
          alt={pet.name}
          className="w-full h-full object-cover"
        />
        {compatibilityScore > 0 && (
          <div className="absolute top-3 right-3 bg-white rounded-full px-2 py-1 shadow-md">
            <span className="text-sm font-semibold text-primary">{compatibilityScore}% Match</span>
          </div>
        )}
        <button className="absolute top-3 left-3 p-2 bg-white/80 rounded-full hover:bg-white transition-colors">
          <Heart className="w-4 h-4 text-neutral-600" />
        </button>
      </div>
      
      <div className="p-4 space-y-3">
        <div>
          <h3 className="text-xl font-semibold text-neutral-900">{pet.name}</h3>
          <p className="text-neutral-600">{pet.breed} • {pet.species}</p>
        </div>
        
        <div className="flex items-center space-x-4 text-sm text-neutral-500">
          <div className="flex items-center space-x-1">
            <Calendar className="w-4 h-4" />
            <span>{pet.age} years old</span>
          </div>
          <div className="flex items-center space-x-1">
            <MapPin className="w-4 h-4" />
            <span>{pet.size}</span>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {pet.temperament.slice(0, 2).map((trait, index) => (
            <Badge key={index} variant="info">
              {trait}
            </Badge>
          ))}
          {pet.temperament.length > 2 && (
            <Badge variant="neutral">
              +{pet.temperament.length - 2} more
            </Badge>
          )}
        </div>
        
        <p className="text-sm text-neutral-600 line-clamp-2">
          {pet.description}
        </p>
        
        <div className="pt-2 space-y-2">
          <Button 
            variant="primary" 
            className="w-full"
            onClick={handleViewDetails}
          >
            View Details
          </Button>
        </div>
      </div>
    </Card>
  )
}