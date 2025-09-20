import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Heart, Menu, User } from 'lucide-react'
import { useApp } from '../context/AppContext'
import Button from './ui/Button'

export default function Header() {
  const { user, userType, dispatch } = useApp()
  const navigate = useNavigate()

  const handleLogin = (type) => {
    dispatch({
      type: 'SET_USER',
      payload: {
        user: { name: type === 'shelter' ? 'Happy Tails Shelter' : 'John Doe' },
        userType: type
      }
    })
    navigate(type === 'shelter' ? '/shelter/dashboard' : '/adopter/dashboard')
  }

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-sm shadow-sm z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2">
          <Heart className="w-8 h-8 text-primary fill-current" />
          <span className="text-xl font-bold text-neutral-900">PawMatch Pro</span>
        </Link>

        <nav className="hidden md:flex items-center space-x-6">
          <Link to="/" className="text-neutral-700 hover:text-primary transition-colors">
            Browse Pets
          </Link>
          <Link to="/about" className="text-neutral-700 hover:text-primary transition-colors">
            How It Works
          </Link>
        </nav>

        <div className="flex items-center space-x-4">
          {!user ? (
            <>
              <Button variant="outline" onClick={() => handleLogin('adopter')}>
                I'm an Adopter
              </Button>
              <Button variant="primary" onClick={() => handleLogin('shelter')}>
                I'm a Shelter
              </Button>
            </>
          ) : (
            <div className="flex items-center space-x-3">
              <span className="text-sm text-neutral-600">Welcome, {user.name}</span>
              <Link 
                to={userType === 'shelter' ? '/shelter/dashboard' : '/adopter/dashboard'}
                className="p-2 rounded-full bg-neutral-100 hover:bg-neutral-200 transition-colors"
              >
                <User className="w-4 h-4" />
              </Link>
            </div>
          )}
          
          <button className="md:hidden p-2">
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  )
}