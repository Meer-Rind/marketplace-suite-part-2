import React, { useState } from 'react'
import {
  Search,
  Tag,
  ListTree,
  Target,
  Layers,
  RotateCcw,
  Wand2,
  Gauge,
  BarChart3,
  Lightbulb,
  Download,
} from 'lucide-react'
import PageHeader from '../components/ui/PageHeader.jsx'
import Card from '../components/ui/Card.jsx'
import Input from '../components/ui/Input.jsx'
import Select from '../components/ui/Select.jsx'
import Button from '../components/ui/Button.jsx'
import Badge from '../components/ui/Badge.jsx'
import ScoreRing from '../components/ui/ScoreRing.jsx'
import CopyButton from '../components/ui/CopyButton.jsx'
import { SkeletonGrid, SkeletonCard } from '../components/ui/Skeleton.jsx'
import { MARKETPLACES, CATEGORIES } from '../data/categories.js'
import { generateKeywordReport } from '../utils/keywordEngine.js'
import { useToast } from '../hooks/useToast.jsx'

const categoryOptions = [
  { value: 'auto', label: 'Auto-detect from title' },
  ...Object.keys(CATEGORIES)
    .filter((k) => k !== 'generic')
    .map((k) => ({ value: k, label: CATEGORIES[k].label })),
]

const marketplaceOptions = MARKETPLACES.map((m) => ({ value: m.value, label: m.label }))

