import React, { createContext, useContext, useReducer } from 'react'

const AppContext = createContext()

const initialState = {
  user: null,
  userType: null, // 'shelter' or 'adopter'
  pets: [
    {
      petId: '1',
      name: 'Max',
      species: 'Dog',
      breed: 'Golden Retriever',
      age: 3,
      temperament: ['Friendly', 'Energetic', 'Loyal'],
      behavioralNotes: 'Great with kids, loves playing fetch, well-trained',
      shelterId: '1',
      compatibilityScore: 0,
      image: '/api/placeholder/300/300',
      description: 'Max is a wonderful companion who loves adventures and cuddles equally.',
      size: 'Large',
      gender: 'Male',
      vaccinated: true,
      spayedNeutered: true,
      houseTrained: true
    },
    {
      petId: '2',
      name: 'Luna',
      species: 'Cat',
      breed: 'Siamese',
      age: 2,
      temperament: ['Independent', 'Affectionate', 'Quiet'],
      behavioralNotes: 'Prefers calm environments, loves sunny spots, gentle nature',
      shelterId: '1',
      compatibilityScore: 0,
      image: '/api/placeholder/300/300',
      description: 'Luna is a graceful feline who enjoys peaceful moments and gentle affection.',
      size: 'Medium',
      gender: 'Female',
      vaccinated: true,
      spayedNeutered: true,
      houseTrained: true
    },
    {
      petId: '3',
      name: 'Buddy',
      species: 'Dog',
      breed: 'Labrador Mix',
      age: 5,
      temperament: ['Calm', 'Gentle', 'Patient'],
      behavioralNotes: 'Perfect for families, excellent with children, low maintenance',
      shelterId: '1',
      compatibilityScore: 0,
      image: '/api/placeholder/300/300',
      description: 'Buddy is a gentle soul who brings joy and comfort to everyone he meets.',
      size: 'Large',
      gender: 'Male',
      vaccinated: true,
      spayedNeutered: true,
      houseTrained: true
    }
  ],
  adopters: [],
  applications: [],
  shelters: [
    {
      shelterId: '1',
      name: 'Happy Tails Shelter',
      contactEmail: 'contact@happytails.org',
      location: 'San Francisco, CA',
      adoptionProcessDescription: 'We focus on finding the perfect match for both pets and families.'
    }
  ],
  currentAdopter: null,
  compatibilityScores: {}
}

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_USER':
      return {
        ...state,
        user: action.payload.user,
        userType: action.payload.userType
      }
    case 'SET_ADOPTER_PROFILE':
      return {
        ...state,
        currentAdopter: action.payload
      }
    case 'UPDATE_COMPATIBILITY_SCORE':
      return {
        ...state,
        compatibilityScores: {
          ...state.compatibilityScores,
          [action.payload.petId]: action.payload.score
        }
      }
    case 'ADD_APPLICATION':
      return {
        ...state,
        applications: [...state.applications, action.payload]
      }
    case 'UPDATE_APPLICATION_STATUS':
      return {
        ...state,
        applications: state.applications.map(app =>
          app.applicationId === action.payload.applicationId
            ? { ...app, ...action.payload.updates }
            : app
        )
      }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  const value = {
    ...state,
    dispatch
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}