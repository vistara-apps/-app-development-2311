import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Check } from 'lucide-react'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Card from '../components/ui/Card'
import { useApp } from '../context/AppContext'

export default function AdoptionApplicationPage() {
  const { petId } = useParams()
  const navigate = useNavigate()
  const { pets, dispatch } = useApp()
  const [submitted, setSubmitted] = useState(false)
  
  const pet = pets.find(p => p.petId === petId)
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    lifestyle: '',
    experienceLevel: '',
    housingType: '',
    preferredPetCharacteristics: '',
    motivation: '',
    previousPets: '',
    workSchedule: '',
    familyMembers: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Create adopter profile and calculate compatibility
    const adopterProfile = {
      adopterId: Date.now().toString(),
      ...formData,
      screeningStatus: 'pending'
    }
    
    // Set adopter profile in context
    dispatch({
      type: 'SET_ADOPTER_PROFILE',
      payload: adopterProfile
    })
    
    // Create application
    const application = {
      applicationId: Date.now().toString(),
      petId: petId,
      adopterId: adopterProfile.adopterId,
      applicationDate: new Date().toISOString(),
      screeningResult: 'pending',
      matchScore: 0
    }
    
    dispatch({
      type: 'ADD_APPLICATION',
      payload: application
    })
    
    setSubmitted(true)
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  if (!pet) {
    return <div>Pet not found</div>
  }

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <div className="bg-white rounded-2xl p-8 shadow-card">
          <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-8 h-8 text-success" />
          </div>
          <h1 className="text-3xl font-bold text-neutral-900 mb-4">
            Application Submitted!
          </h1>
          <p className="text-neutral-600 mb-6">
            Your adoption application for {pet.name} has been submitted to Happy Tails Shelter. 
            They will review your application and contact you within 24-48 hours.
          </p>
          <div className="space-y-3">
            <Button onClick={() => navigate('/adopter/dashboard')} className="w-full">
              View Application Status
            </Button>
            <Button variant="outline" onClick={() => navigate('/')} className="w-full">
              Browse More Pets
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <button 
        onClick={() => navigate(`/pet/${petId}`)}
        className="flex items-center space-x-2 text-neutral-600 hover:text-primary mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to {pet.name}'s profile</span>
      </button>
      
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-neutral-900 mb-2">
          Adoption Application
        </h1>
        <p className="text-neutral-600">
          Applying to adopt <span className="font-semibold">{pet.name}</span> • {pet.breed}
        </p>
      </div>
      
      <Card className="p-6 lg:p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Information */}
          <div>
            <h2 className="text-xl font-semibold mb-4">Personal Information</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <Input
                label="Full Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <Input
                label="Email Address"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <Input
                label="Phone Number"
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          
          {/* Lifestyle Assessment */}
          <div>
            <h2 className="text-xl font-semibold mb-4">Lifestyle Assessment</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <Input
                label="Pet Experience Level"
                variant="select"
                name="experienceLevel"
                value={formData.experienceLevel}
                onChange={handleChange}
                required
              >
                <option value="">Select experience level</option>
                <option value="beginner">First-time pet owner</option>
                <option value="experienced">Some experience</option>
                <option value="expert">Very experienced</option>
              </Input>
              
              <Input
                label="Housing Type"
                variant="select"
                name="housingType"
                value={formData.housingType}
                onChange={handleChange}
                required
              >
                <option value="">Select housing type</option>
                <option value="apartment">Apartment</option>
                <option value="house">House</option>
                <option value="farm">Farm/Large Property</option>
              </Input>
              
              <Input
                label="Lifestyle"
                variant="select"
                name="lifestyle"
                value={formData.lifestyle}
                onChange={handleChange}
                required
              >
                <option value="">Select lifestyle</option>
                <option value="active">Very active</option>
                <option value="moderate">Moderately active</option>
                <option value="calm">Prefer quiet activities</option>
              </Input>
              
              <Input
                label="Work Schedule"
                variant="select"
                name="workSchedule"
                value={formData.workSchedule}
                onChange={handleChange}
                required
              >
                <option value="">Select schedule</option>
                <option value="full-time">Full-time (40+ hrs/week)</option>
                <option value="part-time">Part-time</option>
                <option value="remote">Work from home</option>
                <option value="retired">Retired</option>
              </Input>
            </div>
          </div>
          
          {/* Pet Preferences */}
          <div>
            <h2 className="text-xl font-semibold mb-4">Pet Preferences & History</h2>
            <div className="space-y-4">
              <Input
                label="What qualities are you looking for in a pet?"
                variant="textarea"
                name="preferredPetCharacteristics"
                value={formData.preferredPetCharacteristics}
                onChange={handleChange}
                placeholder="e.g., friendly, calm, good with kids, low maintenance..."
              />
              
              <Input
                label="Why do you want to adopt this particular pet?"
                variant="textarea"
                name="motivation"
                value={formData.motivation}
                onChange={handleChange}
                required
              />
              
              <Input
                label="Previous pet experience (if any)"
                variant="textarea"
                name="previousPets"
                value={formData.previousPets}
                onChange={handleChange}
                placeholder="Tell us about pets you've owned before..."
              />
              
              <Input
                label="Family members and ages"
                name="familyMembers"
                value={formData.familyMembers}
                onChange={handleChange}
                placeholder="e.g., Spouse, 2 children (ages 8 and 12)"
              />
            </div>
          </div>
          
          <div className="pt-6">
            <Button type="submit" className="w-full" size="lg">
              Submit Application
            </Button>
          </div>
        </form>
      </Card>
    </div>
  )
}