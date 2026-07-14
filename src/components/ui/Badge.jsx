import React from 'react'

const styles = {
  success: 'bg-success/10 text-green-400 border-success/25',
  warning: 'bg-warning/10 text-amber-400 border-warning/25',
  danger: 'bg-danger/10 text-red-400 border-danger/25',
  primary: 'bg-primary/10 text-primary-light border-primary/25',
  neutral: 'bg-white/[0.05] text-gray-400 border-white/10',
}

export default function Badge({ children, variant = 'neutral', icon: Icon, className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${styles[variant]} ${className}`}
    >
      {Icon && <Icon className="h-3 w-3" />}
      {children}
    </span>
  )
}
