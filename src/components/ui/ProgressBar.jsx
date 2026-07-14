import React from 'react'

const colorMap = {
  primary: 'from-primary to-primary-light',
  success: 'from-green-500 to-success',
  warning: 'from-amber-500 to-warning',
  danger: 'from-red-600 to-danger',
}

export default function ProgressBar({ value = 0, label, sublabel, color = 'primary', className = '' }) {
  const pct = Math.max(0, Math.min(100, value))
  return (
    <div className={className}>
      {(label || sublabel) && (
        <div className="mb-1.5 flex items-center justify-between text-xs">
          {label && <span className="font-medium text-gray-300">{label}</span>}
          {sublabel && <span className="font-semibold text-white">{sublabel}</span>}
        </div>
      )}
      <div className="h-2 w-full overflow-hidden rounded-full bg-white/[0.06]">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${colorMap[color]} transition-all duration-700 ease-out`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
