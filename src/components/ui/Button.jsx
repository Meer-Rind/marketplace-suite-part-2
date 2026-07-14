import React from 'react'
import { Loader2 } from 'lucide-react'

export default function Button({
  children,
  variant = 'primary',
  icon: Icon,
  loading = false,
  className = '',
  ...props
}) {
  const base = 'text-sm'
  const variants = {
    primary: 'btn-gradient',
    ghost: 'btn-ghost',
    danger:
      'inline-flex items-center justify-center gap-2 rounded-xl border border-danger/30 bg-danger/10 px-5 py-2.5 font-medium text-red-300 transition-all duration-200 hover:bg-danger/20 active:scale-[0.98]',
  }
  return (
    <button className={`${base} ${variants[variant]} ${className}`} disabled={loading} {...props}>
      {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : Icon ? <Icon className="h-4 w-4" /> : null}
      {children}
    </button>
  )
}
