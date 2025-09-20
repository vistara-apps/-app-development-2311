import React from 'react'

const inputVariants = {
  text: 'border border-neutral-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary/50 focus:border-primary',
  textarea: 'border border-neutral-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary/50 focus:border-primary resize-vertical min-h-[100px]',
  select: 'border border-neutral-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary/50 focus:border-primary bg-white'
}

export default function Input({ 
  type = 'text',
  variant = 'text',
  label,
  error,
  className = '',
  ...props 
}) {
  const Component = variant === 'textarea' ? 'textarea' : variant === 'select' ? 'select' : 'input'
  
  return (
    <div className="space-y-1">
      {label && (
        <label className="block text-sm font-medium text-neutral-700">
          {label}
        </label>
      )}
      <Component
        type={variant === 'select' ? undefined : type}
        className={`
          w-full transition-colors
          ${inputVariants[variant]}
          ${error ? 'border-danger' : ''}
          ${className}
        `}
        {...props}
      />
      {error && (
        <p className="text-sm text-danger">{error}</p>
      )}
    </div>
  )
}