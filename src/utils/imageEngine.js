import { hashString, seededRandom, seededInt } from './seededRandom.js'

export function generateImageReport({ fileName = 'product.jpg', fileSize = 0, width = 1600, height = 1600 }) {
  const seed = hashString(`${fileName}|${fileSize}|${width}x${height}`)
  const rng = seededRandom(seed || 1)

  const resolutionScore = width >= 2000 && height >= 2000 ? 95 : width >= 1200 ? 78 : 55
  const backgroundQuality = seededInt(rng, 60, 98)
  const whiteBackground = backgroundQuality > 75 ? seededInt(rng, 70, 99) > 40 : seededInt(rng, 10, 60) > 40
  const brightness = seededInt(rng, 55, 96)
  const contrast = seededInt(rng, 50, 95)
  const sharpness = seededInt(rng, 55, 97)

  const imageQualityScore = Math.round(
    resolutionScore * 0.3 + backgroundQuality * 0.2 + brightness * 0.15 + contrast * 0.15 + sharpness * 0.2
  )

  const marketplaceReadyScore = Math.round(
    imageQualityScore * 0.6 + (whiteBackground ? 40 : 20) * (backgroundQuality / 100)
  )

  const suggestions = buildSuggestions({
    resolutionScore,
    backgroundQuality,
    whiteBackground,
    brightness,
    contrast,
    sharpness,
    width,
    height,
  })

  return {
    resolution: `${width} x ${height}px`,
    resolutionScore,
    backgroundQuality,
    whiteBackground,
    brightness,
    contrast,
    sharpness,
    imageQualityScore: clamp(imageQualityScore),
    marketplaceReadyScore: clamp(marketplaceReadyScore),
    suggestions,
  }
}

function clamp(n) {
  return Math.max(0, Math.min(100, n))
}

function buildSuggestions({ resolutionScore, backgroundQuality, whiteBackground, brightness, contrast, sharpness, width, height }) {
  const tips = []

  if (resolutionScore < 80) {
    tips.push(`Upload a higher resolution image — ${width}x${height}px is below the recommended 2000x2000px for zoom quality.`)
  }
  if (!whiteBackground) {
    tips.push('Switch to a pure white (#FFFFFF) background — most marketplaces boost visibility for compliant listing photos.')
  }
  if (backgroundQuality < 75) {
    tips.push('Background has visible noise or shadows. Use a lightbox or background removal tool for a cleaner cutout.')
  }
  if (brightness < 70) {
    tips.push('Image appears underexposed — increase brightness by 10-15% to make the product pop.')
  }
  if (contrast < 65) {
    tips.push('Boost contrast slightly so product edges stand out clearly against the background.')
  }
  if (sharpness < 70) {
    tips.push('Image is slightly soft — ensure focus lock on the product and avoid digital zoom when shooting.')
  }
  if (tips.length === 0) {
    tips.push('Great image quality — this photo meets marketplace best practices for primary listing images.')
  }
  tips.push('Add 3-5 additional angles and a lifestyle shot to increase conversion rate by up to 20%.')

  return tips.slice(0, 5)
}
