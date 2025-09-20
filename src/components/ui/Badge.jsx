import React from 'react'

const badgeVariants = {
  success: 'bg-success/10 text-success',
  warning: 'bg-yellow-100 text-yellow-800',
  danger: 'bg-danger/10 text-danger',
  info: 'bg-blue-100 text-blue-800',
  neutral: 'bg-neutral-100 text-neutral-700'
}

export default function Badge({ children, variant = 'neutral', className = '' }) {
  return (
    <span className={`
      inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
      ${badgeVariants[variant]}
      ${className}
    `}>
      {children}
    </span>
  )
}