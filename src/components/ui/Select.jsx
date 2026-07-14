import React from 'react'
import { ChevronDown } from 'lucide-react'

export default function Select({ label, icon: Icon, options, className = '', ...props }) {
  return (
    <div className={className}>
      {label && <label className="label-premium">{label}</label>}
      <div className="relative">
        {Icon && <Icon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />}
        <select className={`input-premium appearance-none cursor-pointer ${Icon ? 'pl-10' : ''} pr-10`} {...props}>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-bg-card text-white">
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
      </div>
    </div>
  )
}
