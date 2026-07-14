import React from 'react'

export default function Input({ label, icon: Icon, className = '', ...props }) {
  return (
    <div className={className}>
      {label && <label className="label-premium">{label}</label>}
      <div className="relative">
        {Icon && <Icon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />}
        <input className={`input-premium ${Icon ? 'pl-10' : ''}`} {...props} />
      </div>
    </div>
  )
}
