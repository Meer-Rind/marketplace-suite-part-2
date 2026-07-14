import React from 'react'
import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Search,
  Calculator,
  ImageIcon,
  Settings,
  Sparkles,
  Zap,
  X,
} from 'lucide-react'

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/keyword-generator', label: 'AI Keyword Generator', icon: Search },
  { to: '/pricing-assistant', label: 'AI Pricing Assistant', icon: Calculator },
  { to: '/image-analyzer', label: 'AI Image Analyzer', icon: ImageIcon },
]

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {open && (
        <div className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden" onClick={onClose} />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-white/[0.06] bg-bg-card/95 backdrop-blur-xl transition-transform duration-300 lg:static lg:translate-x-0 lg:bg-bg-card/60 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-white/[0.06] px-5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-primary shadow-glow">
              <Sparkles className="h-4.5 w-4.5 text-white" />
            </div>
            <div className="leading-tight">
              <p className="font-display text-sm font-bold text-white">Marketplace AI</p>
              <p className="text-[11px] font-medium text-gray-500">Suite</p>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-white lg:hidden">
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-5">
          <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-gray-600">Workspace</p>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={onClose}
              className={({ isActive }) =>
                `group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-primary/20 to-primary/5 text-white shadow-[inset_0_0_0_1px_rgba(37,99,235,0.35)]'
                    : 'text-gray-400 hover:bg-white/[0.04] hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && <span className="absolute left-0 h-5 w-1 rounded-r-full bg-gradient-primary" />}
                  <item.icon className={`h-4.5 w-4.5 ${isActive ? 'text-primary-light' : ''}`} />
                  <span className="truncate">{item.label}</span>
                </>
              )}
            </NavLink>
          ))}

          <p className="px-3 pb-2 pt-6 text-[11px] font-semibold uppercase tracking-wider text-gray-600">General</p>
          <NavLink
            to="/settings"
            onClick={onClose}
            className={({ isActive }) =>
              `group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-gradient-to-r from-primary/20 to-primary/5 text-white shadow-[inset_0_0_0_1px_rgba(37,99,235,0.35)]'
                  : 'text-gray-400 hover:bg-white/[0.04] hover:text-white'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && <span className="absolute left-0 h-5 w-1 rounded-r-full bg-gradient-primary" />}
                <Settings className={`h-4.5 w-4.5 ${isActive ? 'text-primary-light' : ''}`} />
                Settings
              </>
            )}
          </NavLink>
        </nav>

        <div className="border-t border-white/[0.06] p-4">
          <div className="glass-panel relative overflow-hidden p-4">
            <div className="pointer-events-none absolute -right-4 -top-4 h-16 w-16 rounded-full bg-primary/20 blur-2xl" />
            <div className="relative flex items-center gap-2 text-primary-light">
              <Zap className="h-4 w-4" />
              <span className="text-xs font-bold uppercase tracking-wide">Pro Plan</span>
            </div>
            <p className="relative mt-1.5 text-xs text-gray-400">1,240 / 2,000 AI credits used this month</p>
            <div className="relative mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
              <div className="h-full w-[62%] rounded-full bg-gradient-primary" />
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}
