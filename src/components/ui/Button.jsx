import React from 'react'
import { motion } from 'framer-motion'

const buttonVariants = {
  primary: 'bg-primary text-white hover:bg-primary/90 shadow-md',
  secondary: 'bg-neutral-200 text-neutral-900 hover:bg-neutral-300',
  danger: 'bg-danger text-white hover:bg-danger/90',
  outline: 'border-2 border-primary text-primary hover:bg-primary hover:text-white',
  success: 'bg-success text-white hover:bg-success/90'
}

const sizeVariants = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-base',
  lg: 'px-6 py-3 text-lg'
}

export default function Button({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  disabled = false,
  onClick,
  ...props 
}) {
  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      className={`
        inline-flex items-center justify-center rounded-lg font-medium
        transition-all duration-200 ease-in-out
        focus:outline-none focus:ring-2 focus:ring-primary/50
        disabled:opacity-50 disabled:cursor-not-allowed
        ${buttonVariants[variant]}
        ${sizeVariants[size]}
        ${className}
      `}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {children}
    </motion.button>
  )
}