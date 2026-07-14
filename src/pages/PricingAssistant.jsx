import React, { useState } from 'react'
import {
  Calculator,
  DollarSign,
  Truck,
  Percent,
  Layers,
  RotateCcw,
  Wand2,
  TrendingUp,
  Scale,
  Lightbulb,
  Download,
  Target,
} from 'lucide-react'
import PageHeader from '../components/ui/PageHeader.jsx'
import Card from '../components/ui/Card.jsx'
import Input from '../components/ui/Input.jsx'
import Select from '../components/ui/Select.jsx'
import Button from '../components/ui/Button.jsx'
import ProgressBar from '../components/ui/ProgressBar.jsx'
import ScoreRing from '../components/ui/ScoreRing.jsx'
import CopyButton from '../components/ui/CopyButton.jsx'
import { SkeletonGrid } from '../components/ui/Skeleton.jsx'
import { MARKETPLACES } from '../data/categories.js'
import { generatePricingReport } from '../utils/pricingEngine.js'
import { useToast } from '../hooks/useToast.jsx'

const marketplaceOptions = MARKETPLACES.map((m) => ({ value: m.value, label: `${m.label} (${(m.feePct * 100).toFixed(1)}% fee)` }))

export default function PricingAssistant() {
  const { showToast } = useToast()
  const [form, setForm] = useState({ marketplace: 'amazon', productCost: '', shippingCost: '', desiredProfitPct: '25' })
  const [loading, setLoading] = useState(false)
  const [report, setReport] = useState(null)

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const handleCalculate = (e) => {
    e.preventDefault()
    if (!form.productCost || Number(form.productCost) <= 0) {
      showToast('Enter a valid product cost to calculate pricing.', 'error')
      return
    }
    setLoading(true)
    setReport(null)
    setTimeout(() => {
      setReport(generatePricingReport(form))
      setLoading(false)
      showToast('Pricing analysis completed successfully.', 'success')
    }, 1300)
  }

  const handleReset = () => {
    setForm({ marketplace: 'amazon', productCost: '', shippingCost: '', desiredProfitPct: '25' })
    setReport(null)
    showToast('Form has been reset.', 'info')
  }

  const summaryText = report
    ? `Suggested Price: $${report.suggestedPrice} | Profit: $${report.estimatedProfit} (${report.profitMargin}%) | ROI: ${report.roi}%`
    : ''

  return (
    <div className="animate-fadeUp">
      <PageHeader
        eyebrow={
          <>
            <Wand2 className="h-3 w-3" /> AI Pricing Intelligence
          </>
        }
        title="AI Pricing Assistant"
        description="Calculate optimal selling price, marketplace fees, profit margin, and ROI — benchmarked against competitive pricing."
        icon={Calculator}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Input card */}
        <Card className="h-fit lg:col-span-1">
          <h3 className="mb-5 font-display text-base font-semibold text-white">Cost Breakdown</h3>
          <form onSubmit={handleCalculate} className="space-y-4">
            <Select label="Marketplace" icon={Layers} options={marketplaceOptions} value={form.marketplace} onChange={update('marketplace')} />
            <Input
              label="Product Cost ($)"
              icon={DollarSign}
              type="number"
              min="0"
              step="0.01"
              placeholder="e.g. 12.50"
              value={form.productCost}
              onChange={update('productCost')}
            />
            <Input
              label="Shipping Cost ($)"
              icon={Truck}
              type="number"
              min="0"
              step="0.01"
              placeholder="e.g. 4.00"
              value={form.shippingCost}
              onChange={update('shippingCost')}
            />
            <Input
              label="Desired Profit %"
              icon={Percent}
              type="number"
              min="0"
              step="1"
              placeholder="e.g. 25"
              value={form.desiredProfitPct}
              onChange={update('desiredProfitPct')}
            />

            <div className="flex gap-3 pt-2">
              <Button type="submit" loading={loading} icon={Wand2} className="flex-1">
                {loading ? 'Calculating...' : 'Calculate Pricing'}
              </Button>
              <Button type="button" variant="ghost" icon={RotateCcw} onClick={handleReset}>
                Reset
              </Button>
            </div>
          </form>
        </Card>

        {/* Results */}
        <div className="space-y-6 lg:col-span-2">
          {loading && <SkeletonGrid count={6} />}

          {!loading && !report && (
            <Card className="flex flex-col items-center justify-center py-16 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary-light">
                <Calculator className="h-6 w-6" />
              </div>
              <h4 className="font-display text-base font-semibold text-white">No analysis yet</h4>
              <p className="mt-1.5 max-w-xs text-sm text-gray-500">Enter your cost breakdown to generate a full pricing report.</p>
            </Card>
          )}

          {!loading && report && (
            <div className="space-y-6 animate-fadeUp">
              {/* Headline */}
              <Card className="relative overflow-hidden">
                <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary/15 blur-3xl" />
                <div className="relative flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Suggested Selling Price</p>
                    <p className="mt-1 font-display text-4xl font-bold text-white">${report.suggestedPrice}</p>
                    <p className="mt-1 text-sm text-gray-400">on {report.marketplaceLabel}</p>
                  </div>
                  <ScoreRing value={Math.min(100, report.profitMargin * 2)} label="Profit Margin" sublabel={`${report.profitMargin}%`} />
                  <div className="flex gap-2">
                    <CopyButton text={summaryText} label="Copy summary" />
                    <Button variant="ghost" icon={Download} onClick={() => showToast('Report exported as PDF (demo).', 'success')} className="!px-3 !py-1.5 text-xs">
                      Export
                    </Button>
                  </div>
                </div>
              </Card>

              {/* Metrics grid */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <MetricCard icon={Layers} label="Marketplace Fees" value={`$${report.marketplaceFees}`} sub={`${report.feePct.toFixed(1)}% of price`} />
                <MetricCard icon={TrendingUp} label="Estimated Profit" value={`$${report.estimatedProfit}`} accent="success" />
                <MetricCard icon={Scale} label="Break-even Price" value={`$${report.breakEvenPrice}`} sub="minimum viable price" />
                <MetricCard icon={Target} label="Competitive Price" value={`$${report.competitivePrice}`} sub="market benchmark" accent="warning" />
              </div>

              {/* Progress visuals */}
              <Card>
                <h3 className="mb-5 font-display text-base font-semibold text-white">Performance Indicators</h3>
                <div className="space-y-5">
                  <ProgressBar
                    label="Profit Margin"
                    sublabel={`${report.profitMargin}%`}
                    value={Math.min(100, report.profitMargin * 2)}
                    color={report.profitMargin < 15 ? 'danger' : report.profitMargin > 35 ? 'success' : 'primary'}
                  />
                  <ProgressBar
                    label="Return on Investment (ROI)"
                    sublabel={`${report.roi}%`}
                    value={Math.min(100, report.roi)}
                    color={report.roi < 20 ? 'warning' : 'success'}
                  />
                  <ProgressBar
                    label="Marketplace Fee Impact"
                    sublabel={`${report.feePct.toFixed(1)}%`}
                    value={report.feePct * 4}
                    color="danger"
                  />
                  <ProgressBar
                    label="Price vs. Competitive Benchmark"
                    sublabel={`$${report.suggestedPrice} vs $${report.competitivePrice}`}
                    value={Math.min(100, (report.suggestedPrice / report.competitivePrice) * 60)}
                    color="primary"
                  />
                </div>
              </Card>

              {/* AI recommendation */}
              <Card>
                <div className="mb-4 flex items-center gap-2">
                  <Lightbulb className="h-4 w-4 text-warning" />
                  <h3 className="font-display text-base font-semibold text-white">AI Pricing Recommendation</h3>
                </div>
                <ul className="space-y-3">
                  {report.recommendation.map((line, i) => (
                    <li key={i} className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-[10px] font-bold text-primary-light">
                        {i + 1}
                      </span>
                      <p className="text-sm leading-relaxed text-gray-300">{line}</p>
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

function MetricCard({ icon: Icon, label, value, sub, accent = 'primary' }) {
  const colorMap = {
    primary: 'text-primary-light bg-primary/10',
    success: 'text-green-400 bg-success/10',
    warning: 'text-amber-400 bg-warning/10',
  }
  return (
    <Card hover className="!p-5">
      <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl ${colorMap[accent]}`}>
        <Icon className="h-5 w-5" />
      </div>
      <p className="font-display text-xl font-bold text-white">{value}</p>
      <p className="mt-0.5 text-xs text-gray-500">{label}</p>
      {sub && <p className="mt-0.5 text-[11px] text-gray-600">{sub}</p>}
    </Card>
  )
}
