import React, { useState } from 'react'
import { BarChart3, Users, Heart, TrendingUp, CheckCircle, Clock, X } from 'lucide-react'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import { useApp } from '../context/AppContext'

export default function ShelterDashboard() {
  const { pets, applications } = useApp()
  const [activeTab, setActiveTab] = useState('overview')
  
  const stats = {
    totalPets: pets.length,
    pendingApplications: applications.filter(app => app.screeningResult === 'pending').length,
    successfulAdoptions: 8, // Mock data
    returnRate: 12 // Mock data
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-neutral-900 mb-2">
          Shelter Dashboard
        </h1>
        <p className="text-neutral-600">
          Manage your pets and track adoption success
        </p>
      </div>
      
      {/* Navigation Tabs */}
      <div className="border-b border-neutral-200 mb-6">
        <nav className="flex space-x-8">
          <button
            onClick={() => setActiveTab('overview')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'overview'
                ? 'border-primary text-primary'
                : 'border-transparent text-neutral-500 hover:text-neutral-700'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('applications')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'applications'
                ? 'border-primary text-primary'
                : 'border-transparent text-neutral-500 hover:text-neutral-700'
            }`}
          >
            Applications ({stats.pendingApplications})
          </button>
          <button
            onClick={() => setActiveTab('pets')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'pets'
                ? 'border-primary text-primary'
                : 'border-transparent text-neutral-500 hover:text-neutral-700'
            }`}
          >
            Manage Pets
          </button>
        </nav>
      </div>
      
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card variant="dashboard" className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-neutral-600">Total Pets</p>
                  <p className="text-2xl font-bold text-neutral-900">{stats.totalPets}</p>
                </div>
                <Heart className="w-8 h-8 text-primary" />
              </div>
            </Card>
            
            <Card variant="dashboard" className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-neutral-600">Pending Applications</p>
                  <p className="text-2xl font-bold text-neutral-900">{stats.pendingApplications}</p>
                </div>
                <Clock className="w-8 h-8 text-yellow-500" />
              </div>
            </Card>
            
            <Card variant="dashboard" className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-neutral-600">Successful Adoptions</p>
                  <p className="text-2xl font-bold text-neutral-900">{stats.successfulAdoptions}</p>
                </div>
                <CheckCircle className="w-8 h-8 text-success" />
              </div>
            </Card>
            
            <Card variant="dashboard" className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-neutral-600">Return Rate</p>
                  <p className="text-2xl font-bold text-neutral-900">{stats.returnRate}%</p>
                </div>
                <TrendingUp className="w-8 h-8 text-danger" />
              </div>
            </Card>
          </div>
          
          {/* Recent Activity */}
          <Card variant="dashboard" className="p-6">
            <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-neutral-100">
                <div>
                  <p className="font-medium">New application for Max</p>
                  <p className="text-sm text-neutral-600">From John Doe • 2 hours ago</p>
                </div>
                <Badge variant="warning">Pending Review</Badge>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-neutral-100">
                <div>
                  <p className="font-medium">Luna successfully adopted</p>
                  <p className="text-sm text-neutral-600">By Sarah Johnson • 1 day ago</p>
                </div>
                <Badge variant="success">Completed</Badge>
              </div>
              <div className="flex items-center justify-between py-3">
                <div>
                  <p className="font-medium">New pet profile created</p>
                  <p className="text-sm text-neutral-600">Buddy added to database • 2 days ago</p>
                </div>
                <Badge variant="info">New</Badge>
              </div>
            </div>
          </Card>
        </div>
      )}
      
      {activeTab === 'applications' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">Adoption Applications</h2>
            <Button variant="outline">Export Data</Button>
          </div>
          
          <div className="space-y-4">
            {applications.length === 0 ? (
              <Card className="p-8 text-center">
                <p className="text-neutral-500">No applications yet</p>
              </Card>
            ) : (
              applications.map(application => {
                const pet = pets.find(p => p.petId === application.petId)
                return (
                  <Card key={application.applicationId} className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-16 h-16 bg-neutral-200 rounded-lg"></div>
                        <div>
                          <h3 className="font-semibold text-lg">Application for {pet?.name}</h3>
                          <p className="text-neutral-600">Applicant ID: {application.adopterId}</p>
                          <p className="text-sm text-neutral-500">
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
                        <div className="flex space-x-2">
                          <Button size="sm" variant="success">
                            <CheckCircle className="w-4 h-4 mr-1" />
                            Approve
                          </Button>
                          <Button size="sm" variant="danger">
                            <X className="w-4 h-4 mr-1" />
                            Reject
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                )
              })
            )}
          </div>
        </div>
      )}
      
      {activeTab === 'pets' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">Manage Pets</h2>
            <Button>Add New Pet</Button>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pets.map(pet => (
              <Card key={pet.petId} className="p-4">
                <div className="aspect-square bg-neutral-200 rounded-lg mb-4 overflow-hidden">
                  <img 
                    src={`https://images.unsplash.com/photo-${pet.petId === '1' ? '1552053831-71594a27632d' : pet.petId === '2' ? '1514888286-9e635262d59e' : '1587300003-b79c1c5a3e2e'}?w=300&h=300&fit=crop&auto=format`}
                    alt={pet.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-semibold text-lg mb-1">{pet.name}</h3>
                <p className="text-neutral-600 mb-2">{pet.breed} • {pet.age} years</p>
                <div className="flex space-x-2">
                  <Button size="sm" variant="outline" className="flex-1">
                    Edit
                  </Button>
                  <Button size="sm" variant="primary" className="flex-1">
                    View
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}