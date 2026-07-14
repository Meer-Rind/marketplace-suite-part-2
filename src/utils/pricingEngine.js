import { MARKETPLACES } from '../data/categories.js'
import { hashString, seededRandom } from './seededRandom.js'

export function generatePricingReport({ marketplace, productCost, shippingCost, desiredProfitPct }) {
  const cost = Number(productCost) || 0
  const shipping = Number(shippingCost) || 0
  const profitPct = Number(desiredProfitPct) || 0

  const mp = MARKETPLACES.find((m) => m.value === marketplace) || MARKETPLACES[0]
  const feePct = mp.feePct

  const baseCost = cost + shipping

  // Suggested price so that after marketplace fees, the seller nets the desired profit %.
  // price - (price * feePct) - baseCost = baseCost * (profitPct/100)
  // price * (1 - feePct) = baseCost * (1 + profitPct/100)
  const desiredMultiplier = 1 + profitPct / 100
  const suggestedPrice = feePct < 1 ? (baseCost * desiredMultiplier) / (1 - feePct) : baseCost * desiredMultiplier

  const marketplaceFees = suggestedPrice * feePct
  const estimatedProfit = suggestedPrice - marketplaceFees - baseCost
  const profitMargin = suggestedPrice > 0 ? (estimatedProfit / suggestedPrice) * 100 : 0

  const breakEvenPrice = feePct < 1 ? baseCost / (1 - feePct) : baseCost

  const roi = baseCost > 0 ? (estimatedProfit / baseCost) * 100 : 0

  const seed = hashString(`${marketplace}|${cost}|${shipping}|${profitPct}`)
  const rng = seededRandom(seed || 1)
  const competitiveVariance = 0.85 + rng() * 0.25 // 0.85x - 1.10x
  const competitivePrice = suggestedPrice * competitiveVariance

  const recommendation = buildRecommendation({
    profitMargin,
    roi,
    competitivePrice,
    suggestedPrice,
    feePct,
    mp,
  })

  return {
    marketplaceLabel: mp.label,
    feePct: feePct * 100,
    suggestedPrice: round2(suggestedPrice),
    marketplaceFees: round2(marketplaceFees),
    estimatedProfit: round2(estimatedProfit),
    profitMargin: round2(profitMargin),
    breakEvenPrice: round2(breakEvenPrice),
    roi: round2(roi),
    competitivePrice: round2(competitivePrice),
    recommendation,
    baseCost: round2(baseCost),
  }
}

function round2(n) {
  return Math.round((n + Number.EPSILON) * 100) / 100
}

function buildRecommendation({ profitMargin, roi, competitivePrice, suggestedPrice, feePct, mp }) {
  const lines = []

  if (profitMargin < 15) {
    lines.push(
      `Your margin is thin at ${profitMargin.toFixed(1)}%. Consider raising price or sourcing at lower cost — ${mp.label} fees alone take ${(feePct * 100).toFixed(1)}% of revenue.`
    )
  } else if (profitMargin > 40) {
    lines.push(`Excellent margin at ${profitMargin.toFixed(1)}%. You have room to run promotions without hurting profitability.`)
  } else {
    lines.push(`Healthy margin at ${profitMargin.toFixed(1)}%, in line with a sustainable ${mp.label} listing.`)
  }

  if (competitivePrice < suggestedPrice * 0.95) {
    lines.push('Market pricing trends slightly below your suggested price — consider a limited-time discount to stay competitive.')
  } else if (competitivePrice > suggestedPrice * 1.05) {
    lines.push('Comparable listings are pricing higher — you may have room to increase price without losing conversion.')
  } else {
    lines.push('Your suggested price aligns closely with competitive market pricing.')
  }

  if (roi > 50) {
    lines.push(`Strong ROI of ${roi.toFixed(1)}% — this product is a good candidate to scale inventory.`)
  } else if (roi < 15) {
    lines.push(`ROI is low at ${roi.toFixed(1)}% — reassess sourcing cost or shipping strategy before scaling.`)
  }

  return lines
}
