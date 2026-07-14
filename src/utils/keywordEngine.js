import { detectCategory, getCategoryByKey } from '../data/categories.js'
import { hashString, seededRandom, seededInt, seededPickMany } from './seededRandom.js'

function titleCase(str) {
  return str.replace(/\b\w/g, (c) => c.toUpperCase())
}

function buildPhrase(template, product) {
  return template.replace('{p}', product.toLowerCase())
}

export function generateKeywordReport({ marketplace, productTitle, category }) {
  const cleanTitle = (productTitle || '').trim()
  const detected = category && category !== 'auto' ? getCategoryByKey(category) : detectCategory(cleanTitle)
  const seed = hashString(`${marketplace}|${cleanTitle.toLowerCase()}|${detected.key}`)
  const rng = seededRandom(seed || 1)

  const baseTerm = cleanTitle || detected.primary[0]

  const primaryKeywords = seededPickMany(rng, detected.primary, Math.min(5, detected.primary.length)).map((k) =>
    titleCase(cleanTitle ? `${cleanTitle} ${k.replace(detected.primary[0], '').trim()}`.trim() : k)
  )
  // Ensure the literal product title always appears as a primary keyword
  if (cleanTitle && !primaryKeywords.some((k) => k.toLowerCase() === cleanTitle.toLowerCase())) {
    primaryKeywords.unshift(titleCase(cleanTitle))
  }

  const longTail = seededPickMany(rng, detected.modifiers, Math.min(6, detected.modifiers.length)).map((mod) =>
    titleCase(`${baseTerm} ${mod}`)
  )

  const buyerIntent = detected.buyerIntent.map((tpl) => titleCase(buildPhrase(tpl, baseTerm)))

  const backend = seededPickMany(rng, detected.backend, Math.min(8, detected.backend.length))

  const trending = seededPickMany(rng, detected.trending, Math.min(4, detected.trending.length))

  const [volLow, volHigh] = detected.avgVolume
  const searchVolume = seededInt(rng, volLow, volHigh)

  const competitionScore = seededInt(rng, 30, 95)
  const competitionLevel = competitionScore > 70 ? 'High' : competitionScore > 45 ? 'Medium' : 'Low'

  const keywordDifficulty = seededInt(rng, 20, 90)

  const seoScore = Math.max(
    10,
    Math.min(98, Math.round(100 - keywordDifficulty * 0.35 + (cleanTitle.length > 12 ? 8 : -6) + seededInt(rng, -5, 8)))
  )

  const recommendations = buildRecommendations({ rng, cleanTitle, detected, seoScore, competitionLevel, keywordDifficulty })

  return {
    category: detected.key,
    categoryLabel: detected.label,
    primaryKeywords: dedupe(primaryKeywords).slice(0, 6),
    longTailKeywords: dedupe(longTail).slice(0, 6),
    buyerIntentKeywords: dedupe(buyerIntent).slice(0, 4),
    backendSearchTerms: dedupe(backend),
    trendingKeywords: dedupe(trending),
    searchVolume,
    competitionLevel,
    competitionScore,
    keywordDifficulty,
    seoScore,
    recommendations,
  }
}

function dedupe(arr) {
  return [...new Set(arr.map((s) => s.trim()))].filter(Boolean)
}

function buildRecommendations({ rng, cleanTitle, detected, seoScore, competitionLevel, keywordDifficulty }) {
  const recs = []

  if (seoScore < 60) {
    recs.push('Your title is missing high-intent modifiers — add terms like "' + detected.modifiers[0] + '" to lift relevance.')
  } else {
    recs.push('Title relevance is strong. Reinforce it with matching backend search terms to widen indexing.')
  }

  if (competitionLevel === 'High') {
    recs.push('Competition is steep for this niche — differentiate with long-tail keywords instead of head terms.')
  } else if (competitionLevel === 'Low') {
    recs.push('Low competition detected — an opportunity to rank quickly by front-loading primary keywords in your title.')
  } else {
    recs.push('Moderate competition — balance primary and long-tail keywords across your title and bullet points.')
  }

  if (keywordDifficulty > 65) {
    recs.push('Keyword difficulty is high. Consider targeting buyer-intent long-tail phrases for faster traction.')
  }

  recs.push(`Add trending terms like "${detected.trending[0]}" to your listing to ride current search demand.`)
  recs.push('Place your top 2 primary keywords within the first 80 characters of the title for maximum visibility.')

  return recs.slice(0, 5)
}
