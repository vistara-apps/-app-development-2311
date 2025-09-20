import React from 'react'
import { motion } from 'framer-motion'

const cardVariants = {
  default: 'bg-white shadow-card',
  pet: 'bg-white shadow-card hover:shadow-lg transition-shadow duration-300',
  adopter: 'bg-white border border-neutral-200',
  dashboard: 'bg-white shadow-card'
}

export default function Card({ 
  children, 
  variant = 'default', 
  className = '', 
  onClick,
  ...props 
}) {
  const Component = onClick ? motion.div : 'div'
  
  return (
    <Component
      whileHover={onClick ? { y: -2 } : undefined}
      className={`
        rounded-lg overflow-hidden
        ${cardVariants[variant]}
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
      onClick={onClick}
      {...props}
    >
      {children}
    </Component>
  )
}