function KeywordChips({ items, variant = 'primary' }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((kw, i) => (
        <span
          key={i}
          className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors duration-200 ${
            variant === 'primary'
              ? 'border-primary/25 bg-primary/10 text-primary-light hover:bg-primary/15'
              : variant === 'success'
              ? 'border-success/20 bg-success/10 text-green-400 hover:bg-success/15'
              : 'border-white/10 bg-white/[0.04] text-gray-300 hover:bg-white/[0.08]'
          }`}
        >
          {kw}
        </span>
      ))}
    </div>
  )
}

export default function KeywordGenerator() {
  const { showToast } = useToast()
  const [form, setForm] = useState({ marketplace: 'amazon', productTitle: '', category: 'auto' })
  const [loading, setLoading] = useState(false)
  const [report, setReport] = useState(null)

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const handleGenerate = (e) => {
    e.preventDefault()
    if (!form.productTitle.trim()) {
      showToast('Enter a product title to generate keywords.', 'error')
      return
    }
    setLoading(true)
    setReport(null)
    setTimeout(() => {
      const result = generateKeywordReport(form)
      setReport(result)
      setLoading(false)
      showToast('Keyword report generated successfully.', 'success')
    }, 1400)
  }

  const handleReset = () => {
    setForm({ marketplace: 'amazon', productTitle: '', category: 'auto' })
    setReport(null)
    showToast('Form has been reset.', 'info')
  }

  const handleExport = () => {
    showToast('Report exported as PDF (demo).', 'success')
  }

  const allKeywordsText = report
    ? [...report.primaryKeywords, ...report.longTailKeywords, ...report.buyerIntentKeywords].join(', ')
    : ''

  return (
    <div className="animate-fadeUp">
      <PageHeader
        eyebrow={
          <>
            <Wand2 className="h-3 w-3" /> AI Keyword Research
          </>
        }
        title="AI Keyword Generator"
        description="Generate high-converting primary, long-tail, and buyer-intent keywords tailored to your product, category, and marketplace."
        icon={Search}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Input card */}
        <Card className="h-fit lg:col-span-1">
          <h3 className="mb-5 font-display text-base font-semibold text-white">Product Details</h3>
          <form onSubmit={handleGenerate} className="space-y-4">
            <Select label="Marketplace" icon={Layers} options={marketplaceOptions} value={form.marketplace} onChange={update('marketplace')} />
            <Input
              label="Product Title"
              icon={Tag}
              placeholder='e.g. "Dior Sauvage" or "Wireless Mouse"'
              value={form.productTitle}
              onChange={update('productTitle')}
            />
            <Select label="Category" icon={ListTree} options={categoryOptions} value={form.category} onChange={update('category')} />

            <div className="flex gap-3 pt-2">
              <Button type="submit" loading={loading} icon={Wand2} className="flex-1">
                {loading ? 'Analyzing...' : 'Generate Keywords'}
              </Button>
              <Button type="button" variant="ghost" icon={RotateCcw} onClick={handleReset}>
                Reset
              </Button>
            </div>
          </form>

          <div className="mt-6 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
            <p className="text-xs leading-relaxed text-gray-500">
              Try <span className="text-gray-300">"Dior Sauvage"</span> for perfume keywords, or{' '}
              <span className="text-gray-300">"Wireless Mouse"</span> for electronics keywords.
            </p>
          </div>
        </Card>

        {/* Results */}
        <div className="space-y-6 lg:col-span-2">
          {loading && (
            <>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="skeleton h-24" />
                ))}
              </div>
              <SkeletonGrid count={4} />
            </>
          )}

          {!loading && !report && (
            <Card className="flex flex-col items-center justify-center py-16 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary-light">
                <Search className="h-6 w-6" />
              </div>
              <h4 className="font-display text-base font-semibold text-white">No report yet</h4>
              <p className="mt-1.5 max-w-xs text-sm text-gray-500">
                Fill in your product details and generate a full AI keyword report.
              </p>
            </Card>
          )}

          {!loading && report && (
            <div className="space-y-6 animate-fadeUp">
              {/* Score overview */}
              <Card>
                <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-6">
                    <ScoreRing value={report.seoScore} label="SEO Score" sublabel="/ 100" />
                    <div>
                      <Badge variant="primary" icon={Layers} className="mb-2">
                        {report.categoryLabel}
                      </Badge>
                      <p className="text-sm text-gray-400">
                        Detected category based on product title. Keywords below are tailored to this niche.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <CopyButton text={allKeywordsText} label="Copy all" />
                    <Button variant="ghost" icon={Download} onClick={handleExport} className="!px-3 !py-1.5 text-xs">
                      Export
                    </Button>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <MetricBlock icon={BarChart3} label="Search Volume" value={report.searchVolume.toLocaleString()} sub="monthly searches" />
                  <MetricBlock
                    icon={Target}
                    label="Competition Level"
                    value={report.competitionLevel}
                    sub={`${report.competitionScore}/100 score`}
                    variant={report.competitionLevel === 'High' ? 'danger' : report.competitionLevel === 'Medium' ? 'warning' : 'success'}
                  />
                  <MetricBlock icon={Gauge} label="Keyword Difficulty" value={`${report.keywordDifficulty}/100`} sub="ranking difficulty" />
                </div>
              </Card>

              {/* Keyword groups */}
              <Card>
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="font-display text-base font-semibold text-white">Primary Keywords</h3>
                  <CopyButton text={report.primaryKeywords.join(', ')} />
                </div>
                <KeywordChips items={report.primaryKeywords} variant="primary" />
              </Card>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <Card>
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="font-display text-sm font-semibold text-white">Long-Tail Keywords</h3>
                    <CopyButton text={report.longTailKeywords.join(', ')} />
                  </div>
                  <KeywordChips items={report.longTailKeywords} variant="neutral" />
                </Card>

                <Card>
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="font-display text-sm font-semibold text-white">Buyer Intent Keywords</h3>
                    <CopyButton text={report.buyerIntentKeywords.join(', ')} />
                  </div>
                  <KeywordChips items={report.buyerIntentKeywords} variant="success" />
                </Card>

                <Card>
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="font-display text-sm font-semibold text-white">Backend Search Terms</h3>
                    <CopyButton text={report.backendSearchTerms.join(', ')} />
                  </div>
                  <KeywordChips items={report.backendSearchTerms} variant="neutral" />
                </Card>

                <Card>
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="font-display text-sm font-semibold text-white">Trending Keywords</h3>
                    <CopyButton text={report.trendingKeywords.join(', ')} />
                  </div>
                  <KeywordChips items={report.trendingKeywords} variant="primary" />
                </Card>
              </div>

              {/* AI Recommendations */}
              <Card>
                <div className="mb-4 flex items-center gap-2">
                  <Lightbulb className="h-4 w-4 text-warning" />
                  <h3 className="font-display text-base font-semibold text-white">AI Recommendations</h3>
                </div>
                <ul className="space-y-3">
                  {report.recommendations.map((rec, i) => (
                    <li key={i} className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-[10px] font-bold text-primary-light">
                        {i + 1}
                      </span>
                      <p className="text-sm leading-relaxed text-gray-300">{rec}</p>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function MetricBlock({ icon: Icon, label, value, sub, variant = 'primary' }) {
  const colorMap = {
    primary: 'text-primary-light bg-primary/10',
    success: 'text-green-400 bg-success/10',
    warning: 'text-amber-400 bg-warning/10',
    danger: 'text-red-400 bg-danger/10',
  }
  return (
    <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
      <div className={`mb-3 flex h-9 w-9 items-center justify-center rounded-lg ${colorMap[variant]}`}>
        <Icon className="h-4.5 w-4.5" />
      </div>
      <p className="font-display text-lg font-bold text-white">{value}</p>
      <p className="text-xs text-gray-500">{label}</p>
      {sub && <p className="mt-0.5 text-[11px] text-gray-600">{sub}</p>}
    </div>
  )
}
