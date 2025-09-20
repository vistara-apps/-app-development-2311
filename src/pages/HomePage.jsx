import React, { useState, useEffect } from 'react'
import { Search, Filter, Heart, Zap, Shield, BarChart3 } from 'lucide-react'
import PetCard from '../components/PetCard'
import CompatibilityCalculator from '../components/CompatibilityCalculator'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Card from '../components/ui/Card'
import { useApp } from '../context/AppContext'

export default function HomePage() {
  const { pets, user, userType } = useApp()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterSpecies, setFilterSpecies] = useState('all')
  
  const filteredPets = pets.filter(pet => {
    const matchesSearch = pet.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pet.breed.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesSpecies = filterSpecies === 'all' || pet.species.toLowerCase() === filterSpecies
    return matchesSearch && matchesSpecies
  })

  return (
    <div className="min-h-screen">
      <CompatibilityCalculator />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="display text-neutral-900 mb-6">
            Smarter Pet Adoptions, <br />
            <span className="text-primary">Fewer Returns</span>
          </h1>
          <p className="body-large text-neutral-600 mb-8 max-w-2xl mx-auto">
            Our AI-powered platform matches pets with their perfect families, 
            increasing adoption success rates and reducing returns.
          </p>
          {!user && (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="px-8">
                Find Your Perfect Pet
              </Button>
              <Button variant="outline" size="lg" className="px-8">
                For Shelters
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      {!user && (
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="heading-1 text-center text-neutral-900 mb-12">
              How PawMatch Pro Works
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <Card className="p-6 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">AI Compatibility</h3>
                <p className="text-neutral-600 text-sm">
                  Advanced algorithms predict successful matches
                </p>
              </Card>
              
              <Card className="p-6 text-center">
                <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-6 h-6 text-success" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Behavioral Assessment</h3>
                <p className="text-neutral-600 text-sm">
                  Identify potential challenges before adoption
                </p>
              </Card>
              
              <Card className="p-6 text-center">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Automated Screening</h3>
                <p className="text-neutral-600 text-sm">
                  Streamlined adoption process for shelters
                </p>
              </Card>
              
              <Card className="p-6 text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <BarChart3 className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Success Tracking</h3>
                <p className="text-neutral-600 text-sm">
                  Monitor and improve adoption outcomes
                </p>
              </Card>
            </div>
          </div>
        </section>
      )}

      {/* Pet Browsing Section */}
      <section className="py-16 bg-neutral-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-4">
            <h2 className="heading-1 text-neutral-900">
              {user ? 'Find Your Perfect Match' : 'Available Pets'}
            </h2>
            
            <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 w-4 h-4" />
                <Input
                  type="text"
                  placeholder="Search pets..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 min-w-[200px]"
                />
              </div>
              
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 w-4 h-4" />
                <Input
                  variant="select"
                  value={filterSpecies}
                  onChange={(e) => setFilterSpecies(e.target.value)}
                  className="pl-10 min-w-[120px]"
                >
                  <option value="all">All Pets</option>
                  <option value="dog">Dogs</option>
                  <option value="cat">Cats</option>
                </Input>
              </div>
            </div>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPets.map(pet => (
              <PetCard key={pet.petId} pet={pet} />
            ))}
          </div>
          
          {filteredPets.length === 0 && (
            <div className="text-center py-12">
              <p className="text-neutral-500">No pets found matching your criteria.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}