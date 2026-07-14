import React from 'react'
import { Link } from 'react-router-dom'
import {
  TrendingUp,
  Search,
  Calculator,
  ImageIcon,
  Sparkles,
  ArrowRight,
  ShoppingBag,
  DollarSign,
  Target,
  Activity,
  Clock,
  CheckCircle2,
} from 'lucide-react'
import Card from '../components/ui/Card.jsx'
import StatCard from '../components/ui/StatCard.jsx'
import Badge from '../components/ui/Badge.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'

const stats = [
  { label: 'Active Listings', value: '1,248', delta: '+12.4%', deltaType: 'up', icon: ShoppingBag, accent: 'primary' },
  { label: 'Avg. Profit Margin', value: '32.6%', delta: '+3.1%', deltaType: 'up', icon: DollarSign, accent: 'success' },
  { label: 'Keyword Score', value: '87 / 100', delta: '+5 pts', deltaType: 'up', icon: Target, accent: 'warning' },
  { label: 'AI Credits Used', value: '1,240', delta: '-2.3%', deltaType: 'down', icon: Activity, accent: 'danger' },
]

const tools = [
  {
    title: 'AI Keyword Generator',
    desc: 'Discover high-converting keywords tailored to your product and marketplace.',
    icon: Search,
    to: '/keyword-generator',
    accent: 'from-blue-500/20 to-blue-500/0',
  },
  {
    title: 'AI Pricing Assistant',
    desc: 'Calculate optimal pricing with fees, margins, and competitive benchmarks.',
    icon: Calculator,
    to: '/pricing-assistant',
    accent: 'from-emerald-500/20 to-emerald-500/0',
  },
  {
    title: 'AI Image Analyzer',
    desc: 'Get a marketplace-readiness score and improvement tips for product photos.',
    icon: ImageIcon,
    to: '/image-analyzer',
    accent: 'from-amber-500/20 to-amber-500/0',
  },
]

const activity = [
  { icon: Search, title: 'Keyword report generated', detail: '"Dior Sauvage" — Amazon', time: '2 min ago' },
  { icon: Calculator, title: 'Pricing analysis completed', detail: 'Wireless Mouse — Etsy', time: '38 min ago' },
  { icon: ImageIcon, title: 'Image analyzed', detail: 'product-hero.jpg — 92 score', time: '1 hr ago' },
  { icon: CheckCircle2, title: 'Listing optimized', detail: 'Ceramic Coffee Mug Set', time: '3 hrs ago' },
]

const marketplaceOverview = [
  { name: 'Amazon', listings: 512, revenue: '$48,210', color: 'bg-primary' },
  { name: 'Etsy', listings: 284, revenue: '$21,940', color: 'bg-success' },
  { name: 'eBay', listings: 196, revenue: '$14,380', color: 'bg-warning' },
  { name: 'Shopify', listings: 256, revenue: '$32,760', color: 'bg-purple-500' },
]

export default function Dashboard() {
  return (
    <div className="animate-fadeUp">
      <PageHeader
        eyebrow={
          <>
            <Sparkles className="h-3 w-3" /> AI Command Center
          </>
        }
        title="Welcome back, Jordan"
        description="Here's how your marketplace listings are performing today, plus quick access to your AI tools."
        icon={Sparkles}
      />

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>

      {/* AI Tools quick access */}
      <div className="mt-8">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-display text-lg font-semibold text-white">AI Tools</h3>
          <span className="text-xs text-gray-500">3 tools available</span>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {tools.map((t) => (
            <Link key={t.to} to={t.to} className="group">
              <Card hover className="relative h-full overflow-hidden">
                <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${t.accent} opacity-60`} />
                <div className="relative">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/[0.06] text-primary-light">
                    <t.icon className="h-5 w-5" />
                  </div>
                  <h4 className="mt-4 font-display text-base font-semibold text-white">{t.title}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-gray-400">{t.desc}</p>
                  <div className="mt-4 flex items-center gap-1 text-sm font-semibold text-primary-light transition-transform duration-200 group-hover:translate-x-1">
                    Open tool <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Marketplace overview */}
        <Card className="lg:col-span-2">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="font-display text-base font-semibold text-white">Marketplace Overview</h3>
            <Badge variant="success" icon={TrendingUp}>
              +18.2% this month
            </Badge>
          </div>
          <div className="space-y-5">
            {marketplaceOverview.map((m) => {
              const pct = Math.round((m.listings / 512) * 100)
              return (
                <div key={m.name}>
                  <div className="mb-1.5 flex items-center justify-between text-sm">
                    <span className="font-medium text-gray-200">{m.name}</span>
                    <span className="text-gray-400">
                      {m.listings} listings · <span className="font-semibold text-white">{m.revenue}</span>
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/[0.06]">
                    <div className={`h-full rounded-full ${m.color} transition-all duration-700`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              )
            })}
          </div>
        </Card>

        {/* Recent activity */}
        <Card>
          <div className="mb-5 flex items-center justify-between">
            <h3 className="font-display text-base font-semibold text-white">Recent Activity</h3>
            <Clock className="h-4 w-4 text-gray-500" />
          </div>
          <div className="space-y-4">
            {activity.map((a, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.05] text-primary-light">
                  <a.icon className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-gray-200">{a.title}</p>
                  <p className="truncate text-xs text-gray-500">{a.detail}</p>
                </div>
                <span className="ml-auto shrink-0 text-[11px] text-gray-600">{a.time}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
