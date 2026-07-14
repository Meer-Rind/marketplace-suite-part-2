import React from 'react'
import { ArrowUpRight, ArrowDownRight } from 'lucide-react'

const accentMap = {
  primary: 'text-primary-light bg-primary/10',
  success: 'text-green-400 bg-success/10',
  warning: 'text-amber-400 bg-warning/10',
  danger: 'text-red-400 bg-danger/10',
}

export default function StatCard({ label, value, delta, deltaType = 'up', icon: Icon, accent = 'primary' }) {
  return (
    <div className="glass-panel card-hover-lift group relative overflow-hidden p-6">
      <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-primary/10 blur-2xl transition-opacity duration-300 group-hover:opacity-80" />
      <div className="flex items-start justify-between">
        <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${accentMap[accent]}`}>
          <Icon className="h-5 w-5" />
        </div>
        {delta && (
          <span
            className={`flex items-center gap-0.5 rounded-full px-2 py-1 text-xs font-semibold ${
              deltaType === 'up' ? 'bg-success/10 text-green-400' : 'bg-danger/10 text-red-400'
            }`}
          >
            {deltaType === 'up' ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
            {delta}
          </span>
        )}
      </div>
      <p className="mt-4 font-display text-2xl font-bold text-white">{value}</p>
      <p className="mt-1 text-sm text-gray-400">{label}</p>
    </div>
  )
}
