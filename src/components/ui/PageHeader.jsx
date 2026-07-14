import React from 'react'

export default function PageHeader({ eyebrow, title, description, icon: Icon }) {
  return (
    <div className="relative mb-8 overflow-hidden rounded-2xl border border-white/[0.06] bg-gradient-to-br from-bg-card via-bg-card to-bg-elevated p-8">
      <div className="absolute inset-0 bg-grid-pattern bg-[size:28px_28px] [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_70%)]" />
      <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-primary/20 blur-3xl" />
      <div className="relative flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          {eyebrow && <span className="eyebrow mb-3">{eyebrow}</span>}
          <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h1>
          {description && <p className="mt-2 max-w-xl text-sm leading-relaxed text-gray-400">{description}</p>}
        </div>
        {Icon && (
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-primary shadow-glow">
            <Icon className="h-7 w-7 text-white" />
          </div>
        )}
      </div>
    </div>
  )
}
