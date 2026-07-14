import React from 'react'

export default function Card({ children, className = '', hover = false, as: Comp = 'div', ...props }) {
  return (
    <Comp
      className={`glass-panel p-6 ${hover ? 'card-hover-lift' : ''} ${className}`}
      {...props}
    >
      {children}
    </Comp>
  )
}
