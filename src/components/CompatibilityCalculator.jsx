import React, { useEffect } from 'react'
import { useApp } from '../context/AppContext'

// Simplified compatibility algorithm
function calculateCompatibilityScore(pet, adopter) {
  if (!adopter) return 0
  
  let score = 50 // Base score
  
  // Experience level matching
  if (adopter.experienceLevel === 'beginner' && pet.temperament.includes('Calm')) score += 15
  if (adopter.experienceLevel === 'experienced' && pet.temperament.includes('Energetic')) score += 15
  if (adopter.experienceLevel === 'expert') score += 10
  
  // Housing type matching
  if (adopter.housingType === 'apartment' && pet.size === 'Small') score += 15
  if (adopter.housingType === 'house' && pet.size === 'Large') score += 15
  if (adopter.housingType === 'farm' && pet.temperament.includes('Energetic')) score += 20
  
  // Lifestyle matching
  if (adopter.lifestyle === 'active' && pet.temperament.includes('Energetic')) score += 20
  if (adopter.lifestyle === 'calm' && pet.temperament.includes('Quiet')) score += 20
  if (adopter.lifestyle === 'social' && pet.temperament.includes('Friendly')) score += 15
  
  // Pet preferences matching
  if (adopter.preferredPetCharacteristics) {
    const preferences = adopter.preferredPetCharacteristics.toLowerCase()
    pet.temperament.forEach(trait => {
      if (preferences.includes(trait.toLowerCase())) score += 10
    })
  }
  
  // Age considerations
  if (adopter.experienceLevel === 'beginner' && pet.age > 2) score += 10 // Older pets are often calmer
  
  return Math.min(Math.max(score, 0), 100) // Clamp between 0-100
}

export default function CompatibilityCalculator() {
  const { pets, currentAdopter, dispatch } = useApp()
  
  useEffect(() => {
    if (currentAdopter) {
      pets.forEach(pet => {
        const score = calculateCompatibilityScore(pet, currentAdopter)
        dispatch({
          type: 'UPDATE_COMPATIBILITY_SCORE',
          payload: { petId: pet.petId, score }
        })
      })
    }
  }, [currentAdopter, pets, dispatch])
  
  return null // This is a utility component that doesn't render anything
}