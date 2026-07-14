import React, { useEffect, useRef, useState } from 'react'
import { Menu, Search, Bell, ChevronDown, User, LogOut, Settings as SettingsIcon, CreditCard } from 'lucide-react'

export default function Navbar({ onMenuClick, title }) {
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setDropdownOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-white/[0.06] bg-bg/80 px-4 backdrop-blur-xl sm:px-6">
      <button onClick={onMenuClick} className="text-gray-400 hover:text-white lg:hidden">
        <Menu className="h-5 w-5" />
      </button>

      {title && <h2 className="hidden font-display text-base font-semibold text-white md:block">{title}</h2>}

      <div className="ml-auto flex flex-1 items-center justify-end gap-3 sm:flex-initial">
        <div className="relative hidden w-full max-w-sm sm:block">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
          <input
            type="text"
            placeholder="Search tools, products, reports..."
            className="w-full rounded-xl border border-white/10 bg-white/[0.03] py-2 pl-10 pr-4 text-sm text-white placeholder:text-gray-500 outline-none transition-all focus:border-primary/50 focus:bg-white/[0.05] focus:ring-4 focus:ring-primary/10"
          />
        </div>

        <button className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-gray-400 transition-colors hover:text-white">
          <Bell className="h-4.5 w-4.5" />
          <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-danger" />
        </button>

        <div className="relative" ref={ref}>
          <button
            onClick={() => setDropdownOpen((o) => !o)}
            className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] py-1.5 pl-1.5 pr-2.5 transition-colors hover:bg-white/[0.06]"
          >
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-primary text-xs font-bold text-white">
              JS
            </div>
            <span className="hidden text-sm font-medium text-gray-200 sm:block">Jordan Silva</span>
            <ChevronDown className="h-3.5 w-3.5 text-gray-500" />
          </button>

          {dropdownOpen && (
            <div className="glass-panel absolute right-0 mt-2 w-56 animate-scaleIn overflow-hidden !p-0 origin-top-right">
              <div className="border-b border-white/[0.06] px-4 py-3">
                <p className="text-sm font-semibold text-white">Jordan Silva</p>
                <p className="text-xs text-gray-500">jordan@marketplaceai.io</p>
              </div>
              <div className="p-1.5">
                {[
                  { icon: User, label: 'Your Profile' },
                  { icon: CreditCard, label: 'Billing' },
                  { icon: SettingsIcon, label: 'Settings' },
                ].map((item) => (
                  <button
                    key={item.label}
                    className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm text-gray-300 transition-colors hover:bg-white/[0.06] hover:text-white"
                  >
                    <item.icon className="h-4 w-4 text-gray-500" />
                    {item.label}
                  </button>
                ))}
              </div>
              <div className="border-t border-white/[0.06] p-1.5">
                <button className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm text-red-400 transition-colors hover:bg-danger/10">
                  <LogOut className="h-4 w-4" />
                  Sign out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
